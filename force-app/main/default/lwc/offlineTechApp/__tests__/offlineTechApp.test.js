import { createElement } from 'lwc';
import { getRecord } from 'lightning/uiRecordApi';
import OfflineTechApp from 'c/offlineTechApp';

describe('offlineTechApp', () => {
  afterEach(() => {
    while (document.body.firstChild) document.body.removeChild(document.body.firstChild);
    localStorage.clear();
    Object.defineProperty(window.navigator, 'onLine', { value: true, configurable: true });
  });

  async function mount() {
    const el = createElement('c-offline-tech-app', { is: OfflineTechApp });
    el.recordId = '0WO000000000001';
    document.body.appendChild(el);
    await Promise.resolve();
    return el;
  }

  function typeNotes(el, text) {
    const area = el.shadowRoot.querySelector('lightning-textarea');
    area.value = text;
    area.dispatchEvent(new CustomEvent('change'));
  }

  function clickByLabel(el, label) {
    [...el.shadowRoot.querySelectorAll('lightning-button')].find((b) => b.label === label).click();
  }

  function queueLine(el) {
    return [...el.shadowRoot.querySelectorAll('p')].find((p) => p.textContent.includes('Queued drafts')).textContent;
  }

  test('queues drafts and syncs when the server matches', async () => {
    const el = await mount();
    getRecord.emit({ fields: { Description: { value: '' } } });
    await Promise.resolve();
    typeNotes(el, 'fixed valve');
    await Promise.resolve();
    clickByLabel(el, 'Save draft');
    await Promise.resolve();
    expect(queueLine(el)).toContain('Queued drafts: 1');
    expect(JSON.parse(localStorage.getItem('techDrafts'))).toHaveLength(1);
    clickByLabel(el, 'Sync now');
    await Promise.resolve();
    await Promise.resolve();
    expect(queueLine(el)).toContain('Queued drafts: 0');
  });

  test('flags conflict when the server changed, keep-mine resolves it', async () => {
    const el = await mount();
    getRecord.emit({ fields: { Description: { value: 'theirs' } } });
    await Promise.resolve();
    typeNotes(el, 'mine');
    await Promise.resolve();
    clickByLabel(el, 'Save draft');
    await Promise.resolve();
    clickByLabel(el, 'Sync now');
    await Promise.resolve();
    await Promise.resolve();
    expect(el.shadowRoot.textContent).toContain('Conflict: server changed since draft');
    clickByLabel(el, 'Keep mine');
    await Promise.resolve();
    expect(el.shadowRoot.textContent).not.toContain('Conflict: server changed since draft');
    expect(queueLine(el)).toContain('Queued drafts: 0');
    expect(el.shadowRoot.querySelector('lightning-textarea').value).toBe('mine');
  });

  test('take-server adopts the server notes', async () => {
    const el = await mount();
    getRecord.emit({ fields: { Description: { value: 'theirs' } } });
    await Promise.resolve();
    typeNotes(el, 'mine');
    await Promise.resolve();
    clickByLabel(el, 'Save draft');
    await Promise.resolve();
    clickByLabel(el, 'Sync now');
    await Promise.resolve();
    await Promise.resolve();
    clickByLabel(el, 'Take server');
    await Promise.resolve();
    expect(el.shadowRoot.querySelector('lightning-textarea').value).toBe('theirs');
    expect(queueLine(el)).toContain('Queued drafts: 0');
  });

  test('offline badge shows and coming back online auto-syncs', async () => {
    Object.defineProperty(window.navigator, 'onLine', { value: false, configurable: true });
    const el = await mount();
    getRecord.emit({ fields: { Description: { value: '' } } });
    await Promise.resolve();
    expect(el.shadowRoot.querySelector('lightning-badge').label).toBe('OFFLINE - drafts queued');
    typeNotes(el, 'storm damage');
    await Promise.resolve();
    clickByLabel(el, 'Save draft');
    await Promise.resolve();
    expect(queueLine(el)).toContain('Queued drafts: 1');
    window.dispatchEvent(new CustomEvent('online'));
    await Promise.resolve();
    await Promise.resolve();
    expect(queueLine(el)).toContain('Queued drafts: 0');
    expect(el.shadowRoot.querySelector('lightning-badge').label).toBe('ONLINE');
  });

  test('photo picker names the attached file', async () => {
    const el = await mount();
    const picker = el.shadowRoot.querySelector('lightning-input');
    Object.defineProperty(picker, 'files', { value: [{ name: 'crack.jpg' }], configurable: true });
    picker.dispatchEvent(new CustomEvent('change'));
    await Promise.resolve();
    expect(el.shadowRoot.textContent).toContain('Attached: crack.jpg');
  });
});
