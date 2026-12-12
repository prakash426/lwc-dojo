import { createElement } from 'lwc';
import getInsights from '@salesforce/apex/PortalInsightService.getInsights';

jest.mock(
  '@salesforce/apex/PortalInsightService.getInsights',
  () => {
    const { createApexTestWireAdapter } = require('@salesforce/wire-service-jest-util');
    return { default: createApexTestWireAdapter(jest.fn()) };
  },
  { virtual: true }
);
import PortalToInsight from 'c/portalToInsight';

describe('portalToInsight consent gate', () => {
  afterEach(() => {
    while (document.body.firstChild) document.body.removeChild(document.body.firstChild);
  });

  async function mount() {
    const el = createElement('c-portal-to-insight', { is: PortalToInsight });
    document.body.appendChild(el);
    await Promise.resolve();
    return el;
  }

  it('shows tiles when consent is granted', async () => {
    const el = await mount();
    getInsights.emit([{ label: 'Volume', value: 42 }]);
    await Promise.resolve();
    await Promise.resolve();
    expect(el.shadowRoot.textContent).toContain('Tiles: 1');
    expect(el.shadowRoot.textContent).toContain('Volume: 42');
    expect(el.shadowRoot.querySelector('c-omnichannel-hub')).not.toBeNull();
    expect(el.shadowRoot.querySelector('c-empty-state-wrap')).toBeNull();
  });

  it('shows the empty state when there is no consent', async () => {
    const el = await mount();
    getInsights.emit([]);
    await Promise.resolve();
    await Promise.resolve();
    const wrap = el.shadowRoot.querySelector('c-empty-state-wrap');
    expect(wrap).not.toBeNull();
    expect(wrap.heading).toBe('Insights unavailable');
    expect(el.shadowRoot.querySelector('c-omnichannel-hub')).toBeNull();
  });
});
