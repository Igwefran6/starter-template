import { z } from "zod";

export const tenantConfigSchema = z.object({
  tenantId: z.uuid(),
  name: z.string().min(2),
  theme: z.string(),
  preferences: z.object({
    currency: z.string().length(3),
    timezone: z.string(),
    fiscalYearStart: z.string().regex(/^\d{2}-\d{2}$/, "Must be MM-DD format"),
  }),
});

export type TenantConfig = z.infer<typeof tenantConfigSchema>;

export const userProfileSchema = z.object({
  id: z.string(),
  email: z.email(),
  role: z.enum(["admin", "editor", "viewer"]),
});
