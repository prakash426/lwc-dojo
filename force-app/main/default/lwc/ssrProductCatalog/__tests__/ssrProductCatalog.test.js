import { createElement } from 'lwc';
import getProducts from '@salesforce/apex/CatalogService.getProducts';

jest.mock(
  '@salesforce/apex/CatalogService.getProducts',
  () => {
    const { createApexTestWireAdapter } = require('@salesforce/wire-service-jest-util');
    return { default: createApexTestWireAdapter(jest.fn()) };
  },
  { virtual: true }
);
import SsrProductCatalog from 'c/ssrProductCatalog';

const PRODUCTS = [
  { Id: '01t1', Name: 'Trail Boot', Price: 120 },
  { Id: '01t2', Name: 'Day Pack', Price: 80 },
];

describe('c-ssr-product-catalog', () => {
  afterEach(() => {
    while (document.body.firstChild) document.body.removeChild(document.body.firstChild);
  });

  // Light-DOM component: assert against the element itself, not shadowRoot.
  it('renders wired products as indexable list markup', async () => {
    const el = createElement('c-ssr-product-catalog', { is: SsrProductCatalog });
    document.body.appendChild(el);
    getProducts.emit(PRODUCTS);
    await Promise.resolve();
    await Promise.resolve();
    const items = el.querySelectorAll('li');
    expect(items).toHaveLength(2);
    expect(items[0].textContent).toContain('Trail Boot');
    expect(el.querySelector('h1').textContent).toBe('Product Catalog');
    expect(el.textContent).not.toContain('No products found');
  });

  it('shows the empty state when the catalog is empty', async () => {
    const el = createElement('c-ssr-product-catalog', { is: SsrProductCatalog });
    el.category = 'Boots';
    document.body.appendChild(el);
    getProducts.emit([]);
    await Promise.resolve();
    await Promise.resolve();
    expect(el.querySelectorAll('li')).toHaveLength(0);
    expect(el.textContent).toContain('No products found');
    expect(getProducts.getLastConfig()).toEqual({ category: 'Boots' });
  });
});
