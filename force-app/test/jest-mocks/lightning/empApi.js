import { LightningElement, api } from 'lwc';

// Jest stub for the lightning/empApi module. The real module exports the
// lightning-emp-api base component as default plus streaming helpers;
// sfdx-lwc-jest ships only the helpers, so this repo provides the rest.
export default class EmpApi extends LightningElement {
  @api channel;
  @api debug;
  @api enabled;
}

export const subscribe = jest.fn(() => Promise.resolve({}));
export const unsubscribe = jest.fn(() => Promise.resolve({}));
export const onError = jest.fn();
export const setDebugFlag = jest.fn(() => Promise.resolve());
export const isEmpEnabled = jest.fn(() => Promise.resolve(true));
