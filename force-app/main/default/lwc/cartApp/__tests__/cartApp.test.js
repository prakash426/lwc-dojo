import { createElement } from 'lwc';
import CartApp from 'c/cartApp';
import { setCartLines } from 'c/stateStore';

describe('c-cart-app', () => {
  afterEach(() => {
    while (document.body.firstChild) document.body.removeChild(document.body.firstChild);
    setCartLines([]);
  });

  it('composes list and summary and reports the last update source', async () => {
    const el = createElement('c-cart-app', { is: CartApp });
    document.body.appendChild(el);
    await Promise.resolve();
    expect(el.shadowRoot.querySelector('c-cart-list')).not.toBeNull();
    expect(el.shadowRoot.querySelector('c-cart-summary')).not.toBeNull();
    expect(el.shadowRoot.textContent).not.toContain('Last update from');
    el.shadowRoot
      .querySelector('c-cart-list')
      .dispatchEvent(new CustomEvent('cartupdate', { detail: { source: 'cartList' } }));
    await Promise.resolve();
    expect(el.shadowRoot.textContent).toContain('Last update from: cartList');
  });
});
