import { createElement } from 'lwc';
import { refreshApex } from '@salesforce/apex';
import getQueue from '@salesforce/apex/RoutingService.getQueue';

jest.mock(
  '@salesforce/apex/RoutingService.getQueue',
  () => {
    const { createApexTestWireAdapter } = require('@salesforce/wire-service-jest-util');
    return { default: createApexTestWireAdapter(jest.fn()) };
  },
  { virtual: true }
);
import routeCase from '@salesforce/apex/RoutingService.routeCase';
import OmnichannelHub from 'c/omnichannelHub';

jest.mock('@salesforce/apex', () => ({ refreshApex: jest.fn(() => Promise.resolve()) }), { virtual: true });
jest.mock('@salesforce/apex/RoutingService.routeCase', () => ({ default: jest.fn(() => Promise.resolve()) }), {
  virtual: true,
});

const QUEUE = [
  { Id: 'a', Subject: 's1', Origin: 'bot', Status: 'New' },
  { Id: 'b', Subject: 's2', Origin: 'portal', Status: 'New' },
];

describe('omnichannelHub analytics tiles', () => {
  afterEach(() => {
    while (document.body.firstChild) document.body.removeChild(document.body.firstChild);
    jest.clearAllMocks();
  });

  async function mount() {
    const el = createElement('c-omnichannel-hub', { is: OmnichannelHub });
    document.body.appendChild(el);
    await Promise.resolve();
    return el;
  }

  function tileCounts(el) {
    const out = {};
    el.shadowRoot.querySelectorAll('lightning-tile').forEach((t) => {
      out[t.label] = Number(t.querySelector('[data-channel]').textContent);
    });
    return out;
  }

  it('computes per-channel stats', async () => {
    const el = await mount();
    getQueue.emit(QUEUE);
    await Promise.resolve();
    await Promise.resolve();
    expect(tileCounts(el)).toEqual({ Bot: 1, Console: 0, Portal: 1 });
    expect(el.shadowRoot.querySelector('lightning-datatable').data).toHaveLength(2);
  });

  it('refreshes the queue when a routing event arrives', async () => {
    const el = await mount();
    getQueue.emit(QUEUE);
    await Promise.resolve();
    await Promise.resolve();
    el.shadowRoot
      .querySelector('lightning-emp-api')
      .dispatchEvent(new CustomEvent('message', { detail: { payload: { CaseId__c: '5001' } } }));
    await Promise.resolve();
    expect(refreshApex).toHaveBeenCalled();
  });

  it('routes a case from the row action and refreshes', async () => {
    const el = await mount();
    getQueue.emit(QUEUE);
    await Promise.resolve();
    await Promise.resolve();
    el.shadowRoot
      .querySelector('lightning-datatable')
      .dispatchEvent(new CustomEvent('rowaction', { detail: { action: { name: 'route' }, row: { Id: 'a' } } }));
    await Promise.resolve();
    await Promise.resolve();
    await Promise.resolve();
    expect(routeCase).toHaveBeenCalledWith({ caseId: 'a', skill: 'General' });
    expect(refreshApex).toHaveBeenCalled();
  });
});
