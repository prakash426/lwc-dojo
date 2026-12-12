import { createElement } from 'lwc';
import getFlags from '@salesforce/apex/FeatureFlagService.getFlags';

jest.mock(
  '@salesforce/apex/FeatureFlagService.getFlags',
  () => {
    const { createApexTestWireAdapter } = require('@salesforce/wire-service-jest-util');
    return { default: createApexTestWireAdapter(jest.fn()) };
  },
  { virtual: true }
);
import FeatureLab from 'c/featureLab';

describe('featureLab', () => {
  afterEach(() => {
    while (document.body.firstChild) document.body.removeChild(document.body.firstChild);
  });

  async function mount() {
    const el = createElement('c-feature-lab', { is: FeatureLab });
    document.body.appendChild(el);
    await Promise.resolve();
    return el;
  }

  it('renders accordions and the beta flag state', async () => {
    const el = await mount();
    getFlags.emit({ complexExprBeta: true });
    await Promise.resolve();
    await Promise.resolve();
    expect(el.shadowRoot.querySelectorAll('details').length).toBe(3);
    expect(el.shadowRoot.textContent).toContain('Beta flags: true');
    expect(getFlags.getLastConfig()).toEqual({ channel: 'preview' });
  });

  it('reports beta off when the flag is absent', async () => {
    const el = await mount();
    getFlags.emit({});
    await Promise.resolve();
    await Promise.resolve();
    expect(el.shadowRoot.textContent).toContain('Beta flags: false');
  });
});
