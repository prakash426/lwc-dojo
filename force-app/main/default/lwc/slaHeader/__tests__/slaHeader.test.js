import { createElement } from 'lwc';
import { subscribe } from 'lightning/messageService';
import SlaHeader from 'c/slaHeader';

jest.useFakeTimers();

describe('c-sla-header', () => {
  afterEach(() => {
    while (document.body.firstChild) document.body.removeChild(document.body.firstChild);
    jest.clearAllMocks();
    jest.clearAllTimers();
  });

  async function mount(recordId = '5001') {
    const el = createElement('c-sla-header', { is: SlaHeader });
    el.recordId = recordId;
    document.body.appendChild(el);
    await Promise.resolve();
    return el;
  }

  it('counts down from 30 minutes', async () => {
    const el = await mount();
    expect(el.shadowRoot.querySelector('.sla-time').textContent).toBe('29:59');
    expect(el.shadowRoot.textContent).toContain('Case: 5001');
    jest.advanceTimersByTime(2000);
    await Promise.resolve();
    expect(el.shadowRoot.querySelector('.sla-time').textContent).toBe('29:57');
  });

  it('restarts the clock when a new case is selected over LMS', async () => {
    const el = await mount();
    jest.advanceTimersByTime(61000);
    await Promise.resolve();
    expect(el.shadowRoot.querySelector('.sla-time').textContent).toBe('28:58');
    const callback = subscribe.mock.calls[0][2];
    callback({ kind: 'case-selected', recordId: '5002' });
    await Promise.resolve();
    expect(el.shadowRoot.querySelector('.sla-time').textContent).toBe('29:59');
    expect(el.shadowRoot.textContent).toContain('Case: 5002');
  });

  it('ignores unrelated LMS traffic', async () => {
    const el = await mount();
    const callback = subscribe.mock.calls[0][2];
    callback({ kind: 'macro-done' });
    await Promise.resolve();
    expect(el.shadowRoot.textContent).toContain('Case: 5001');
  });
});
