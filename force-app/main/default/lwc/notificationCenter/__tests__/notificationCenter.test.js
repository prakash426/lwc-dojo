import { createElement } from 'lwc';
import { subscribe } from 'lightning/empApi';
import NotificationCenter from 'c/notificationCenter';

jest.mock(
  'lightning/empApi',
  () => ({ subscribe: jest.fn(() => Promise.resolve({})), unsubscribe: jest.fn(), onError: jest.fn() }),
  { virtual: true }
);

describe('c-notification-center', () => {
  afterEach(() => {
    while (document.body.firstChild) document.body.removeChild(document.body.firstChild);
    jest.clearAllMocks();
  });

  async function mount() {
    const el = createElement('c-notification-center', { is: NotificationCenter });
    document.body.appendChild(el);
    await Promise.resolve();
    return el;
  }

  function platformCallback() {
    return subscribe.mock.calls[0][2];
  }

  function send(message) {
    platformCallback()({ data: { payload: message } });
  }

  it('subscribes to the notification channel on connect', async () => {
    await mount();
    expect(subscribe).toHaveBeenCalledWith('/event/Notification_Event__e', -1, expect.any(Function));
  });

  it('increments badge on platform event', async () => {
    const el = await mount();
    send({ Title__c: 'Approval needed', Body__c: 'AR-1 awaits you', Type__c: 'approval', TargetId__c: 'a0001' });
    send({ Title__c: 'FYI', Body__c: 'Sync done', Type__c: 'info' });
    await Promise.resolve();
    expect(el.shadowRoot.querySelector('[role="status"]').textContent).toBe('2');
    expect(el.shadowRoot.querySelectorAll('.note-row')).toHaveLength(2);
  });

  it('opening detail marks the item read', async () => {
    const el = await mount();
    send({ Title__c: 'T', Body__c: 'B', Type__c: 'info' });
    await Promise.resolve();
    el.shadowRoot.querySelector('.note-row button').click();
    await Promise.resolve();
    const dialog = el.shadowRoot.querySelector('[role="dialog"]');
    expect(dialog).not.toBeNull();
    expect(dialog.textContent).toContain('T');
    expect(el.shadowRoot.querySelector('[role="status"]')).toBeNull();
    [...el.shadowRoot.querySelectorAll('lightning-button')].find((b) => b.label === 'Close').click();
    await Promise.resolve();
    expect(el.shadowRoot.querySelector('[role="dialog"]')).toBeNull();
  });

  it('markAllRead clears the badge', async () => {
    const el = await mount();
    send({ Title__c: 'T', Body__c: 'B', Type__c: 'info' });
    send({ Title__c: 'T2', Body__c: 'B2', Type__c: 'approval', TargetId__c: 'a0001' });
    await Promise.resolve();
    expect(el.shadowRoot.querySelector('[role="status"]').textContent).toBe('2');
    [...el.shadowRoot.querySelectorAll('lightning-button')].find((b) => b.label === 'Mark all read').click();
    await Promise.resolve();
    expect(el.shadowRoot.querySelector('[role="status"]')).toBeNull();
  });
});
