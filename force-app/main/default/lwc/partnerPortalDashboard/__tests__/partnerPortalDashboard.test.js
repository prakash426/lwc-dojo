import { createElement } from 'lwc';
import { refreshApex } from '@salesforce/apex';
import getMyCases from '@salesforce/apex/PortalService.getMyCases';

jest.mock(
  '@salesforce/apex/PortalService.getMyCases',
  () => {
    const { createApexTestWireAdapter } = require('@salesforce/wire-service-jest-util');
    return { default: createApexTestWireAdapter(jest.fn()) };
  },
  { virtual: true }
);
import getCaseFiles from '@salesforce/apex/PortalService.getCaseFiles';
import PartnerPortalDashboard from 'c/partnerPortalDashboard';

jest.mock('@salesforce/apex', () => ({ refreshApex: jest.fn(() => Promise.resolve()) }), { virtual: true });
jest.mock('@salesforce/apex/PortalService.getCaseFiles', () => ({ default: jest.fn(() => Promise.resolve([])) }), {
  virtual: true,
});

const CASES = [{ Id: '5001', CaseNumber: '0001', Subject: 'Leak', Status: 'New' }];

describe('c-partner-portal-dashboard', () => {
  afterEach(() => {
    while (document.body.firstChild) document.body.removeChild(document.body.firstChild);
    jest.clearAllMocks();
  });

  async function mount() {
    const el = createElement('c-partner-portal-dashboard', { is: PartnerPortalDashboard });
    document.body.appendChild(el);
    await Promise.resolve();
    return el;
  }

  it('renders partner cases table', async () => {
    const el = await mount();
    getMyCases.emit(CASES);
    await Promise.resolve();
    await Promise.resolve();
    const table = el.shadowRoot.querySelector('lightning-datatable');
    expect(table).not.toBeNull();
    expect(table.data).toHaveLength(1);
    expect(el.shadowRoot.querySelector('lightning-record-view-form')).toBeNull();
  });

  it('shows error alert on wire failure', async () => {
    const el = await mount();
    getMyCases.error({ message: 'no sharing access' });
    await Promise.resolve();
    await Promise.resolve();
    expect(el.shadowRoot.querySelector('[role="alert"]').textContent).toContain('no sharing access');
  });

  it('opens case detail with files and navigates back', async () => {
    getCaseFiles.mockResolvedValue([{ Id: '0691', Title: 'spec.pdf', ContentSize: 42 }]);
    const el = await mount();
    getMyCases.emit(CASES);
    await Promise.resolve();
    await Promise.resolve();
    el.shadowRoot
      .querySelector('lightning-datatable')
      .dispatchEvent(new CustomEvent('rowaction', { detail: { action: { name: 'open' }, row: { Id: '5001' } } }));
    await Promise.resolve();
    await Promise.resolve();
    await Promise.resolve();
    expect(getCaseFiles).toHaveBeenCalledWith({ caseId: '5001' });
    expect(el.shadowRoot.querySelector('lightning-record-view-form')).not.toBeNull();
    expect(el.shadowRoot.textContent).toContain('spec.pdf');
    const back = [...el.shadowRoot.querySelectorAll('lightning-button')].find((b) => b.label === 'Back to cases');
    back.click();
    await Promise.resolve();
    expect(el.shadowRoot.querySelector('lightning-datatable')).not.toBeNull();
    expect(refreshApex).toHaveBeenCalled();
  });
});
