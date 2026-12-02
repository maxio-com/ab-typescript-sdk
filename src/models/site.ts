/**
 * AdvancedBilling
 *
 * This file was automatically generated for Maxio by APIMATIC v3.0 ( https://www.apimatic.io ).
 */

import {
  array,
  boolean,
  expandoObject,
  lazy,
  number,
  optional,
  Schema,
  string,
} from '../schema.js';
import {
  AllocationSettings,
  allocationSettingsSchema,
} from './allocationSettings.js';
import { NetTerms, netTermsSchema } from './netTerms.js';
import {
  OrganizationAddress,
  organizationAddressSchema,
} from './organizationAddress.js';
import {
  TaxConfiguration,
  taxConfigurationSchema,
} from './taxConfiguration.js';

export interface Site {
  id?: number;
  name?: string;
  subdomain?: string;
  currency?: string;
  sellerId?: number;
  nonPrimaryCurrencies?: string[];
  relationshipInvoicingEnabled?: boolean;
  scheduleSubscriptionCancellationEnabled?: boolean;
  customerHierarchyEnabled?: boolean;
  whopaysEnabled?: boolean;
  whopaysDefaultPayer?: string;
  allocationSettings?: AllocationSettings;
  defaultPaymentCollectionMethod?: string;
  organizationAddress?: OrganizationAddress;
  taxConfiguration?: TaxConfiguration;
  netTerms?: NetTerms;
  /** Whether the site has the multi-frequency billing feature enabled. Only present when relationship invoicing is active. */
  multiFrequencyEnabled?: boolean;
  /** Whether the auto-renewals feature is enabled for this site. */
  autoRenewalsEnabled?: boolean;
  /** Indicates whether the site has list vs sales pricing enabled. */
  listPricingEnabled?: boolean;
  /** Indicates whether the site allows subscriptions without a plan. */
  planlessSubscriptionsEnabled?: boolean;
  /** Whether the Billing Portal is enabled for this site. */
  portalEnabled?: boolean;
  test?: boolean;
  /** Whether Entitlements is enabled for this site. */
  entitlementsEnabled?: boolean;
  /** Whether Wallets is enabled for this site. */
  walletsEnabled?: boolean;
  /** Payment types accepted by this site, such as `credit_card` or `bank_account`. The array is empty if no supported payment type is available. */
  acceptedPaymentTypes?: string[];
  [key: string]: unknown;
}

export const siteSchema: Schema<Site> = lazy(() =>
  expandoObject({
    id: ['id', optional(number())],
    name: ['name', optional(string())],
    subdomain: ['subdomain', optional(string())],
    currency: ['currency', optional(string())],
    sellerId: ['seller_id', optional(number())],
    nonPrimaryCurrencies: ['non_primary_currencies', optional(array(string()))],
    relationshipInvoicingEnabled: [
      'relationship_invoicing_enabled',
      optional(boolean()),
    ],
    scheduleSubscriptionCancellationEnabled: [
      'schedule_subscription_cancellation_enabled',
      optional(boolean()),
    ],
    customerHierarchyEnabled: [
      'customer_hierarchy_enabled',
      optional(boolean()),
    ],
    whopaysEnabled: ['whopays_enabled', optional(boolean())],
    whopaysDefaultPayer: ['whopays_default_payer', optional(string())],
    allocationSettings: [
      'allocation_settings',
      optional(allocationSettingsSchema),
    ],
    defaultPaymentCollectionMethod: [
      'default_payment_collection_method',
      optional(string()),
    ],
    organizationAddress: [
      'organization_address',
      optional(organizationAddressSchema),
    ],
    taxConfiguration: ['tax_configuration', optional(taxConfigurationSchema)],
    netTerms: ['net_terms', optional(netTermsSchema)],
    multiFrequencyEnabled: ['multi_frequency_enabled', optional(boolean())],
    autoRenewalsEnabled: ['auto_renewals_enabled', optional(boolean())],
    listPricingEnabled: ['list_pricing_enabled', optional(boolean())],
    planlessSubscriptionsEnabled: [
      'planless_subscriptions_enabled',
      optional(boolean()),
    ],
    portalEnabled: ['portal_enabled', optional(boolean())],
    test: ['test', optional(boolean())],
    entitlementsEnabled: ['entitlements_enabled', optional(boolean())],
    walletsEnabled: ['wallets_enabled', optional(boolean())],
    acceptedPaymentTypes: ['accepted_payment_types', optional(array(string()))],
  })
);
