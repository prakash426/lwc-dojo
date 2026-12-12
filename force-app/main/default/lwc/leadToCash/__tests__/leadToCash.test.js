import { createElement } from 'lwc';
import LeadToCash from 'c/leadToCash';
describe('leadToCash orchestrator', () => {
  afterEach(() => {
    while (document.body.firstChild) document.body.removeChild(document.body.firstChild);
  });
  it('renders progress + approval button', () => {
    const el = createElement('c-lead-to-cash', { is: LeadToCash });
    document.body.appendChild(el);
    expect(el.shadowRoot.querySelector('lightning-progress-indicator')).not.toBeNull();
    expect(el.shadowRoot.querySelector('lightning-button')).not.toBeNull();
  });
  it('starts on the worklist stage and advances when approval launches', async () => {
    const el = createElement('c-lead-to-cash', { is: LeadToCash });
    el.oppId = '0061';
    document.body.appendChild(el);
    await Promise.resolve();
    expect(el.shadowRoot.querySelector('lightning-progress-indicator').currentStep).toBe('worklist');
    el.shadowRoot.querySelector('lightning-button').click();
    await Promise.resolve();
    expect(el.shadowRoot.querySelector('lightning-progress-indicator').currentStep).toBe('approval');
  });
});
