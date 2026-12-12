import { createElement } from 'lwc';
import runMacro from '@salesforce/apex/MacroService.runMacro';
import MacroBar from 'c/macroBar';

jest.mock('@salesforce/apex/MacroService.runMacro', () => ({ default: jest.fn() }), { virtual: true });

describe('c-macro-bar', () => {
  afterEach(() => {
    while (document.body.firstChild) document.body.removeChild(document.body.firstChild);
    jest.clearAllMocks();
  });

  async function mount() {
    const el = createElement('c-macro-bar', { is: MacroBar });
    el.recordId = '5001';
    document.body.appendChild(el);
    await Promise.resolve();
    return el;
  }

  it('runs a macro and emits macroexecuted with the task id', async () => {
    runMacro.mockResolvedValue('00T9');
    const el = await mount();
    const seen = [];
    el.addEventListener('macroexecuted', (e) => seen.push(e.detail));
    [...el.shadowRoot.querySelectorAll('lightning-button')][0].click();
    await Promise.resolve();
    await Promise.resolve();
    expect(runMacro).toHaveBeenCalledWith({ caseId: '5001', macroName: 'first_response' });
    expect(seen).toEqual([{ label: 'Log First Response', taskId: '00T9' }]);
    expect(el.shadowRoot.querySelector('[role="alert"]')).toBeNull();
  });

  it('shows an error alert when the macro fails', async () => {
    runMacro.mockRejectedValue({ body: { message: 'no access' } });
    const el = await mount();
    [...el.shadowRoot.querySelectorAll('lightning-button')][1].click();
    await Promise.resolve();
    await Promise.resolve();
    expect(el.shadowRoot.querySelector('[role="alert"]').textContent).toContain('no access');
  });
});
