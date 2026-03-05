import type { BlockConfig } from "./block";

export interface TenantConfig {
  tenantId: string;
  name: string;
  theme: string;
  blocks: BlockConfig[];
  integrations: string[];
  preferences: TenantPreferences;
}

export interface TenantPreferences {
  currency: string;
  timezone: string;
  fiscalYearStart: string;
}
