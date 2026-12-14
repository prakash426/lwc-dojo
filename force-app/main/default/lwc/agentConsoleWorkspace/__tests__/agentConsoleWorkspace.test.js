import { createElement } from 'lwc';
import { publish, MessageContext } from 'lightning/messageService';
import AGENT_CHANNEL from '@salesforce/messageChannel/Agent_Message__c';
import AgentConsoleWorkspace from 'c/agentConsoleWorkspace';

describe('c-agent-console-workspace', () => {
  afterEach(() => {
    while (document.body.firstChild) document.body.removeChild(document.body.firstChild);
    jest.clearAllMocks();
  });

  it('composes console siblings and broadcasts macro completions', async () => {
    const el = createElement('c-agent-console-workspace', { is: AgentConsoleWorkspace });
    el.recordId = '5001';
    document.body.appendChild(el);
    await Promise.resolve();
    MessageContext.emit({});
    await Promise.resolve();
    expect(el.shadowRoot.querySelector('c-sla-header')).not.toBeNull();
    expect(el.shadowRoot.querySelector('c-case-timeline')).not.toBeNull();
    expect(el.shadowRoot.querySelector('c-macro-bar')).not.toBeNull();
    el.shadowRoot
      .querySelector('c-macro-bar')
      .dispatchEvent(new CustomEvent('macroexecuted', { detail: { label: 'Log First Response', taskId: '00T1' } }));
    await Promise.resolve();
    expect(el.shadowRoot.querySelector('[role="status"]').textContent).toContain('Last macro: Log First Response');
    expect(publish).toHaveBeenCalledWith(expect.anything(), AGENT_CHANNEL, {
      recordId: '5001',
      kind: 'macro-done',
      payload: 'Log First Response',
    });
  });
});
