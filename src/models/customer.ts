/**
 * AdvancedBilling
 *
 * This file was automatically generated for Maxio by APIMATIC v3.0 ( https://www.apimatic.io ).
 */

import {
  boolean,
  expandoObject,
  nullable,
  number,
  optional,
  Schema,
  string,
} from '../schema.js';
import {
  EntityIdentifierKind,
  entityIdentifierKindSchema,
} from './entityIdentifierKind.js';

export interface Customer {
  /** The first name of the customer */
  firstName?: string;
  /** The last name of the customer */
  lastName?: string;
  /** The email address of the customer */
  email?: string;
  /** “A comma-separated list of emails that should be cc’d on all customer communications (e.g., “joe@example.com, sue@example.com”)” */
  ccEmails?: string | null;
  /** The organization of the customer. If no value, `null` or empty string is provided, `organization` will be populated with the customer's first and last name, separated with a space. */
  organization?: string | null;
  /** The unique identifier used within your own application for this customer */
  reference?: string | null;
  /** The customer ID in Chargify */
  id?: number;
  /** The timestamp in which the customer object was created in Chargify */
  createdAt?: string;
  /** The timestamp in which the customer object was last edited */
  updatedAt?: string;
  /** The customer’s shipping street address (e.g., “123 Main St.”) */
  address?: string | null;
  /** Second line of the customer’s shipping address e.g., “Apt. 100” */
  address2?: string | null;
  /** The customer’s shipping address city (e.g., “Boston”) */
  city?: string | null;
  /** The customer’s shipping address state (e.g., “MA”) */
  state?: string | null;
  /** The customer's full name of state */
  stateName?: string | null;
  /** The customer’s shipping address zip code (e.g., “12345”) */
  zip?: string | null;
  /** The customer shipping address country */
  country?: string | null;
  /** The customer's full name of country */
  countryName?: string | null;
  /** The phone number of the customer */
  phone?: string | null;
  /** Is the customer verified to use ACH as a payment method. */
  verified?: boolean | null;
  /** The timestamp of when the Billing Portal entry was created at for the customer */
  portalCustomerCreatedAt?: string | null;
  /** The timestamp of when the Billing Portal invite was last sent at */
  portalInviteLastSentAt?: string | null;
  /** The timestamp of when the Billing Portal invite was last accepted */
  portalInviteLastAcceptedAt?: string | null;
  /** The tax exempt status for the customer. Acceptable values are true or 1 for true and false or 0 for false. */
  taxExempt?: boolean;
  /** Whether surcharging is enabled for the customer. Only included on sites where surcharging control is enabled. */
  surcharging?: boolean;
  /** The VAT business identification number for the customer. This number is used to determine VAT tax opt out rules. It is not validated when added or updated on a customer record. Instead, it is validated via VIES before calculating taxes. Only valid business identification numbers will allow for VAT opt out. When the customer holds an entity identifier, this field returns that identifier's value, whatever its kind. */
  vatNumber?: string | null;
  /** The two-letter ISO 3166-1 country code that qualifies the customer's VAT number. Set to `null` when an identifier is stored through `entity_identifier_kind` for a kind that is not tied to a VAT country, meaning `company_reg`, `gln`, `duns`, or `lei`. */
  vatCountry?: string | null;
  /** The kind of tax or business identifier held by the customer. Returned as `null` when the customer has no entity identifier, including a legacy customer whose `vat_number` predates entity identifiers. */
  entityIdentifierKind?: EntityIdentifierKind | null;
  /** The value of the customer's tax or business identifier. Returned as `null` when the customer has no entity identifier. */
  entityIdentifierValue?: string | null;
  /** The parent ID in Chargify if applicable. Parent is another Customer object. */
  parentId?: number | null;
  /** The locale for the customer to identify language-region */
  locale?: string | null;
  defaultSubscriptionGroupUid?: string | null;
  /** The Salesforce ID for the customer */
  salesforceId?: string | null;
  /** The Tax Exemption Reason Code for the customer */
  taxExemptReason?: string | null;
  /** The default auto-renewal profile ID for the customer */
  defaultAutoRenewalProfileId?: number | null;
  /** The Maxio-generated unique identifier for the customer. */
  maxioid?: string | null;
  /** The ID of the Branding Theme assigned to this customer as the customer's default Branding Theme. This customer-level Branding Theme is used when a subscription does not have its own subscription-level Branding Theme.  Available only when Branding Themes are enabled for the site. */
  brandingThemeId?: number | null;
  /** The kind of electronic address held by the customer, such as `ovt_fi` or `addressing_line_fr`. Returned as `null` when the customer has no electronic address. */
  electronicAddressKind?: string | null;
  /** The customer's electronic address identifier value. Returned as `null` when the customer has no electronic address. */
  electronicAddressValue?: string | null;
  /** The customer's autopay enrollment mode: `disabled`, `manual_enroll`, or `auto_enroll`. Returned as `null` when no mode is set. This field is omitted on sites without invoice-centric billing. */
  autopayEnrollment?: string | null;
  [key: string]: unknown;
}

