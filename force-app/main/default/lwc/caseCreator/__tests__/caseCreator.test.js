import { createElement } from '@lwc/engine-dom';
import { subscribe } from 'lightning/messageService';
import CaseCreator from 'c/caseCreator';

jest.mock('lightning/uiRecordApi', () => ({ createRecord: jest.fn() }), { virtual: true });
const { createRecord } = require('lightning/uiRecordApi');

describe('c-case-creator', () => {
  afterEach(() => {
    while (document.body.firstChild) document.body.removeChild(document.body.firstChild);
    jest.clearAllMocks();
  });

  async function mount() {
    const el = createElement('c-case-creator', { is: CaseCreator });
    document.body.appendChild(el);
    await Promise.resolve();
    return el;
  }

  function fillSubject(el, value) {
    const subject = el.shadowRoot.querySelector('lightning-input');
    subject.value = value;
    subject.dispatchEvent(new CustomEvent('change'));
  }

  it('creates a case and shows the upload step', async () => {
    createRecord.mockResolvedValue({ id: '5001' });
    const el = await mount();
    fillSubject(el, 'Broken widget');
    el.shadowRoot.querySelector('lightning-button').click();
    await Promise.resolve();
    await Promise.resolve();
    await Promise.resolve();
    expect(createRecord).toHaveBeenCalledWith({
      apiName: 'Case',
      fields: expect.objectContaining({ Subject: 'Broken widget' }),
    });
    expect(el.shadowRoot.querySelector('lightning-file-upload')).not.toBeNull();
  });

  it('prefills subject and description from the finder search term', async () => {
    const el = await mount();
    subscribe.mock.calls[0][2]({ term: 'password reset' });
    await Promise.resolve();
    expect(el.shadowRoot.textContent).toContain('Prefilled from your search: "password reset"');
    expect(el.shadowRoot.querySelector('lightning-input').value).toBe('Help with: password reset');
    expect(el.shadowRoot.querySelector('lightning-textarea').value).toContain('password reset');
  });

  it('does not overwrite user-typed content with late search terms', async () => {
    const el = await mount();
    fillSubject(el, 'My own words');
    subscribe.mock.calls[0][2]({ term: 'password reset' });
    await Promise.resolve();
    expect(el.shadowRoot.querySelector('lightning-input').value).toBe('My own words');
  });

  it('shows the error panel when creation fails', async () => {
    createRecord.mockRejectedValue({ body: { message: 'denied' } });
    const el = await mount();
    fillSubject(el, 'Broken widget');
    el.shadowRoot.querySelector('lightning-button').click();
    await Promise.resolve();
    await Promise.resolve();
    await Promise.resolve();
    const panel = el.shadowRoot.querySelector('c-error-panel');
    expect(panel).not.toBeNull();
    expect(panel.shadowRoot.textContent).toContain('denied');
  });

  it('toasts on upload finish and opens the created case', async () => {
    createRecord.mockResolvedValue({ id: '5001' });
    const el = await mount();
    const toasts = [];
    el.addEventListener('lightning__showtoast', (e) => toasts.push(e.detail));
    fillSubject(el, 'Broken widget');
    el.shadowRoot.querySelector('lightning-button').click();
    await Promise.resolve();
    await Promise.resolve();
    await Promise.resolve();
    el.shadowRoot
      .querySelector('lightning-file-upload')
      .dispatchEvent(new CustomEvent('uploadfinished', { detail: { files: [{ name: 'a.png' }, { name: 'b.png' }] } }));
    expect(toasts[toasts.length - 1].title).toBe('Upload complete');
    expect(toasts[toasts.length - 1].message).toContain('2 file(s)');
    [...el.shadowRoot.querySelectorAll('lightning-button')].find((b) => b.label === 'Open Case').click();
    await Promise.resolve();
  });
});
