import { createElement } from 'lwc';
import { graphql, refreshGraphQL } from 'lightning/graphql';
import GraphqlOppExplorer from 'c/graphqlOppExplorer';

jest.mock(
  'lightning/graphql',
  () => {
    const { createTestWireAdapter } = require('@salesforce/wire-service-jest-util');
    return {
      gql: (s) => (Array.isArray(s) ? s.join('') : s),
      graphql: createTestWireAdapter(),
      refreshGraphQL: jest.fn(() => Promise.resolve()),
    };
  },
  { virtual: true }
);

const GRAPHQL_DATA = {
  uiapi: {
    query: {
      Opportunity: {
        edges: [
          {
            node: {
              Id: '0061',
              Name: { value: 'Acme Deal' },
              Amount: { value: 50000 },
              StageName: { value: 'Proposal' },
              Account: { Name: { value: 'Acme' } },
              OpportunityLineItems: {
                edges: [
                  {
                    node: {
                      Id: '00k1',
                      Quantity: { value: 2 },
                      TotalPrice: { value: 50000 },
                      Product2: { Name: { value: 'Widget' } },
                    },
                  },
                ],
              },
            },
          },
        ],
      },
    },
  },
};

describe('c-graphql-opp-explorer', () => {
  afterEach(() => {
    while (document.body.firstChild) document.body.removeChild(document.body.firstChild);
    jest.clearAllMocks();
  });

  async function mount() {
    const el = createElement('c-graphql-opp-explorer', { is: GraphqlOppExplorer });
    document.body.appendChild(el);
    await Promise.resolve();
    return el;
  }

  it('maps GraphQL edges to tree-grid rows', async () => {
    const el = await mount();
    graphql.emit({ data: GRAPHQL_DATA, errors: undefined });
    await Promise.resolve();
    await Promise.resolve();
    const grid = el.shadowRoot.querySelector('lightning-tree-grid');
    expect(grid).not.toBeNull();
    expect(grid.data).toHaveLength(1);
    expect(grid.data[0].name).toBe('Acme Deal');
    expect(grid.data[0]._children).toHaveLength(1);
    expect(grid.data[0]._children[0].name).toContain('Widget');
    expect(el.shadowRoot.textContent).toContain('1 line items across 1 opportunities');
  });

  it('filters rows by search key', async () => {
    const el = await mount();
    graphql.emit({ data: GRAPHQL_DATA, errors: undefined });
    await Promise.resolve();
    await Promise.resolve();
    const input = el.shadowRoot.querySelector('lightning-input');
    input.value = 'zzz-no-match';
    input.dispatchEvent(new CustomEvent('change'));
    await Promise.resolve();
    expect(el.shadowRoot.querySelector('lightning-tree-grid')).toBeNull();
    expect(el.shadowRoot.querySelector('.empty-state').textContent).toContain('No opportunities match');
  });

  it('surfaces query errors as an alert', async () => {
    const el = await mount();
    graphql.emit({ data: undefined, errors: [{ message: 'FIELD_NOT_FOUND' }] });
    await Promise.resolve();
    await Promise.resolve();
    expect(el.shadowRoot.querySelector('[role="alert"]').textContent).toContain('FIELD_NOT_FOUND');
  });

  it('refreshes the query when the refresh button is clicked', async () => {
    const el = await mount();
    graphql.emit({ data: GRAPHQL_DATA, errors: undefined });
    await Promise.resolve();
    await Promise.resolve();
    el.shadowRoot.querySelector('lightning-button-icon').click();
    await Promise.resolve();
    expect(refreshGraphQL).toHaveBeenCalled();
  });
});
