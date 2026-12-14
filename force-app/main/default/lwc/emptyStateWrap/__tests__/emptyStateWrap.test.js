import { createElement } from 'lwc';
import EmptyStateWrap from 'c/emptyStateWrap';

describe('c-empty-state-wrap', () => {
  afterEach(() => {
    while (document.body.firstChild) document.body.removeChild(document.body.firstChild);
  });

  it('passes title and illustration through to the base empty state', async () => {
    const el = createElement('c-empty-state-wrap', { is: EmptyStateWrap });
    el.heading = 'Queue clear';
    el.description = 'No new leads. Nice work.';
    el.illustrationName = 'empty:desert';
    document.body.appendChild(el);
    await Promise.resolve();
    const inner = el.shadowRoot.querySelector('lightning-empty-state');
    expect(inner).not.toBeNull();
    expect(inner.title).toBe('Queue clear');
    expect(inner.illustrationName).toBe('empty:desert');
    expect(inner.querySelector('p').textContent).toBe('No new leads. Nice work.');
  });

  it('ships friendly defaults', async () => {
    const el = createElement('c-empty-state-wrap', { is: EmptyStateWrap });
    document.body.appendChild(el);
    await Promise.resolve();
    const inner = el.shadowRoot.querySelector('lightning-empty-state');
    expect(inner.title).toBe('Nothing here yet');
    expect(inner.illustrationName).toBe('empty:desert');
  });
});
