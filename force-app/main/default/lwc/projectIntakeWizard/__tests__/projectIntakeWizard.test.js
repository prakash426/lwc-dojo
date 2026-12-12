import { createElement } from '@lwc/engine-dom';
import ProjectIntakeWizard from 'c/projectIntakeWizard';

jest.mock('lightning/uiRecordApi', () => ({ createRecord: jest.fn() }), { virtual: true });
const { createRecord } = require('lightning/uiRecordApi');

function clickByLabel(el, label) {
  const btn = [...el.shadowRoot.querySelectorAll('lightning-button')].find((b) => b.label === label);
  btn.click();
}

// Jest base-component stubs implement reportValidity() as a no-op returning
// undefined. Simulate satisfied native constraints so the wizard's own
// validation rules (name required, budget floor) are what the tests exercise.
function satisfyNativeValidity(el) {
  el.shadowRoot.querySelectorAll('lightning-input, lightning-combobox').forEach((i) => {
    i.reportValidity = () => true;
  });
}

describe('c-project-intake-wizard', () => {
  afterEach(() => {
    while (document.body.firstChild) document.body.removeChild(document.body.firstChild);
    jest.clearAllMocks();
  });

  async function mount() {
    const el = createElement('c-project-intake-wizard', { is: ProjectIntakeWizard });
    document.body.appendChild(el);
    await Promise.resolve();
    return el;
  }

  function fillInput(el, value) {
    const input = el.shadowRoot.querySelector('lightning-input');
    input.value = value;
    input.dispatchEvent(new CustomEvent('change'));
  }

  it('blocks Next on step 1 without a name, then walks all steps and submits', async () => {
    createRecord.mockResolvedValue({ id: 'a001' });
    const el = await mount();

    satisfyNativeValidity(el);
    clickByLabel(el, 'Next');
    await Promise.resolve();
    expect(el.shadowRoot.querySelector('lightning-progress-indicator').currentStep).toBe('1');

    fillInput(el, 'Lobby Refit');
    clickByLabel(el, 'Next');
    await Promise.resolve();
    expect(el.shadowRoot.querySelector('lightning-progress-indicator').currentStep).toBe('2');

    clickByLabel(el, 'Back');
    await Promise.resolve();
    expect(el.shadowRoot.querySelector('lightning-progress-indicator').currentStep).toBe('1');

    satisfyNativeValidity(el);
    clickByLabel(el, 'Next');
    await Promise.resolve();
    satisfyNativeValidity(el);
    clickByLabel(el, 'Next');
    await Promise.resolve();
    expect(el.shadowRoot.querySelector('lightning-progress-indicator').currentStep).toBe('3');

    satisfyNativeValidity(el);
    clickByLabel(el, 'Submit');
    await Promise.resolve();
    await Promise.resolve();
    expect(createRecord).toHaveBeenCalledWith({
      apiName: 'Project__c',
      fields: expect.objectContaining({ Name: 'Lobby Refit' }),
    });
    expect(el.shadowRoot.querySelector('lightning-file-upload')).not.toBeNull();
  });

  it('blocks Next on step 2 with a negative budget', async () => {
    const el = await mount();
    satisfyNativeValidity(el);
    fillInput(el, 'Lobby Refit');
    clickByLabel(el, 'Next');
    await Promise.resolve();
    fillInput(el, '-5');
    satisfyNativeValidity(el);
    clickByLabel(el, 'Next');
    await Promise.resolve();
    expect(el.shadowRoot.querySelector('lightning-progress-indicator').currentStep).toBe('2');
    expect(el.shadowRoot.textContent).not.toContain('Review');
  });

  it('shows the error panel when submit fails', async () => {
    createRecord.mockRejectedValue({ body: { message: 'denied' } });
    const el = await mount();
    satisfyNativeValidity(el);
    fillInput(el, 'Lobby Refit');
    clickByLabel(el, 'Next');
    await Promise.resolve();
    satisfyNativeValidity(el);
    clickByLabel(el, 'Next');
    await Promise.resolve();
    satisfyNativeValidity(el);
    clickByLabel(el, 'Submit');
    await Promise.resolve();
    await Promise.resolve();
    const panel = el.shadowRoot.querySelector('c-error-panel');
    expect(panel).not.toBeNull();
    expect(panel.shadowRoot.textContent).toContain('denied');
    expect(el.shadowRoot.querySelector('lightning-file-upload')).toBeNull();
  });
});
