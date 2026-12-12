import { createElement } from 'lwc';
import { refreshApex } from '@salesforce/apex';
import { subscribe } from 'lightning/empApi';
import getDayPlan from '@salesforce/apex/SchedulingService.getDayPlan';

jest.mock(
  '@salesforce/apex/SchedulingService.getDayPlan',
  () => {
    const { createApexTestWireAdapter } = require('@salesforce/wire-service-jest-util');
    return { default: createApexTestWireAdapter(jest.fn()) };
  },
  { virtual: true }
);
import reschedule from '@salesforce/apex/SchedulingService.reschedule';
import FieldDayPlanner from 'c/fieldDayPlanner';

jest.mock('@salesforce/apex', () => ({ refreshApex: jest.fn(() => Promise.resolve()) }), { virtual: true });
jest.mock('@salesforce/apex/SchedulingService.reschedule', () => ({ default: jest.fn(() => Promise.resolve()) }), {
  virtual: true,
});

const APPTS = [
  { Id: 'a1', Subject: 'Valve fix', Status: 'Scheduled', SchedStartTime: '2026-11-08', City: 'Austin', State: 'TX' },
];

describe('c-field-day-planner', () => {
  afterEach(() => {
    while (document.body.firstChild) document.body.removeChild(document.body.firstChild);
    jest.clearAllMocks();
  });

  async function mount() {
    const el = createElement('c-field-day-planner', { is: FieldDayPlanner });
    document.body.appendChild(el);
    await Promise.resolve();
    return el;
  }

  it('maps appointments to map markers and rows', async () => {
    const el = await mount();
    getDayPlan.emit(APPTS);
    await Promise.resolve();
    await Promise.resolve();
    expect(el.shadowRoot.querySelector('lightning-datatable').data).toHaveLength(1);
    const markers = el.shadowRoot.querySelector('lightning-map').mapMarkers;
    expect(markers).toHaveLength(1);
    expect(markers[0].title).toBe('Valve fix');
    expect(subscribe).toHaveBeenCalledWith('/event/Tech_Status__e', -1, expect.any(Function));
  });

  it('pushes an appointment and refreshes the plan', async () => {
    const el = await mount();
    getDayPlan.emit(APPTS);
    await Promise.resolve();
    await Promise.resolve();
    el.shadowRoot
      .querySelector('lightning-datatable')
      .dispatchEvent(new CustomEvent('rowaction', { detail: { action: { name: 'push' }, row: { Id: 'a1' } } }));
    await Promise.resolve();
    await Promise.resolve();
    await Promise.resolve();
    expect(reschedule).toHaveBeenCalledWith({ apptId: 'a1', shiftHours: 1 });
    expect(refreshApex).toHaveBeenCalled();
  });

  it('shows live tech status from the platform event and refreshes', async () => {
    const el = await mount();
    getDayPlan.emit(APPTS);
    await Promise.resolve();
    await Promise.resolve();
    subscribe.mock.calls[0][2]({ data: { payload: { Tech__c: 'Maria', Status__c: 'OnSite' } } });
    await Promise.resolve();
    expect(el.shadowRoot.textContent).toContain('OnSite');
    expect(refreshApex).toHaveBeenCalled();
  });

  it('toasts when rescheduling fails', async () => {
    reschedule.mockRejectedValueOnce({ body: { message: 'locked' } });
    const el = await mount();
    const toasts = [];
    el.addEventListener('lightning__showtoast', (e) => toasts.push(e.detail));
    getDayPlan.emit(APPTS);
    await Promise.resolve();
    await Promise.resolve();
    el.shadowRoot
      .querySelector('lightning-datatable')
      .dispatchEvent(new CustomEvent('rowaction', { detail: { action: { name: 'push' }, row: { Id: 'a1' } } }));
    await Promise.resolve();
    await Promise.resolve();
    await Promise.resolve();
    expect(toasts).toHaveLength(1);
    expect(toasts[0].title).toBe('Reschedule failed');
  });
});
