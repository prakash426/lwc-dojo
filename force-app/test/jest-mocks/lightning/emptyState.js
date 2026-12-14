import { LightningElement, api } from 'lwc';

// Jest stub for the lightning-empty-state base component (Spring '26, Beta).
// sfdx-lwc-jest does not ship one yet, so this repo provides it.
export default class EmptyState extends LightningElement {
  @api illustrationName;
  @api title;
}
