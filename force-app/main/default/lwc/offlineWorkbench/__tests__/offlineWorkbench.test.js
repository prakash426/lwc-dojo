import { createElement } from 'lwc';
import syncReadings from '@salesforce/apex/CheckSyncService.syncReadings';
import OfflineWorkbench from 'c/offlineWorkbench';

jest.mock('@salesforce/apex/CheckSyncService.syncReadings', () => ({ default: jest.fn() }), { virtual: true });

describe('c-offline-workbench', () => {
  afterEach(() => {
    while (document.body.firstChild) document.body.removeChild(document.body.firstChild);
    jest.clearAllMocks();
  });

  async function mount() {
    const el = createElement('c-offline-workbench', { is: OfflineWorkbench });
    document.body.appendChild(el);
    await Promise.resolve();
    return el;
  }

  function setInput(el, index, value) {
    const input = el.shadowRoot.querySelectorAll('lightning-input')[index];
    input.value = value;
    input.dispatchEvent(new CustomEvent('change'));
  }

  function clickByLabel(el, label) {
    [...el.shadowRoot.querySelectorAll('lightning-button')].find((b) => b.label === label).click();
  }

  function counts(el) {
    return el.shadowRoot.textContent;
  }

  it('queues readings and flags threshold breaches', async () => {
    const el = await mount();
    setInput(el, 1, '95');
    await Promise.resolve();
    clickByLabel(el, 'Queue draft (offline-safe)');
    await Promise.resolve();
    expect(counts(el)).toContain('Queued: 1 | Breaches: 1');
    setInput(el, 1, '40');
    await Promise.resolve();
    clickByLabel(el, 'Queue draft (offline-safe)');
    await Promise.resolve();
    expect(counts(el)).toContain('Queued: 2 | Breaches: 1');
  });

  it('ignores empty or non-numeric readings', async () => {
    const el = await mount();
    clickByLabel(el, 'Queue draft (offline-safe)');
    await Promise.resolve();
    expect(counts(el)).toContain('Queued: 0');
    setInput(el, 1, 'abc');
    await Promise.resolve();
    clickByLabel(el, 'Queue draft (offline-safe)');
    await Promise.resolve();
    expect(counts(el)).toContain('Queued: 0');
  });

  it('syncs queued drafts and clears the queue', async () => {
    syncReadings.mockResolvedValue(2);
    const el = await mount();
    const toasts = [];
    el.addEventListener('lightning__showtoast', (e) => toasts.push(e.detail));
    setInput(el, 1, '95');
    await Promise.resolve();
    clickByLabel(el, 'Queue draft (offline-safe)');
    await Promise.resolve();
    clickByLabel(el, 'Sync now');
    await Promise.resolve();
    await Promise.resolve();
    expect(syncReadings).toHaveBeenCalledWith({ payload: expect.stringContaining('Vibration') });
    expect(counts(el)).toContain('Queued: 0');
    expect(toasts[0].title).toBe('Synced 2 readings');
  });

  it('toasts when sync fails and keeps the queue', async () => {
    syncReadings.mockRejectedValue({ body: { message: 'offline' } });
    const el = await mount();
    const toasts = [];
    el.addEventListener('lightning__showtoast', (e) => toasts.push(e.detail));
    setInput(el, 1, '95');
    await Promise.resolve();
    clickByLabel(el, 'Queue draft (offline-safe)');
    await Promise.resolve();
    clickByLabel(el, 'Sync now');
    await Promise.resolve();
    await Promise.resolve();
    expect(toasts[0].title).toBe('Sync failed');
    expect(counts(el)).toContain('Queued: 1');
  });
});
