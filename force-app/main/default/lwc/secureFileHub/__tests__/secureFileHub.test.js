import { createElement } from 'lwc';
import { refreshApex } from '@salesforce/apex';
import listFiles from '@salesforce/apex/FileHubService.listFiles';

jest.mock(
  '@salesforce/apex/FileHubService.listFiles',
  () => {
    const { createApexTestWireAdapter } = require('@salesforce/wire-service-jest-util');
    return { default: createApexTestWireAdapter(jest.fn()) };
  },
  { virtual: true }
);
import downloadFile from '@salesforce/apex/FileHubService.downloadFile';
import SecureFileHub from 'c/secureFileHub';

jest.mock('@salesforce/apex', () => ({ refreshApex: jest.fn(() => Promise.resolve()) }), { virtual: true });
jest.mock('@salesforce/apex/FileHubService.downloadFile', () => ({ default: jest.fn() }), { virtual: true });

const EVIL_TITLE = '<img src=x onerror=1>';
const FILES = [{ Id: '0691', Title: EVIL_TITLE }];

describe('secureFileHub', () => {
  afterEach(() => {
    while (document.body.firstChild) document.body.removeChild(document.body.firstChild);
    jest.clearAllMocks();
    jest.restoreAllMocks();
  });

  async function mount() {
    const el = createElement('c-secure-file-hub', { is: SecureFileHub });
    el.recordId = '001000000000000AAA';
    document.body.appendChild(el);
    await Promise.resolve();
    return el;
  }

  function rowAction(el, name) {
    el.shadowRoot
      .querySelector('lightning-datatable')
      .dispatchEvent(new CustomEvent('rowaction', { detail: { action: { name }, row: FILES[0] } }));
  }

  test('preview renders malicious titles as inert text, never markup', async () => {
    const el = await mount();
    listFiles.emit(FILES);
    await Promise.resolve();
    await Promise.resolve();
    rowAction(el, 'preview');
    const host = el.shadowRoot.querySelector('.safe-preview');
    expect(host.textContent).toBe('img src=x onerror=1');
    expect(host.querySelector('img')).toBeNull();
    expect(host.querySelector('*')).not.toBeNull();
  });

  test('download sanitizes the filename and uses a Blob object URL', async () => {
    downloadFile.mockResolvedValue('aGk=');
    const createObjectURL = jest.fn(() => 'blob:mock');
    Object.defineProperty(URL, 'createObjectURL', { value: createObjectURL, configurable: true });
    let clickedAnchor;
    jest.spyOn(HTMLAnchorElement.prototype, 'click').mockImplementation(function () {
      clickedAnchor = this;
    });
    const el = await mount();
    listFiles.emit(FILES);
    await Promise.resolve();
    await Promise.resolve();
    rowAction(el, 'download');
    await Promise.resolve();
    await Promise.resolve();
    expect(downloadFile).toHaveBeenCalledWith({ docId: '0691' });
    expect(createObjectURL).toHaveBeenCalled();
    expect(createObjectURL.mock.calls[0][0].type).toBe('application/octet-stream');
    expect(clickedAnchor.download).toBe('img src=x onerror=1');
  });

  test('uploadfinished refreshes the file list', async () => {
    const el = await mount();
    listFiles.emit(FILES);
    await Promise.resolve();
    await Promise.resolve();
    el.shadowRoot.querySelector('lightning-file-upload').dispatchEvent(new CustomEvent('uploadfinished'));
    await Promise.resolve();
    await Promise.resolve();
    expect(refreshApex).toHaveBeenCalled();
  });
});
