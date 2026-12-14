import { createElement } from 'lwc';
import ErrorPanel from 'c/errorPanel';

describe('c-error-panel', () => {
  afterEach(() => {
    while (document.body.firstChild) document.body.removeChild(document.body.firstChild);
  });

  it('lists normalized error messages when errors are set', async () => {
    const el = createElement('c-error-panel', { is: ErrorPanel });
    el.errors = [{ body: { message: 'apex boom' } }, 'plain boom'];
    document.body.appendChild(el);
    await Promise.resolve();
    expect(el.shadowRoot.querySelector('lightning-card')).not.toBeNull();
    expect(el.shadowRoot.textContent).toContain('apex boom');
    expect(el.shadowRoot.textContent).toContain('plain boom');
  });

  it('shows the no-data illustration when there are no errors', async () => {
    const el = createElement('c-error-panel', { is: ErrorPanel });
    document.body.appendChild(el);
    await Promise.resolve();
    expect(el.shadowRoot.querySelector('lightning-illustration')).not.toBeNull();
    expect(el.shadowRoot.textContent).toContain('No data to display.');
  });

  it('renders a caller-supplied friendly message in the empty state', async () => {
    const el = createElement('c-error-panel', { is: ErrorPanel });
    el.friendlyMessage = 'No consents for this brand.';
    document.body.appendChild(el);
    await Promise.resolve();
    expect(el.shadowRoot.textContent).toContain('No consents for this brand.');
  });
});
