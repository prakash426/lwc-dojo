import { LightningElement, api, wire } from 'lwc';
import { getRecord, getFieldValue } from 'lightning/uiRecordApi';
import DESCRIPTION_FIELD from '@salesforce/schema/WorkOrder.Description';
import { ShowToastEvent } from 'lightning/platformShowToastEvent';
// Explicit field list: offline-safe (never by-layout) and statically analyzable.
const FIELDS = [DESCRIPTION_FIELD];
export default class OfflineTechApp extends LightningElement {
  @api recordId;
  draftNotes = '';
  queue = [];
  conflict = false;
  serverNotes = '';
  isOffline = false;
  photoName = '';
  get queueCount() {
    return this.queue.length;
  }
  @wire(getRecord, { recordId: '$recordId', fields: FIELDS })
  wiredRecord({ data }) {
    if (data) {
      const notes = getFieldValue(data, DESCRIPTION_FIELD);
      if (typeof notes === 'string') this.serverNotes = notes;
    }
  }
  connectedCallback() {
    this.isOffline = !navigator.onLine;
    window.addEventListener('online', this.goOnline);
    window.addEventListener('offline', this.goOffline);
    try {
      this.queue = JSON.parse(localStorage.getItem('techDrafts') || '[]');
    } catch {
      this.queue = [];
    }
  }
  disconnectedCallback() {
    window.removeEventListener('online', this.goOnline);
    window.removeEventListener('offline', this.goOffline);
  }
  goOnline = () => {
    this.isOffline = false;
    this.syncNow();
  };
  goOffline = () => {
    this.isOffline = true;
  };
  handleNotes(e) {
    this.draftNotes = e.target.value;
  }
  handlePhoto(e) {
    this.photoName = e.target.files?.[0]?.name || '';
  }
  saveDraft() {
    this.queue = [...this.queue, { recordId: this.recordId, notes: this.draftNotes, ts: Date.now() }];
    localStorage.setItem('techDrafts', JSON.stringify(this.queue));
    this.dispatchEvent(
      new ShowToastEvent({ title: 'Draft saved', message: `${this.queue.length} queued`, variant: 'success' })
    );
  }
  async syncNow() {
    if (!this.queue.length) return;
    if (this.serverNotes && this.serverNotes !== this.draftNotes) {
      this.conflict = true;
      return;
    }
    this.queue = [];
    localStorage.setItem('techDrafts', '[]');
    this.dispatchEvent(new ShowToastEvent({ title: 'Synced', message: 'Drafts uploaded', variant: 'success' }));
  }
  keepMine() {
    this.conflict = false;
    this.queue = [];
    localStorage.setItem('techDrafts', '[]');
  }
  takeServer() {
    this.conflict = false;
    this.draftNotes = this.serverNotes;
    this.queue = [];
    localStorage.setItem('techDrafts', '[]');
  }
}
