import { createElement } from 'lwc';
import getCartLines from '@salesforce/apex/CartService.getCartLines';

jest.mock(
  '@salesforce/apex/CartService.getCartLines',
  () => {
    const { createApexTestWireAdapter } = require('@salesforce/wire-service-jest-util');
    return { default: createApexTestWireAdapter(jest.fn()) };
  },
  { virtual: true }
);
import CartList from 'c/cartList';
import { getCartState, setCartLines, updateLineQty, cartTotals, subscribeCart } from 'c/stateStore';

const LINES = [
  { Id: '00k1', ProductName: 'Widget', Quantity: 2, UnitPrice: 100, LineTotal: 200 },
  { Id: '00k2', ProductName: 'Gadget', Quantity: 1, UnitPrice: 50, LineTotal: 50 },
];

describe('c-cart-list + stateStore', () => {
  afterEach(() => {
    while (document.body.firstChild) document.body.removeChild(document.body.firstChild);
    jest.clearAllMocks();
    setCartLines([]);
  });

  async function mount() {
    const el = createElement('c-cart-list', { is: CartList });
    document.body.appendChild(el);
    await Promise.resolve();
    return el;
  }

  it('loads wire data into shared state', async () => {
    const el = await mount();
    getCartLines.emit(LINES);
    await Promise.resolve();
    await Promise.resolve();
    expect(getCartState().lines.length).toBe(2);
    expect(cartTotals().totalAmount).toBe(250);
    expect(el.shadowRoot.querySelector('lightning-datatable')).not.toBeNull();
  });

  it('shared qty edit is visible to every subscriber without refetch', async () => {
    setCartLines(LINES);
    const seen = [];
    const off = subscribeCart((s) => seen.push(s.lines.length));
    updateLineQty('00k1', 5);
    expect(cartTotals().totalAmount).toBe(550);
    expect(seen).toEqual([2]);
    off();
  });

  it('fires cartupdate custom event on inline save', async () => {
    const el = await mount();
    getCartLines.emit(LINES);
    await Promise.resolve();
    await Promise.resolve();
    const handler = jest.fn();
    el.addEventListener('cartupdate', handler);
    el.shadowRoot
      .querySelector('lightning-datatable')
      .dispatchEvent(new CustomEvent('save', { detail: { draftValues: [{ Id: '00k1', Quantity: 3 }] } }));
    expect(handler).toHaveBeenCalledWith(expect.objectContaining({ detail: { source: 'cartList' } }));
    expect(cartTotals().totalQty).toBe(4);
  });
});
