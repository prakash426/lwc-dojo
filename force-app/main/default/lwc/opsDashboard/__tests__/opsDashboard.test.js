import { createElement } from 'lwc';
import getTelemetry from '@salesforce/apex/OpsTelemetryService.getTelemetry';
import emailSnapshot from '@salesforce/apex/OpsTelemetryService.emailSnapshot';
import OpsDashboard from 'c/opsDashboard';

jest.mock('@salesforce/apex/OpsTelemetryService.getTelemetry', () => ({ default: jest.fn() }), { virtual: true });
jest.mock('@salesforce/apex/OpsTelemetryService.emailSnapshot', () => ({ default: jest.fn(() => Promise.resolve()) }), {
  virtual: true,
});
jest.mock(
  'lightning/platformResourceLoader',
  () => ({ loadScript: jest.fn(() => Promise.resolve()), loadStyle: jest.fn(() => Promise.resolve()) }),
  { virtual: true }
);

const POINTS = [
  { bucket: '09:00', value: 10 },
  { bucket: '09:00', value: 5 },
  { bucket: '10:00', value: 7 },
];

describe('c-ops-dashboard', () => {
  afterEach(() => {
    while (document.body.firstChild) document.body.removeChild(document.body.firstChild);
    jest.clearAllMocks();
  });

  async function mount() {
    getTelemetry.mockResolvedValue(POINTS);
    const el = createElement('c-ops-dashboard', { is: OpsDashboard });
    document.body.appendChild(el);
    await Promise.resolve();
    await Promise.resolve();
    await Promise.resolve();
    return el;
  }

  it('loads telemetry and renders the aggregated chart host', async () => {
    const el = await mount();
    expect(getTelemetry).toHaveBeenCalledWith({ groupBy: 'hour', limitSize: 500 });
    expect(el.shadowRoot.textContent).toContain('Points: 3');
    expect(el.shadowRoot.textContent).toMatch(/Render: \d+ms/);
    const canvas = el.shadowRoot.querySelector('.chart-host canvas');
    expect(canvas).not.toBeNull();
    expect(canvas.getAttribute('data-points')).toBe('2');
  });

  it('regroups telemetry when the grouping changes', async () => {
    const el = await mount();
    el.shadowRoot
      .querySelector('lightning-combobox')
      .dispatchEvent(new CustomEvent('change', { detail: { value: 'day' } }));
    await Promise.resolve();
    await Promise.resolve();
    await Promise.resolve();
    expect(getTelemetry).toHaveBeenLastCalledWith({ groupBy: 'day', limitSize: 500 });
  });

  it('emails a snapshot for the current grouping', async () => {
    const el = await mount();
    [...el.shadowRoot.querySelectorAll('lightning-button')].find((b) => b.label === 'Email PDF snapshot').click();
    await Promise.resolve();
    await Promise.resolve();
    expect(emailSnapshot).toHaveBeenCalledWith({ groupBy: 'hour' });
  });
});
