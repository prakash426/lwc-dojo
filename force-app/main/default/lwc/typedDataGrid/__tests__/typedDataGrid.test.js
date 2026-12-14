import { createElement } from 'lwc';
import TypedDataGrid from 'c/typedDataGrid';

describe('c-typed-data-grid', () => {
  afterEach(() => {
    while (document.body.firstChild) document.body.removeChild(document.body.firstChild);
  });

  it('exposes the typed public contract and emits search events', async () => {
    const el = createElement('c-typed-data-grid', { is: TypedDataGrid });
    el.objectApiName = 'Contact';
    el.columns = [{ label: 'Name', fieldName: 'Name' }];
    const seen = [];
    el.addEventListener('search', (e) => seen.push(e.detail.key));
    document.body.appendChild(el);
    await Promise.resolve();
    expect(el.objectApiName).toBe('Contact');
    expect(el.shadowRoot.querySelector('lightning-datatable').columns).toHaveLength(1);
    const input = el.shadowRoot.querySelector('lightning-input');
    input.value = 'Acme';
    input.dispatchEvent(new CustomEvent('change'));
    await Promise.resolve();
    expect(seen).toEqual(['Acme']);
    expect(el.shadowRoot.querySelector('lightning-datatable').data).toEqual([]);
  });
});
