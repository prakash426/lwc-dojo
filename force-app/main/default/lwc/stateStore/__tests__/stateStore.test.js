import { getCartState, subscribeCart, setCartLines, updateLineQty, removeLine, cartTotals } from 'c/stateStore';

const LINES = [
  { Id: '00k1', ProductName: 'Widget', Quantity: 2, UnitPrice: 100, LineTotal: 200 },
  { Id: '00k2', ProductName: 'Gadget', Quantity: 1, UnitPrice: 50, LineTotal: 50 },
];

describe('c-stateStore', () => {
  afterEach(() => {
    setCartLines([]);
  });

  it('stores lines defensively and reports totals', () => {
    const input = LINES.map((l) => ({ ...l }));
    setCartLines(input);
    expect(getCartState().lines).toHaveLength(2);
    expect(cartTotals()).toEqual({ lineCount: 2, totalQty: 3, totalAmount: 250 });
    input[0].Quantity = 99;
    getCartState().lines[0].Quantity = 42;
    expect(cartTotals().totalQty).toBe(3);
  });

  it('notifies subscribers on change and stops after unsubscribe', () => {
    const seen = [];
    const off = subscribeCart((s) => seen.push(s.lines.length));
    setCartLines(LINES);
    off();
    setCartLines([]);
    expect(seen).toEqual([2]);
  });

  it('isolates throwing listeners', () => {
    const seen = [];
    const bad = () => {
      throw new Error('listener boom');
    };
    const off1 = subscribeCart(bad);
    const off2 = subscribeCart((s) => seen.push(s.lines.length));
    setCartLines(LINES);
    off1();
    off2();
    expect(seen).toEqual([2]);
  });

  it('updates quantities with recomputed line totals, ignoring unknown ids', () => {
    setCartLines(LINES);
    updateLineQty('nope', 9);
    expect(cartTotals().totalQty).toBe(3);
    updateLineQty('00k1', 5);
    expect(getCartState().lines.find((l) => l.Id === '00k1').LineTotal).toBe(500);
    expect(cartTotals().totalQty).toBe(6);
  });

  it('removes lines by id', () => {
    setCartLines(LINES);
    removeLine('00k1');
    expect(getCartState().lines.map((l) => l.Id)).toEqual(['00k2']);
    expect(cartTotals().totalAmount).toBe(50);
  });

  it('handles empty and null input', () => {
    setCartLines(null);
    expect(getCartState().lines).toEqual([]);
    expect(cartTotals()).toEqual({ lineCount: 0, totalQty: 0, totalAmount: 0 });
  });
});
