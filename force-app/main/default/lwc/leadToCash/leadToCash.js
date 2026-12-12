import { LightningElement, api, track } from 'lwc';
import { NavigationMixin } from 'lightning/navigation';
export default class LeadToCash extends NavigationMixin(LightningElement) {
  @api oppId;
  @track stage = 'worklist';
  launchApproval() {
    this.stage = 'approval';
    this[NavigationMixin.Navigate]({
      type: 'standard__flow',
      attributes: { flowApiName: 'Quote_Approval' },
      state: { flow__oppId: this.oppId },
    });
  }
}
