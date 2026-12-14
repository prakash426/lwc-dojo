import { createElement } from 'lwc';
import { subscribe } from 'lightning/messageService';
import getThread from '@salesforce/apex/CapstoneServiceService.getThread';
import CaseToResolution from 'c/caseToResolution';

jest.mock('@salesforce/apex/CapstoneServiceService.getThread', () => ({ default: jest.fn() }), { virtual: true });

describe('c-case-to-resolution', () => {
  afterEach(() => {
    while (document.body.firstChild) document.body.removeChild(document.body.firstChild);
    jest.clearAllMocks();
  });

  async function mount() {
    const el = createElement('c-case-to-resolution', { is: CaseToResolution });
    document.body.appendChild(el);
    await Promise.resolve();
    return el;
  }

  it('subscribes to the case thread channel', async () => {
    await mount();
    expect(subscribe).toHaveBeenCalled();
  });

  it('appends LMS thread events to the timeline', async () => {
    const el = await mount();
    const callback = subscribe.mock.calls[0][2];
    callback({ caseId: '5001', stage: 'Triage' });
    await Promise.resolve();
    callback({ caseId: '5001', stage: 'Field Fix' });
    await Promise.resolve();
    const rows = [...el.shadowRoot.querySelectorAll('p')].map((p) => p.textContent);
    expect(rows).toEqual(['Triage: 5001', 'Field Fix: 5001']);
  });

  it('refreshes the thread from Apex on demand', async () => {
    getThread.mockResolvedValue([{ caseId: '5002', stage: 'Resolved' }]);
    const el = await mount();
    el.shadowRoot.querySelector('lightning-button').click();
    await Promise.resolve();
    await Promise.resolve();
    expect(getThread).toHaveBeenCalled();
    expect(el.shadowRoot.textContent).toContain('Resolved: 5002');
  });
});
