import { LightningElement, api, wire } from 'lwc';
import { publish, MessageContext } from 'lightning/messageService';
import AGENT_CHANNEL from '@salesforce/messageChannel/Agent_Message__c';

export default class AgentConsoleWorkspace extends LightningElement {
  @api recordId;
  lastMacro = '';

  @wire(MessageContext) messageContext;

  handleMacro(event) {
    this.lastMacro = event.detail.label || 'macro';
    publish(this.messageContext, AGENT_CHANNEL, {
      recordId: this.recordId,
      kind: 'macro-done',
      payload: this.lastMacro,
    });
  }
}
