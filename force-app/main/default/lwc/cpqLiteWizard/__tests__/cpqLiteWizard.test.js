import { createElement } from 'lwc';
import CpqLiteWizard from 'c/cpqLiteWizard';
import priceQuote from '@salesforce/apex/PricingEngine.priceQuote';
jest.mock('@salesforce/apex/PricingEngine.priceQuote', () => ({ default: jest.fn() }), { virtual: true });

describe('cpqLiteWizard', () => {
  afterEach(() => {
    while (document.body.firstChild) document.body.removeChild(document.body.firstChild);
    jest.clearAllMocks();
  });

  async function mount() {
    const el = createElement('c-cpq-lite-wizard', { is: CpqLiteWizard });
    document.body.appendChild(el);
    await Promise.resolve();
    return el;
  }

  function clickByLabel(el, label) {
    [...el.shadowRoot.querySelectorAll('lightning-button')].find((b) => b.label === label).click();
  }

  function selectBundleRow(el) {
    el.shadowRoot
      .querySelector('lightning-tree-grid')
      .dispatchEvent(
        new CustomEvent('rowselection', { detail: { selectedRows: [{ id: 'p1', name: 'Widget A', listPrice: 100 }] } })
      );
  }

  async function flush() {
    await Promise.resolve();
    await Promise.resolve();
    await Promise.resolve();
  }

  async function walkToPrice(el) {
    selectBundleRow(el);
    await Promise.resolve();
    clickByLabel(el, 'Next');
    await flush();
    clickByLabel(el, 'Next');
    await flush();
  }

  test('blocks approval when discount requires it', async () => {
    priceQuote.mockResolvedValue({
      lines: [{ id: 'p1', name: 'A', qty: 1, unitPrice: 80, extended: 80 }],
      total: 80,
      requiresApproval: true,
    });
    const el = await mount();
    await walkToPrice(el);
    expect(el.shadowRoot.textContent).toContain('Total: $80.00');
    expect(el.shadowRoot.textContent).toContain('approval required');
    expect(priceQuote).toHaveBeenCalledWith({
      linesJson: JSON.stringify([{ id: 'p1', name: 'Widget A', qty: 1, listPrice: 100, discount: 0 }]),
    });
    clickByLabel(el, 'Next');
    await flush();
    const send = [...el.shadowRoot.querySelectorAll('lightning-button')].find((b) => b.label === 'Send for Approval');
    expect(send.disabled).toBe(true);
  });

  test('totals priced lines', async () => {
    priceQuote.mockResolvedValue({ lines: [], total: 300, requiresApproval: false });
    const el = await mount();
    await walkToPrice(el);
    expect(el.shadowRoot.textContent).toContain('Total: $300.00');
    expect(el.shadowRoot.textContent).not.toContain('approval required');
    clickByLabel(el, 'Next');
    await flush();
    const send = [...el.shadowRoot.querySelectorAll('lightning-button')].find((b) => b.label === 'Send for Approval');
    expect(send.disabled).toBe(false);
  });

  test('Back returns to the previous step', async () => {
    priceQuote.mockResolvedValue({ lines: [], total: 300, requiresApproval: false });
    const el = await mount();
    await walkToPrice(el);
    expect(el.shadowRoot.querySelector('lightning-progress-indicator').currentStep).toBe('price');
    clickByLabel(el, 'Back');
    await flush();
    expect(el.shadowRoot.querySelector('lightning-progress-indicator').currentStep).toBe('configure');
  });

  test('pricing failure raises an error toast and stays on step', async () => {
    priceQuote.mockRejectedValue({ body: { message: 'engine down' } });
    const el = await mount();
    const toasts = [];
    el.addEventListener('lightning__showtoast', (e) => toasts.push(e.detail));
    selectBundleRow(el);
    await Promise.resolve();
    clickByLabel(el, 'Next');
    await flush();
    clickByLabel(el, 'Next');
    await flush();
    expect(toasts).toHaveLength(1);
    expect(toasts[0].title).toBe('Pricing failed');
  });
});
