import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { TenantConfig } from "@/types/tenant";
import type { ThemeId } from "@/lib/themes";

interface AppStore {
  // Tenant
  tenantId: string | null;
  tenantConfig: TenantConfig | null;

  // Theme
  theme: ThemeId;

  // Actions
  setTenantId: (id: string) => void;
  setTenantConfig: (config: TenantConfig) => void;
  setTheme: (theme: ThemeId) => void;
}

export const useAppStore = create<AppStore>()(
  persist(
    (set) => ({
      tenantId: null,
      tenantConfig: null,
      theme: "navy-trust",

      setTenantId: (id) => set({ tenantId: id }),
      setTenantConfig: (config) => set({ tenantConfig: config }),
      setTheme: (theme) => set({ theme }),
    }),
    {
      name: "starter-template-storage",
    },
  ),
);
