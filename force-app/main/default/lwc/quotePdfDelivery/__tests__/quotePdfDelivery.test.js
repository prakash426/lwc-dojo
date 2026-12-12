import { createElement } from 'lwc';
import generatePdf from '@salesforce/apex/QuotePdfService.generatePdf';
import QuotePdfDelivery from 'c/quotePdfDelivery';

jest.mock('@salesforce/apex/QuotePdfService.generatePdf', () => ({ default: jest.fn() }), { virtual: true });

describe('c-quote-pdf-delivery', () => {
  afterEach(() => {
    while (document.body.firstChild) document.body.removeChild(document.body.firstChild);
    jest.clearAllMocks();
    jest.restoreAllMocks();
  });

  async function mount() {
    Object.defineProperty(URL, 'createObjectURL', { value: jest.fn(() => 'blob:mock'), configurable: true });
    const el = createElement('c-quote-pdf-delivery', { is: QuotePdfDelivery });
    el.recordId = '0Q01';
    document.body.appendChild(el);
    await Promise.resolve();
    return el;
  }

  it('generates the PDF, shows a spinner meanwhile, then offers a preview link', async () => {
    let resolveGen;
    generatePdf.mockReturnValue(
      new Promise((r) => {
        resolveGen = r;
      })
    );
    const el = await mount();
    const toasts = [];
    el.addEventListener('lightning__showtoast', (e) => toasts.push(e.detail));
    [...el.shadowRoot.querySelectorAll('lightning-button')].find((b) => b.label === 'Generate + Email PDF').click();
    await Promise.resolve();
    expect(el.shadowRoot.querySelector('lightning-spinner')).not.toBeNull();
    resolveGen('cGRm');
    await Promise.resolve();
    await Promise.resolve();
    await Promise.resolve();
    expect(generatePdf).toHaveBeenCalledWith({ quoteId: '0Q01' });
    const link = el.shadowRoot.querySelector('a[download="quote.pdf"]');
    expect(link).not.toBeNull();
    expect(link.href).toContain('blob:mock');
    expect(el.shadowRoot.querySelector('lightning-spinner')).toBeNull();
    expect(toasts[0].title).toBe('PDF ready');
  });

  it('toasts an error when generation fails', async () => {
    generatePdf.mockRejectedValue({ body: { message: 'render failed' } });
    const el = await mount();
    const toasts = [];
    el.addEventListener('lightning__showtoast', (e) => toasts.push(e.detail));
    [...el.shadowRoot.querySelectorAll('lightning-button')].find((b) => b.label === 'Generate + Email PDF').click();
    await Promise.resolve();
    await Promise.resolve();
    await Promise.resolve();
    expect(toasts[0].title).toBe('Failed');
    expect(toasts[0].message).toContain('render failed');
    expect(el.shadowRoot.querySelector('a[download="quote.pdf"]')).toBeNull();
  });
});
