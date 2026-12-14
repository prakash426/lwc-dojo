import { createElement } from 'lwc';
import { refreshApex } from '@salesforce/apex';
import getPendingRequests from '@salesforce/apex/ApprovalService.getPendingRequests';

jest.mock(
  '@salesforce/apex/ApprovalService.getPendingRequests',
  () => {
    const { createApexTestWireAdapter } = require('@salesforce/wire-service-jest-util');
    return { default: createApexTestWireAdapter(jest.fn()) };
  },
  { virtual: true }
);
import updateComments from '@salesforce/apex/ApprovalService.updateComments';
import ApprovalInbox from 'c/approvalInbox';

jest.mock('@salesforce/apex', () => ({ refreshApex: jest.fn(() => Promise.resolve()) }), { virtual: true });
jest.mock('@salesforce/apex/ApprovalService.updateComments', () => ({ default: jest.fn(() => Promise.resolve()) }), {
  virtual: true,
});
jest.mock(
  'lightning/empApi',
  () => ({ subscribe: jest.fn(() => Promise.resolve({})), unsubscribe: jest.fn(), onError: jest.fn() }),
  { virtual: true }
);

const ROWS = [
  {
    Id: 'a00000000000001AAA',
    Name: 'AR-1',
    Requested_Discount__c: 12,
    Comments__c: '',
    Status__c: 'Pending',
    Opportunity__r: { Name: 'Acme' },
  },
];

describe('c-approval-inbox', () => {
  afterEach(() => {
    while (document.body.firstChild) document.body.removeChild(document.body.firstChild);
    jest.clearAllMocks();
  });

  async function mount() {
    const el = createElement('c-approval-inbox', { is: ApprovalInbox });
    document.body.appendChild(el);
    await Promise.resolve();
    return el;
  }

  it('renders rows from wire', async () => {
    const el = await mount();
    getPendingRequests.emit(ROWS);
    await Promise.resolve();
    await Promise.resolve();
    const table = el.shadowRoot.querySelector('lightning-datatable');
    expect(table).not.toBeNull();
    expect(table.data).toHaveLength(1);
    expect(table.data[0].oppName).toBe('Acme');
  });

  it('shows empty state when queue is clear', async () => {
    const el = await mount();
    getPendingRequests.emit([]);
    await Promise.resolve();
    await Promise.resolve();
    expect(el.shadowRoot.querySelector('.empty-state').textContent).toContain('Inbox zero');
  });

  it('shows error panel on wire failure', async () => {
    const el = await mount();
    getPendingRequests.error({ message: 'denied' });
    await Promise.resolve();
    await Promise.resolve();
    expect(el.shadowRoot.querySelector('[role="alert"]').textContent).toContain('denied');
  });

  it('refreshes the wire when the refresh button is clicked', async () => {
    const el = await mount();
    getPendingRequests.emit(ROWS);
    await Promise.resolve();
    await Promise.resolve();
    el.shadowRoot.querySelector('lightning-button-icon').click();
    await Promise.resolve();
    expect(refreshApex).toHaveBeenCalled();
  });

  it('opens the decision modal from a row action and toasts the outcome', async () => {
    const el = await mount();
    getPendingRequests.emit(ROWS);
    await Promise.resolve();
    await Promise.resolve();
    const toasts = [];
    el.addEventListener('lightning__showtoast', (e) => toasts.push(e.detail));
    el.shadowRoot
      .querySelector('lightning-datatable')
      .dispatchEvent(
        new CustomEvent('rowaction', { detail: { action: { name: 'approve' }, row: { Id: 'a00000000000001AAA' } } })
      );
    await Promise.resolve();
    const modal = el.shadowRoot.querySelector('c-approval-action-modal');
    expect(modal).not.toBeNull();
    expect(modal.action).toBe('approve');
    modal.dispatchEvent(new CustomEvent('decided', { detail: { recordId: 'a00000000000001AAA', approved: true } }));
    await Promise.resolve();
    expect(el.shadowRoot.querySelector('c-approval-action-modal')).toBeNull();
    expect(toasts[0].title).toBe('Approved');
    expect(refreshApex).toHaveBeenCalled();
  });

  it('closes the modal without deciding', async () => {
    const el = await mount();
    getPendingRequests.emit(ROWS);
    await Promise.resolve();
    await Promise.resolve();
    el.shadowRoot
      .querySelector('lightning-datatable')
      .dispatchEvent(
        new CustomEvent('rowaction', { detail: { action: { name: 'reject' }, row: { Id: 'a00000000000001AAA' } } })
      );
    await Promise.resolve();
    el.shadowRoot.querySelector('c-approval-action-modal').dispatchEvent(new CustomEvent('close'));
    await Promise.resolve();
    expect(el.shadowRoot.querySelector('c-approval-action-modal')).toBeNull();
  });

  it('saves inline comment edits and refreshes', async () => {
    const el = await mount();
    getPendingRequests.emit(ROWS);
    await Promise.resolve();
    await Promise.resolve();
    el.shadowRoot
      .querySelector('lightning-datatable')
      .dispatchEvent(
        new CustomEvent('save', { detail: { draftValues: [{ Id: 'a00000000000001AAA', Comments__c: 'Looks good' }] } })
      );
    await Promise.resolve();
    await Promise.resolve();
    await Promise.resolve();
    expect(refreshApex).toHaveBeenCalled();
  });

  it('toasts when inline save fails', async () => {
    updateComments.mockRejectedValueOnce({ body: { message: 'locked' } });
    const el = await mount();
    getPendingRequests.emit(ROWS);
    await Promise.resolve();
    await Promise.resolve();
    const toasts = [];
    el.addEventListener('lightning__showtoast', (e) => toasts.push(e.detail));
    el.shadowRoot
      .querySelector('lightning-datatable')
      .dispatchEvent(
        new CustomEvent('save', { detail: { draftValues: [{ Id: 'a00000000000001AAA', Comments__c: 'x' }] } })
      );
    await Promise.resolve();
    await Promise.resolve();
    await Promise.resolve();
    expect(toasts[0].title).toBe('Save failed');
  });
});
