import { createElement } from 'lwc';
import CpqLineEditor from 'c/cpqLineEditor';

const LINES = [
  { id: 'p1', name: 'Widget A', qty: 1, listPrice: 100, discount: 0 },
  { id: 'p2', name: 'Widget B', qty: 2, listPrice: 200, discount: 5 },
];

describe('c-cpq-line-editor', () => {
  afterEach(() => {
    while (document.body.firstChild) document.body.removeChild(document.body.firstChild);
  });

  async function mount() {
    const el = createElement('c-cpq-line-editor', { is: CpqLineEditor });
    el.lines = LINES.map((l) => ({ ...l }));
    document.body.appendChild(el);
    await Promise.resolve();
    return el;
  }

  it('emits updated lines when a quantity changes', async () => {
    const el = await mount();
    const seen = [];
    el.addEventListener('lineschange', (e) => seen.push(e.detail.lines));
    const qtyInputs = [...el.shadowRoot.querySelectorAll('lightning-input')].filter((i) => i.label === 'Qty');
    expect(qtyInputs).toHaveLength(2);
    qtyInputs[0].value = '3';
    qtyInputs[0].dispatchEvent(new CustomEvent('change'));
    await Promise.resolve();
    expect(seen).toHaveLength(1);
    expect(seen[0].find((l) => l.id === 'p1').qty).toBe(3);
    expect(seen[0].find((l) => l.id === 'p2').qty).toBe(2);
  });

  it('emits updated lines when a discount changes', async () => {
    const el = await mount();
    const seen = [];
    el.addEventListener('lineschange', (e) => seen.push(e.detail.lines));
    const discInputs = [...el.shadowRoot.querySelectorAll('lightning-input')].filter((i) => i.label === 'Discount %');
    discInputs[1].value = '10';
    discInputs[1].dispatchEvent(new CustomEvent('change'));
    await Promise.resolve();
    expect(seen).toHaveLength(1);
    expect(seen[0].find((l) => l.id === 'p2').discount).toBe(10);
    expect(seen[0].find((l) => l.id === 'p1').discount).toBe(0);
  });

  it('renders one editor row per line', async () => {
    const el = await mount();
    expect(el.shadowRoot.querySelectorAll('lightning-input')).toHaveLength(4);
  });
});
