import { createElement } from 'lwc';
import decideRequest from '@salesforce/apex/ApprovalService.decideRequest';
import ApprovalActionModal from 'c/approvalActionModal';

jest.mock('@salesforce/apex/ApprovalService.decideRequest', () => ({ default: jest.fn() }), { virtual: true });

describe('c-approval-action-modal', () => {
  afterEach(() => {
    while (document.body.firstChild) document.body.removeChild(document.body.firstChild);
    jest.clearAllMocks();
  });

  async function mount(action = 'approve') {
    const el = createElement('c-approval-action-modal', { is: ApprovalActionModal });
    el.recordId = 'a0001';
    el.action = action;
    document.body.appendChild(el);
    await Promise.resolve();
    return el;
  }

  function clickByLabel(el, label) {
    [...el.shadowRoot.querySelectorAll('lightning-button')].find((b) => b.label === label).click();
  }

  it('confirms approval and emits decided with the record id', async () => {
    decideRequest.mockResolvedValue(undefined);
    const el = await mount('approve');
    const seen = [];
    el.addEventListener('decided', (e) => seen.push(e.detail));
    expect(el.shadowRoot.querySelector('h2').textContent).toBe('Approve');
    clickByLabel(el, 'Approve');
    await Promise.resolve();
    await Promise.resolve();
    expect(decideRequest).toHaveBeenCalledWith({ requestId: 'a0001', approved: true, comments: '' });
    expect(seen).toEqual([{ recordId: 'a0001', approved: true }]);
  });

  it('requires comments when rejecting', async () => {
    decideRequest.mockResolvedValue(undefined);
    const el = await mount('reject');
    const seen = [];
    el.addEventListener('decided', (e) => seen.push(e.detail));
    const area = el.shadowRoot.querySelector('lightning-textarea');
    area.reportValidity = jest.fn(() => false);
    clickByLabel(el, 'Reject');
    await Promise.resolve();
    expect(area.reportValidity).toHaveBeenCalled();
    expect(decideRequest).not.toHaveBeenCalled();
    expect(seen).toHaveLength(0);
    area.value = 'Over budget';
    area.dispatchEvent(new CustomEvent('change'));
    clickByLabel(el, 'Reject');
    await Promise.resolve();
    await Promise.resolve();
    expect(decideRequest).toHaveBeenCalledWith({ requestId: 'a0001', approved: false, comments: 'Over budget' });
    expect(seen).toEqual([{ recordId: 'a0001', approved: false }]);
  });

  it('shows the server error when deciding fails', async () => {
    decideRequest.mockRejectedValue({ body: { message: 'already decided' } });
    const el = await mount('approve');
    clickByLabel(el, 'Approve');
    await Promise.resolve();
    await Promise.resolve();
    expect(el.shadowRoot.textContent).toContain('already decided');
  });

  it('emits close when cancelled', async () => {
    const el = await mount('approve');
    const seen = [];
    el.addEventListener('close', () => seen.push(true));
    clickByLabel(el, 'Cancel');
    expect(seen).toHaveLength(1);
    expect(decideRequest).not.toHaveBeenCalled();
  });
});
