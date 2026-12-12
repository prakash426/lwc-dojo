// UTAM journey: guided quote -> approval inbox -> approve with comment.
// Run: npm run test:ui (needs the opt-in WebdriverIO lane, see docs/testing.md).
// Locators come from the *.utam.json page objects in this folder; every
// selector keys off a data-action / data-testid hook in the components, never
// bare CSS structure or XPath.
const wizard = require('./quoteWizard.utam.json');
const inbox = require('./approvalInbox.utam.json');

function css(page, name) {
  const el = page.elements.find((e) => e.name === name);
  if (!el) throw new Error(`page object has no element "${name}"`);
  return el.selector.css;
}

// WebdriverIO pierces open shadow roots with the >>> combinator.
function shadow(...parts) {
  return parts.join(' >>> ');
}

const ORG_URL = process.env.TARGET_ORG_URL;
const WIZARD_PATH = process.env.QUOTE_WIZARD_PATH || '/lightning/n/CPQ_Lite';
const INBOX_PATH = process.env.APPROVAL_INBOX_PATH || '/lightning/n/Approval_Inbox';

describe('Quote-to-Cash journey', () => {
  beforeAll(() => {
    if (!ORG_URL) {
      pending(
        'skipped: set TARGET_ORG_URL (and optionally QUOTE_WIZARD_PATH / APPROVAL_INBOX_PATH) to run the UI lane. See docs/testing.md.'
      );
    }
  });

  it('completes guided quote to approval', async () => {
    // 1. Walk the wizard: bundle -> configure -> price.
    await browser.url(`${ORG_URL}${WIZARD_PATH}`);
    const wizardRoot = wizard.root.selector.css;
    const next = await $(shadow(wizardRoot, css(wizard, 'nextButton')));
    await next.waitForClickable({ timeout: 15000 });
    await next.click(); // bundle -> configure
    await next.click(); // configure -> price (runs PricingEngine)

    // 2. Pricing produced a visible total.
    const total = await $(shadow(wizardRoot, css(wizard, 'totalLabel')));
    await total.waitForDisplayed({ timeout: 15000 });
    expect(await total.getText()).toMatch(/Total:\s*\$/);

    // 3. Advance to approve and send for approval.
    await next.click(); // price -> approve
    const approve = await $(shadow(wizardRoot, css(wizard, 'approveButton')));
    await approve.waitForClickable({ timeout: 15000 });
    await approve.click();

    // 4. The request lands in the approval inbox; approve it with a comment.
    await browser.url(`${ORG_URL}${INBOX_PATH}`);
    const inboxRoot = inbox.root.selector.css;
    const table = await $(shadow(inboxRoot, css(inbox, 'inboxTable')));
    await table.waitForDisplayed({ timeout: 15000 });

    // Open the first row's action menu and choose Approve.
    const rowMenu = await $(shadow(inboxRoot, 'lightning-datatable')).$('button');
    await rowMenu.waitForClickable({ timeout: 15000 });
    await rowMenu.click();
    const approveItem = await $('lightning-menu-item*=Approve');
    await approveItem.waitForClickable({ timeout: 15000 });
    await approveItem.click();

    const comment = await $(shadow(inboxRoot, css(inbox, 'commentBox')));
    await comment.waitForDisplayed({ timeout: 15000 });
    await comment.setValue('UTAM journey: looks good, approved.');
    const confirm = await $(shadow(inboxRoot, css(inbox, 'confirmButton')));
    await confirm.click();

    // 5. Inbox drains back to the empty state.
    const empty = await $(shadow(inboxRoot, css(inbox, 'emptyState')));
    await empty.waitForDisplayed({ timeout: 30000 });
    expect(await empty.getText()).toContain('Inbox zero');
  });
});
