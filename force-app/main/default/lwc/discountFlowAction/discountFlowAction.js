import { LightningElement, api } from 'lwc';

// LWC local flow action (lightning__FlowAction): client-side discount math.
// Inputs/outputs below form the action contract tested in Jest.
export default class DiscountFlowAction extends LightningElement {
  _amount = 0;
  _discountPercent = 0;

  @api
  get amount() {
    return this._amount;
  }
  set amount(value) {
    this._amount = Number(value) || 0;
  }

  @api
  get discountPercent() {
    return this._discountPercent;
  }
  set discountPercent(value) {
    this._discountPercent = Number(value) || 0;
  }

  @api
  get total() {
    return this.compute();
  }

  compute() {
    const amt = Number(this._amount) || 0;
    const pct = Math.min(100, Math.max(0, Number(this._discountPercent) || 0));
    return Math.round(amt * (1 - pct / 100) * 100) / 100;
  }

  handleAmount(e) {
    this._amount = Number(e.target.value) || 0;
  }
  handleDiscount(e) {
    this._discountPercent = Number(e.target.value) || 0;
  }

  @api invoke() {
    // Flow runtime calls invoke() for auto-layout actions.
    return { total: this.compute() };
  }
}
