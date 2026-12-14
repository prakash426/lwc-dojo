import { createElement } from '@lwc/engine-dom';
import search from '@salesforce/apex/KnowledgeSearchController.search';

jest.mock(
  '@salesforce/apex/KnowledgeSearchController.search',
  () => {
    const { createApexTestWireAdapter } = require('@salesforce/wire-service-jest-util');
    return { default: createApexTestWireAdapter(jest.fn()) };
  },
  { virtual: true }
);
import KnowledgeFinder from 'c/knowledgeFinder';

jest.useFakeTimers();

describe('c-knowledge-finder', () => {
  afterEach(() => {
    while (document.body.firstChild) document.body.removeChild(document.body.firstChild);
    jest.clearAllTimers();
  });

  it('debounces keystrokes into a single search', async () => {
    const el = createElement('c-knowledge-finder', { is: KnowledgeFinder });
    document.body.appendChild(el);
    const input = el.shadowRoot.querySelector('lightning-input');
    input.value = 'a';
    input.dispatchEvent(new CustomEvent('change'));
    input.value = 'ab';
    input.dispatchEvent(new CustomEvent('change'));
    input.value = 'abc';
    input.dispatchEvent(new CustomEvent('change'));
    expect(search.getLastConfig()).not.toEqual({ term: 'abc' });
    jest.advanceTimersByTime(300);
    await Promise.resolve();
    expect(search.getLastConfig()).toEqual({ term: 'abc' });
  });

  it('shows empty state when search returns no hits', async () => {
    const el = createElement('c-knowledge-finder', { is: KnowledgeFinder });
    document.body.appendChild(el);
    const input = el.shadowRoot.querySelector('lightning-input');
    input.value = 'zzz-no-match';
    input.dispatchEvent(new CustomEvent('change'));
    jest.advanceTimersByTime(300);
    search.emit([]);
    await Promise.resolve();
    expect(el.shadowRoot.querySelector('c-empty-state-wrap')).not.toBeNull();
  });
});
