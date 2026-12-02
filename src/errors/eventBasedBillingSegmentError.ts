/**
 * AdvancedBilling
 *
 * This file was automatically generated for Maxio by APIMATIC v3.0 ( https://www.apimatic.io ).
 */

import { ApiError } from '../core.js';
import { EventBasedBillingSegmentErrorDetails } from '../models/eventBasedBillingSegmentErrorDetails.js';

/**
 * Creates an instance of EventBasedBillingSegment
 */
interface EventBasedBillingSegment {
  errors: EventBasedBillingSegmentErrorDetails;
  [key: string]: unknown;
}

export class EventBasedBillingSegmentError extends ApiError<
  EventBasedBillingSegment
> {}
