import { createElement } from 'lwc';
import getConsents from '@salesforce/apex/ConsentService.getConsents';

jest.mock(
  '@salesforce/apex/ConsentService.getConsents',
  () => {
    const { createApexTestWireAdapter } = require('@salesforce/wire-service-jest-util');
    return { default: createApexTestWireAdapter(jest.fn()) };
  },
  { virtual: true }
);
import logIdentityEvent from '@salesforce/apex/ConsentService.logIdentityEvent';
import IdentityConsentConsole from 'c/identityConsentConsole';

jest.mock('@salesforce/apex/ConsentService.logIdentityEvent', () => ({ default: jest.fn(() => Promise.resolve()) }), {
  virtual: true,
});

const CONSENTS = [
  { contactId: '003x', contactName: 'Ada', purpose: 'Marketing', optIn: true },
  { contactId: '003y', contactName: 'Bo', purpose: 'Analytics', optIn: false },
];

describe('identityConsentConsole toggle matrix', () => {
  afterEach(() => {
    while (document.body.firstChild) document.body.removeChild(document.body.firstChild);
    jest.clearAllMocks();
  });

  async function mount() {
    const el = createElement('c-identity-consent-console', { is: IdentityConsentConsole });
    document.body.appendChild(el);
    await Promise.resolve();
    return el;
  }

  it('renders consent rows from the wire', async () => {
    const el = await mount();
    getConsents.emit(CONSENTS);
    await Promise.resolve();
    await Promise.resolve();
    expect(el.shadowRoot.textContent).toContain('Ada - Marketing');
    expect(el.shadowRoot.textContent).toContain('Bo - Analytics');
    expect(el.shadowRoot.querySelectorAll('lightning-input')).toHaveLength(2);
    expect(el.shadowRoot.querySelector('c-error-panel')).toBeNull();
  });

  it('shows the empty state when the brand has no consents', async () => {
    const el = await mount();
    getConsents.emit([]);
    await Promise.resolve();
    await Promise.resolve();
    expect(el.shadowRoot.querySelector('c-error-panel')).not.toBeNull();
  });

  it('retargets the wire when the brand changes', async () => {
    const el = await mount();
    const brand = el.shadowRoot.querySelector('lightning-combobox');
    brand.value = 'BrandB';
    brand.dispatchEvent(new CustomEvent('change', { detail: { value: 'BrandB' } }));
    await Promise.resolve();
    expect(getConsents.getLastConfig()).toEqual({ brand: 'BrandB' });
  });

  it('logs opt-out toggles and toasts success', async () => {
    const el = await mount();
    getConsents.emit(CONSENTS);
    await Promise.resolve();
    await Promise.resolve();
    const toasts = [];
    el.addEventListener('lightning__showtoast', (e) => toasts.push(e.detail));
    const toggle = el.shadowRoot.querySelectorAll('lightning-input')[0];
    toggle.checked = false;
    toggle.dispatchEvent(new CustomEvent('change'));
    await Promise.resolve();
    await Promise.resolve();
    expect(logIdentityEvent).toHaveBeenCalledWith({ contactId: '003x', purpose: 'Marketing', action: 'OPT_OUT' });
    expect(toasts[0].title).toBe('Consent updated');
  });

  it('toasts an error when the toggle write fails', async () => {
    logIdentityEvent.mockRejectedValueOnce({ body: { message: 'segregated' } });
    const el = await mount();
    getConsents.emit(CONSENTS);
    await Promise.resolve();
    await Promise.resolve();
    const toasts = [];
    el.addEventListener('lightning__showtoast', (e) => toasts.push(e.detail));
    const toggle = el.shadowRoot.querySelectorAll('lightning-input')[1];
    toggle.checked = true;
    toggle.dispatchEvent(new CustomEvent('change'));
    await Promise.resolve();
    await Promise.resolve();
    expect(logIdentityEvent).toHaveBeenCalledWith({ contactId: '003y', purpose: 'Analytics', action: 'OPT_IN' });
    expect(toasts[0].title).toBe('Update failed');
  });
});
