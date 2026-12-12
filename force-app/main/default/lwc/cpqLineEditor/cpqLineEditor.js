import { LightningElement, api } from 'lwc';
export default class CpqLineEditor extends LightningElement {
  _lines = [];
  @api
  get lines() {
    return this._lines;
  }
  set lines(value) {
    this._lines = [...(value || [])];
  }
  emit() {
    this.dispatchEvent(new CustomEvent('lineschange', { detail: { lines: this.lines } }));
  }
  handleQty(e) {
    const id = e.target.dataset.id;
    const qty = Number(e.target.value);
    this._lines = this._lines.map((l) => {
      if (l.id === id) {
        return { ...l, qty };
      }
      return l;
    });
    this.emit();
  }
  handleDisc(e) {
    const id = e.target.dataset.id;
    const discount = Number(e.target.value);
    this._lines = this._lines.map((l) => {
      if (l.id === id) {
        return { ...l, discount };
      }
      return l;
    });
    this.emit();
  }
}
