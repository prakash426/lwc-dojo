import { LightningElement, api } from 'lwc';

// Jest stub for the lightning-illustration base component (Spring '26).
// sfdx-lwc-jest does not ship one yet, so this repo provides it.
export default class Illustration extends LightningElement {
  @api illustrationName;
  @api size;
}
