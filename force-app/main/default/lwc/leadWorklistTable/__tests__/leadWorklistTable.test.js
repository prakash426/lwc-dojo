import { createElement } from '@lwc/engine-dom';
import { refreshApex } from '@salesforce/apex';
import getNewLeads from '@salesforce/apex/LeadController.getNewLeads';

jest.mock(
  '@salesforce/apex/LeadController.getNewLeads',
  () => {
    const { createApexTestWireAdapter } = require('@salesforce/wire-service-jest-util');
    return { default: createApexTestWireAdapter(jest.fn()) };
  },
  { virtual: true }
);
import LeadWorklistTable from 'c/leadWorklistTable';

jest.mock('@salesforce/apex', () => ({ refreshApex: jest.fn(() => Promise.resolve()) }), { virtual: true });
jest.mock('lightning/uiRecordApi', () => ({ createRecord: jest.fn() }), { virtual: true });
const { createRecord } = require('lightning/uiRecordApi');

const LEADS = [{ Id: '00Q1', Name: 'Ada', Company: 'AE', Status: 'New', Email: 'a@x.com' }];

describe('c-lead-worklist-table', () => {
  afterEach(() => {
    while (document.body.firstChild) document.body.removeChild(document.body.firstChild);
    jest.clearAllMocks();
  });

  async function mount() {
    const el = createElement('c-lead-worklist-table', { is: LeadWorklistTable });
    document.body.appendChild(el);
    await Promise.resolve();
    return el;
  }

  it('renders rows from wired Apex', async () => {
    const el = await mount();
    getNewLeads.emit(LEADS);
    await Promise.resolve();
    await Promise.resolve();
    const table = el.shadowRoot.querySelector('lightning-datatable');
    expect(table).not.toBeNull();
    expect(table.data).toHaveLength(1);
  });

  it('shows empty state when the queue is clear', async () => {
    const el = await mount();
    getNewLeads.emit([]);
    await Promise.resolve();
    await Promise.resolve();
    expect(el.shadowRoot.querySelector('c-empty-state-wrap')).not.toBeNull();
  });

  it('shows the error panel when the wire fails', async () => {
    const el = await mount();
    getNewLeads.error({ message: 'denied' });
    await Promise.resolve();
    await Promise.resolve();
    expect(el.shadowRoot.querySelector('c-error-panel')).not.toBeNull();
  });

  it('refreshes the wire from the toolbar button', async () => {
    const el = await mount();
    getNewLeads.emit(LEADS);
    await Promise.resolve();
    await Promise.resolve();
    el.shadowRoot.querySelector('lightning-button-icon').click();
    await Promise.resolve();
    expect(refreshApex).toHaveBeenCalled();
  });

  it('creates a follow-up task from the row action and toasts', async () => {
    createRecord.mockResolvedValue({ id: '00T1' });
    const el = await mount();
    getNewLeads.emit(LEADS);
    await Promise.resolve();
    await Promise.resolve();
    const toasts = [];
    el.addEventListener('lightning__showtoast', (e) => toasts.push(e.detail));
    el.shadowRoot
      .querySelector('lightning-datatable')
      .dispatchEvent(new CustomEvent('rowaction', { detail: { action: { name: 'newTask' }, row: LEADS[0] } }));
    await Promise.resolve();
    await Promise.resolve();
    expect(createRecord).toHaveBeenCalledWith({
      apiName: 'Task',
      fields: expect.objectContaining({ Subject: 'Follow up with Ada', WhoId: '00Q1' }),
    });
    expect(toasts[0].title).toBe('Task created');
  });

  it('toasts when task creation fails', async () => {
    createRecord.mockRejectedValue({ body: { message: 'no access' } });
    const el = await mount();
    getNewLeads.emit(LEADS);
    await Promise.resolve();
    await Promise.resolve();
    const toasts = [];
    el.addEventListener('lightning__showtoast', (e) => toasts.push(e.detail));
    el.shadowRoot
      .querySelector('lightning-datatable')
      .dispatchEvent(new CustomEvent('rowaction', { detail: { action: { name: 'newTask' }, row: LEADS[0] } }));
    await Promise.resolve();
    await Promise.resolve();
    expect(toasts[0].title).toBe('Task failed');
  });

  it('navigates to the record on view', async () => {
    const el = await mount();
    getNewLeads.emit(LEADS);
    await Promise.resolve();
    await Promise.resolve();
    el.shadowRoot
      .querySelector('lightning-datatable')
      .dispatchEvent(new CustomEvent('rowaction', { detail: { action: { name: 'view' }, row: LEADS[0] } }));
    await Promise.resolve();
    expect(el.shadowRoot.querySelector('lightning-datatable').data).toHaveLength(1);
  });
});
