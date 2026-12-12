import { createElement } from 'lwc';
import { refreshApex } from '@salesforce/apex';
import { subscribe } from 'lightning/messageService';
import getCaseTasks from '@salesforce/apex/MacroService.getCaseTasks';

jest.mock(
  '@salesforce/apex/MacroService.getCaseTasks',
  () => {
    const { createApexTestWireAdapter } = require('@salesforce/wire-service-jest-util');
    return { default: createApexTestWireAdapter(jest.fn()) };
  },
  { virtual: true }
);
import CaseTimeline from 'c/caseTimeline';

jest.mock('@salesforce/apex', () => ({ refreshApex: jest.fn(() => Promise.resolve()) }), { virtual: true });

const TASKS = [{ Id: '00T1', Subject: 'First response', Status: 'Completed', ActivityDate: '2026-11-01' }];

describe('c-case-timeline', () => {
  afterEach(() => {
    while (document.body.firstChild) document.body.removeChild(document.body.firstChild);
    jest.clearAllMocks();
  });

  async function mount() {
    const el = createElement('c-case-timeline', { is: CaseTimeline });
    el.recordId = '5001';
    document.body.appendChild(el);
    await Promise.resolve();
    return el;
  }

  it('renders wired tasks as a timeline', async () => {
    const el = await mount();
    getCaseTasks.emit(TASKS);
    await Promise.resolve();
    await Promise.resolve();
    expect(el.shadowRoot.textContent).toContain('First response');
    expect(el.shadowRoot.textContent).toContain('Completed - 2026-11-01');
    expect(el.shadowRoot.textContent).not.toContain('No activity yet');
  });

  it('shows the empty state and the error alert', async () => {
    const el = await mount();
    getCaseTasks.emit([]);
    await Promise.resolve();
    await Promise.resolve();
    expect(el.shadowRoot.textContent).toContain('No activity yet');
    getCaseTasks.error({ message: 'denied' });
    await Promise.resolve();
    await Promise.resolve();
    expect(el.shadowRoot.querySelector('[role="alert"]').textContent).toContain('denied');
  });

  it('refreshes when a sibling macro completes', async () => {
    const el = await mount();
    getCaseTasks.emit(TASKS);
    await Promise.resolve();
    await Promise.resolve();
    subscribe.mock.calls[0][2]({ kind: 'macro-done' });
    await Promise.resolve();
    expect(refreshApex).toHaveBeenCalled();
    expect(el.shadowRoot.textContent).toContain('First response');
  });

  it('retargets the wire when another case is selected', async () => {
    await mount();
    subscribe.mock.calls[0][2]({ kind: 'case-selected', recordId: '5009' });
    await Promise.resolve();
    expect(getCaseTasks.getLastConfig()).toEqual({ caseId: '5009' });
  });
});
