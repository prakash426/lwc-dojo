import { createElement } from 'lwc';
import CartSummary from 'c/cartSummary';
import { setCartLines, updateLineQty } from 'c/stateStore';

const LINES = [
  { Id: '00k1', ProductName: 'Widget', Quantity: 2, UnitPrice: 100, LineTotal: 200 },
  { Id: '00k2', ProductName: 'Gadget', Quantity: 1, UnitPrice: 50, LineTotal: 50 },
];

describe('c-cart-summary', () => {
  afterEach(() => {
    while (document.body.firstChild) document.body.removeChild(document.body.firstChild);
    setCartLines([]);
  });

  it('renders totals from shared state and reacts to edits without refetch', async () => {
    setCartLines(LINES);
    const el = createElement('c-cart-summary', { is: CartSummary });
    document.body.appendChild(el);
    await Promise.resolve();
    const details = [...el.shadowRoot.querySelectorAll('dd')].map((d) => d.textContent);
    expect(details[0]).toBe('2');
    expect(details[1]).toBe('3');
    expect(el.shadowRoot.querySelector('lightning-formatted-number').value).toBe(250);
    updateLineQty('00k1', 5);
    await Promise.resolve();
    const after = [...el.shadowRoot.querySelectorAll('dd')].map((d) => d.textContent);
    expect(after[1]).toBe('6');
    expect(el.shadowRoot.querySelector('lightning-formatted-number').value).toBe(550);
  });
});
