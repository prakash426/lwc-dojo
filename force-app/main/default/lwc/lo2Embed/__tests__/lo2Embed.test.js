import { createElement } from 'lwc';
import Lo2Embed from 'c/lo2Embed';

describe('c-lo2-embed', () => {
  afterEach(() => {
    while (document.body.firstChild) document.body.removeChild(document.body.firstChild);
  });

  // Light-DOM host component: assert against the element itself.
  it('renders the themed host slot with the consent console', async () => {
    const el = createElement('c-lo2-embed', { is: Lo2Embed });
    el.contactId = '0031';
    el.theme = 'dark';
    document.body.appendChild(el);
    await Promise.resolve();
    expect(el.querySelector('.lo2-host').className).toContain('lo2-dark');
    expect(el.textContent).toContain('Contact: 0031');
    expect(el.textContent).toContain('Theme: dark');
    expect(el.querySelector('c-identity-consent-console')).not.toBeNull();
  });

  it('defaults to the default theme', async () => {
    const el = createElement('c-lo2-embed', { is: Lo2Embed });
    document.body.appendChild(el);
    await Promise.resolve();
    expect(el.querySelector('.lo2-host').className).toContain('lo2-default');
  });
});
