/**
 * AdvancedBilling
 *
 * This file was automatically generated for Maxio by APIMATIC v3.0 ( https://www.apimatic.io ).
 */

import {
  array,
  dict,
  expandoObject,
  optional,
  Schema,
  string,
  unknown,
} from '../schema.js';

export interface EventBasedBillingSegmentErrorDetails {
  /** The key of the object would be a number (an index in the request array) where the error occurred. In the value object, the key represents the field and the value is an array with error messages. In most cases, this object would contain just one key. */
  segments?: Record<string, unknown>;
  pricePoint?: string[];
  [key: string]: unknown;
}

export const eventBasedBillingSegmentErrorDetailsSchema: Schema<EventBasedBillingSegmentErrorDetails> = expandoObject(
  {
    segments: ['segments', optional(dict(unknown()))],
    pricePoint: ['price_point', optional(array(string()))],
  }
);
