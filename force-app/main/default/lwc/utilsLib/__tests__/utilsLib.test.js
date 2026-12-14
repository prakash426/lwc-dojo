import { reduceErrors, debounce, buildCsv, downloadBlob, downloadCsv, formatCurrency, formatDate } from 'c/utilsLib';

jest.useFakeTimers();

describe('c-utilsLib', () => {
  afterEach(() => {
    jest.clearAllTimers();
    jest.restoreAllMocks();
  });

  describe('reduceErrors', () => {
    it('normalizes every error shape to strings', () => {
      expect(reduceErrors(undefined)).toEqual([]);
      expect(reduceErrors('plain')).toEqual(['plain']);
      expect(reduceErrors({ body: { message: 'apex boom' } })).toEqual(['apex boom']);
      expect(reduceErrors({ message: 'js boom' })).toEqual(['js boom']);
      expect(reduceErrors({ detail: 'dml detail' })).toEqual(['dml detail']);
      expect(reduceErrors({ body: { pageErrors: [{ message: 'p1' }, { message: 'p2' }] } })).toEqual(['p1, p2']);
      expect(reduceErrors([{}, 'x'])).toEqual(['Unknown error', 'x']);
      expect(reduceErrors({})).toEqual(['Unknown error']);
    });
  });

  describe('debounce', () => {
    it('fires once on the trailing edge and cancels cleanly', () => {
      const fn = jest.fn();
      const debounced = debounce(fn, 300);
      debounced('a');
      debounced('ab');
      debounced('abc');
      expect(fn).not.toHaveBeenCalled();
      jest.advanceTimersByTime(300);
      expect(fn).toHaveBeenCalledTimes(1);
      expect(fn).toHaveBeenCalledWith('abc');
      const fn2 = jest.fn();
      const d2 = debounce(fn2, 300);
      d2('x');
      d2.cancel();
      jest.advanceTimersByTime(300);
      expect(fn2).not.toHaveBeenCalled();
    });
  });

  describe('buildCsv', () => {
    it('quotes fields per RFC4180 and tolerates nulls', () => {
      const columns = [
        { label: 'Name', fieldName: 'Name' },
        { label: 'Note', fieldName: 'Note' },
        { fieldName: 'Budget__c' },
      ];
      const rows = [
        { Name: 'Lobby, Main', Note: 'say "hi"\nnow', Budget__c: 500 },
        { Name: null, Note: undefined, Budget__c: 0 },
      ];
      expect(buildCsv(rows, columns)).toBe('Name,Note,Budget__c\n"Lobby, Main","say ""hi""\nnow",500\n,,0');
      expect(buildCsv([], columns)).toBe('Name,Note,Budget__c');
    });
  });

  describe('downloadBlob / downloadCsv', () => {
    it('downloads through a Blob object URL and cleans up', () => {
      const createObjectURL = jest.fn(() => 'blob:mock');
      Object.defineProperty(URL, 'createObjectURL', { value: createObjectURL, configurable: true });
      let clicked;
      jest.spyOn(HTMLAnchorElement.prototype, 'click').mockImplementation(function () {
        clicked = this;
      });
      const url = downloadBlob('hello', 'a.txt', 'text/plain');
      expect(url).toBe('blob:mock');
      expect(createObjectURL.mock.calls[0][0]).toBeInstanceOf(Blob);
      expect(clicked.download).toBe('a.txt');
      expect(document.body.contains(clicked)).toBe(false);
      const csvUrl = downloadCsv([{ Name: 'x' }], [{ label: 'Name', fieldName: 'Name' }], 'r.csv');
      expect(csvUrl).toBe('blob:mock');
      expect(createObjectURL.mock.calls[1][0].type).toContain('text/csv');
    });
  });

  describe('formatters', () => {
    it('formats currency and dates, blank-safe', () => {
      expect(formatCurrency(1234.5)).toBe('$1,234.50');
      expect(formatCurrency(null)).toBe('');
      expect(formatCurrency(undefined)).toBe('');
      expect(formatDate('2026-11-07')).toContain('2026');
      expect(formatDate('')).toBe('');
      expect(formatDate(undefined)).toBe('');
    });
  });
});
