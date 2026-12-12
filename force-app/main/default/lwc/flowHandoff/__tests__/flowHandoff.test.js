import { createElement } from 'lwc';
import { getRecord } from 'lightning/uiRecordApi';
import FlowHandoff from 'c/flowHandoff';

describe('c-flow-handoff', () => {
  afterEach(() => {
    while (document.body.firstChild) document.body.removeChild(document.body.firstChild);
  });

  async function mount() {
    const el = createElement('c-flow-handoff', { is: FlowHandoff });
    el.recordId = '0061';
    el.discountPercent = 10;
    document.body.appendChild(el);
    await Promise.resolve();
    return el;
  }

  it('previews discounted totals from the wired amount', async () => {
    const el = await mount();
    getRecord.emit({ fields: { Amount: { value: 1000 } } });
    await Promise.resolve();
    await Promise.resolve();
    expect(el.shadowRoot.textContent).toContain('$900.00');
  });

  it('toasts on form save and alerts on form error', async () => {
    const el = await mount();
    const toasts = [];
    el.addEventListener('lightning__showtoast', (e) => toasts.push(e.detail));
    const form = el.shadowRoot.querySelector('lightning-record-edit-form');
    form.dispatchEvent(new CustomEvent('success'));
    expect(toasts).toHaveLength(1);
    expect(toasts[0].title).toBe('Saved');
    form.dispatchEvent(new CustomEvent('error', { detail: { message: 'Required fields missing' } }));
    await Promise.resolve();
    expect(el.shadowRoot.querySelector('[role="alert"]').textContent).toContain('Required fields missing');
  });

  it('alerts when the opportunity wire fails and launches the flow cleanly', async () => {
    const el = await mount();
    getRecord.error({ message: 'no access' });
    await Promise.resolve();
    await Promise.resolve();
    expect(el.shadowRoot.querySelector('[role="alert"]').textContent).toContain('no access');
    [...el.shadowRoot.querySelectorAll('lightning-button')].find((b) => b.label === 'Send to Approval Flow').click();
    await Promise.resolve();
  });
});
