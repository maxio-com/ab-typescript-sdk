
# Event Based Billing Segment Error Details

## Structure

`EventBasedBillingSegmentErrorDetails`

## Fields

| Name | Type | Tags | Description |
|  --- | --- | --- | --- |
| `segments` | `Record<string, unknown> \| undefined` | Optional | The key of the object would be a number (an index in the request array) where the error occurred. In the value object, the key represents the field and the value is an array with error messages. In most cases, this object would contain just one key. |
| `pricePoint` | `string[] \| undefined` | Optional | - |

## Example

```ts
import {
  EventBasedBillingSegmentErrorDetails,
} from '@maxio-com/advanced-billing-sdk';

const eventBasedBillingSegmentErrorDetails: EventBasedBillingSegmentErrorDetails = {
  segments: {
    'key0': { 'key1': 'val1', 'key2': 'val2' }
  },
  pricePoint: [
    'price_point4',
    'price_point5'
  ],
};
```

