// typedDataGrid.ts: TypeScript authoring source (Developer Preview) for project 24.
// Compile to typedDataGrid.js with `tsc` and deploy the JS only; the platform
// stores JavaScript. See docs/projects/24-typescript-data-grid/README.md.
//
// Setup (once):
//   npm i -D typescript @salesforce/lightning-types
//   # VS Code: set "salesforcedx-vscode-lwc.typescript": true (key name varies
//   # by Extension Pack version; verify in your installed version).
// Compile:
//   npx tsc docs/projects/24-typescript-data-grid/typedDataGrid.ts \
//     --target es2022 --moduleResolution bundler --outDir ./ts-out
//   # then copy the emitted JS body into force-app/.../typedDataGrid/typedDataGrid.js
import { LightningElement, api } from 'lwc';

interface GridRow {
  Id: string;
  [key: string]: unknown;
}

interface GridColumn {
  label: string;
  fieldName: string;
  type?: string;
}

export default class TypedDataGrid extends LightningElement {
  @api objectApiName: string = 'Account';
  @api columns: GridColumn[] = [];
  rows: GridRow[] = [];
  searchKey: string = '';

  handleSearch(event: Event): void {
    // @salesforce/lightning-types style cast: event.target is only typed as
    // EventTarget, so narrow to the input before reading value.
    const target = event.target as HTMLInputElement | null;
    this.searchKey = target?.value ?? '';
    this.dispatchEvent(new CustomEvent('search', { detail: { key: this.searchKey } }));
  }

  get filteredRows(): GridRow[] {
    const k = (this.searchKey ?? '').toLowerCase();
    if (!k) return this.rows;
    return this.rows.filter((r) =>
      Object.values(r).some((v) =>
        String(v ?? '')
          .toLowerCase()
          .includes(k)
      )
    );
  }
}
