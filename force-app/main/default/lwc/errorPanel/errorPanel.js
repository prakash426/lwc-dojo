import { LightningElement, api } from 'lwc';
import { reduceErrors } from 'c/utilsLib';

export default class ErrorPanel extends LightningElement {
  // Shown in the empty state when there are no errors. Callers such as the
  // consent console override it with context, e.g. "No consents for this brand."
  @api friendlyMessage = 'No data to display.';
  _errors;
  @api
  get errors() {
    return this._errors;
  }
  set errors(value) {
    this._errors = value;
    this.messages = reduceErrors(value);
  }
  messages = [];
  get hasErrors() {
    return this.messages.length > 0;
  }
}