export const customerSchema: Schema<Customer> = expandoObject({
  firstName: ['first_name', optional(string())],
  lastName: ['last_name', optional(string())],
  email: ['email', optional(string())],
  ccEmails: ['cc_emails', optional(nullable(string()))],
  organization: ['organization', optional(nullable(string()))],
  reference: ['reference', optional(nullable(string()))],
  id: ['id', optional(number())],
  createdAt: ['created_at', optional(string())],
  updatedAt: ['updated_at', optional(string())],
  address: ['address', optional(nullable(string()))],
  address2: ['address_2', optional(nullable(string()))],
  city: ['city', optional(nullable(string()))],
  state: ['state', optional(nullable(string()))],
  stateName: ['state_name', optional(nullable(string()))],
  zip: ['zip', optional(nullable(string()))],
  country: ['country', optional(nullable(string()))],
  countryName: ['country_name', optional(nullable(string()))],
  phone: ['phone', optional(nullable(string()))],
  verified: ['verified', optional(nullable(boolean()))],
  portalCustomerCreatedAt: [
    'portal_customer_created_at',
    optional(nullable(string())),
  ],
  portalInviteLastSentAt: [
    'portal_invite_last_sent_at',
    optional(nullable(string())),
  ],
  portalInviteLastAcceptedAt: [
    'portal_invite_last_accepted_at',
    optional(nullable(string())),
  ],
  taxExempt: ['tax_exempt', optional(boolean())],
  surcharging: ['surcharging', optional(boolean())],
  vatNumber: ['vat_number', optional(nullable(string()))],
  vatCountry: ['vat_country', optional(nullable(string()))],
  entityIdentifierKind: [
    'entity_identifier_kind',
    optional(nullable(entityIdentifierKindSchema)),
  ],
  entityIdentifierValue: [
    'entity_identifier_value',
    optional(nullable(string())),
  ],
  parentId: ['parent_id', optional(nullable(number()))],
  locale: ['locale', optional(nullable(string()))],
  defaultSubscriptionGroupUid: [
    'default_subscription_group_uid',
    optional(nullable(string())),
  ],
  salesforceId: ['salesforce_id', optional(nullable(string()))],
  taxExemptReason: ['tax_exempt_reason', optional(nullable(string()))],
  defaultAutoRenewalProfileId: [
    'default_auto_renewal_profile_id',
    optional(nullable(number())),
  ],
  maxioid: ['maxioid', optional(nullable(string()))],
  brandingThemeId: ['branding_theme_id', optional(nullable(number()))],
  electronicAddressKind: [
    'electronic_address_kind',
    optional(nullable(string())),
  ],
  electronicAddressValue: [
    'electronic_address_value',
    optional(nullable(string())),
  ],
  autopayEnrollment: ['autopay_enrollment', optional(nullable(string()))],
});
