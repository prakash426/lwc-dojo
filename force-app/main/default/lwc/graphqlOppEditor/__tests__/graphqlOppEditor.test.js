import { createElement } from 'lwc';
import { graphql, executeMutation, refreshGraphQL } from 'lightning/graphql';
import GraphqlOppEditor from 'c/graphqlOppEditor';

jest.mock(
  'lightning/graphql',
  () => {
    const { createTestWireAdapter } = require('@salesforce/wire-service-jest-util');
    return {
      gql: (s) => (Array.isArray(s) ? s.join('') : s),
      graphql: createTestWireAdapter(),
      executeMutation: jest.fn(),
      refreshGraphQL: jest.fn(() => Promise.resolve()),
    };
  },
  { virtual: true }
);

const QUERY_DATA = {
  uiapi: {
    query: {
      Opportunity: {
        edges: [
          {
            node: {
              Id: '0061',
              Name: { value: 'Acme' },
              Amount: { value: 9000 },
              StageName: { value: 'Proposal' },
              CloseDate: { value: '2026-12-01' },
            },
          },
        ],
      },
    },
  },
};

describe('c-graphql-opp-editor', () => {
  afterEach(() => {
    while (document.body.firstChild) document.body.removeChild(document.body.firstChild);
    jest.clearAllMocks();
  });

  async function mount() {
    const el = createElement('c-graphql-opp-editor', { is: GraphqlOppEditor });
    document.body.appendChild(el);
    await Promise.resolve();
    return el;
  }

  function clickByLabel(el, label) {
    [...el.shadowRoot.querySelectorAll('lightning-button')].find((b) => b.label === label).click();
  }

  it('maps query edges to editable rows', async () => {
    const el = await mount();
    graphql.emit({ data: QUERY_DATA, errors: undefined });
    await Promise.resolve();
    await Promise.resolve();
    const table = el.shadowRoot.querySelector('lightning-datatable');
    expect(table).not.toBeNull();
    expect(table.data).toHaveLength(1);
    expect(table.data[0].Name).toBe('Acme');
  });

  it('surfaces non-empty errors array as alert', async () => {
    const el = await mount();
    graphql.emit({ data: undefined, errors: [{ message: 'FIELD_CUSTOM_VALIDATION_EXCEPTION' }] });
    await Promise.resolve();
    await Promise.resolve();
    expect(el.shadowRoot.querySelector('[role="alert"]').textContent).toContain('FIELD_CUSTOM_VALIDATION_EXCEPTION');
  });

  it('saves inline edits through executeMutation and refreshes', async () => {
    executeMutation.mockResolvedValue({ data: {}, errors: [] });
    const el = await mount();
    graphql.emit({ data: QUERY_DATA, errors: undefined });
    await Promise.resolve();
    await Promise.resolve();
    el.shadowRoot
      .querySelector('lightning-datatable')
      .dispatchEvent(
        new CustomEvent('save', { detail: { draftValues: [{ Id: '0061', Name: 'Acme II', Amount: 9500 }] } })
      );
    await Promise.resolve();
    await Promise.resolve();
    await Promise.resolve();
    expect(executeMutation).toHaveBeenCalledWith(expect.anything(), { id: '0061', name: 'Acme II', amount: 9500 });
    expect(refreshGraphQL).toHaveBeenCalled();
    expect(el.shadowRoot.querySelector('[role="alert"]')).toBeNull();
  });

  it('shows an alert when the mutation reports errors', async () => {
    executeMutation.mockResolvedValue({ data: null, errors: [{ message: 'nope' }] });
    const el = await mount();
    graphql.emit({ data: QUERY_DATA, errors: undefined });
    await Promise.resolve();
    await Promise.resolve();
    el.shadowRoot
      .querySelector('lightning-datatable')
      .dispatchEvent(new CustomEvent('save', { detail: { draftValues: [{ Id: '0061', Name: 'Acme II' }] } }));
    await Promise.resolve();
    await Promise.resolve();
    await Promise.resolve();
    expect(el.shadowRoot.querySelector('[role="alert"]').textContent).toContain('nope');
    expect(refreshGraphQL).not.toHaveBeenCalled();
  });

  it('creates an opportunity from the New form', async () => {
    executeMutation.mockResolvedValue({ data: {}, errors: [] });
    const el = await mount();
    graphql.emit({ data: QUERY_DATA, errors: undefined });
    await Promise.resolve();
    await Promise.resolve();
    clickByLabel(el, 'New');
    await Promise.resolve();
    const inputs = el.shadowRoot.querySelectorAll('lightning-input');
    inputs[0].value = 'Fresh Deal';
    inputs[0].dispatchEvent(new CustomEvent('change'));
    inputs[1].value = '5000';
    inputs[1].dispatchEvent(new CustomEvent('change'));
    clickByLabel(el, 'Create');
    await Promise.resolve();
    await Promise.resolve();
    await Promise.resolve();
    expect(executeMutation).toHaveBeenCalledWith(expect.anything(), { name: 'Fresh Deal', amount: '5000' });
    expect(refreshGraphQL).toHaveBeenCalled();
  });
});
