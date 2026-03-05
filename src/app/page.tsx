import { ThemeSwitcher } from "@/components/theme-switcher";
import { ThemedButton } from "@/components/themed-button";

export default function Home() {
  return (
    <main className="min-h-screen bg-background p-10 space-y-10">
      {/* Header Section */}
      <div className="space-y-4">
        <h1 className="text-h1 font-bold text-primary">Starter Template</h1>
        <p className="text-body text-secondary max-w-2xl">
          This demo showcases the active theme system. The colors below respond
          immediately to the theme selection.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-start">
        {/* Theme Controller */}
        <section>
          <ThemeSwitcher />
        </section>

        {/* Live Preview */}
        <section className="space-y-6">
          <div className="bg-surface border p-6 rounded-card shadow-sm">
            <h2 className="text-h2 font-semibold text-foreground mb-4">
              Financial Overview
            </h2>

            <div className="grid grid-cols-2 gap-4 mb-6">
              <div className="p-4 rounded-lg bg-neutral-50 border border-border">
                <div className="text-small text-secondary mb-1">
                  Total Revenue
                </div>
                <div className="text-h1 data-value text-primary">
                  $4,250,000
                </div>
                <div className="text-small text-success mt-1">
                  +12.5% vs last month
                </div>
              </div>
              <div className="p-4 rounded-lg bg-neutral-50 border border-border">
                <div className="text-small text-secondary mb-1">
                  Operating Expenses
                </div>
                <div className="text-h1 data-value text-foreground">
                  $1,125,000
                </div>
                <div className="text-small text-warning mt-1">
                  +2.1% vs last month
                </div>
              </div>
            </div>
          </div>
        </section>
        {/* Button Display */}
        <section className="space-y-4 space-x-4">
          <ThemedButton size="default" variant="default">
            Default
          </ThemedButton>
          <ThemedButton size="default" variant="accent">
            Accent
          </ThemedButton>
          <ThemedButton size="default" variant="danger">
            Danger
          </ThemedButton>
          <ThemedButton size="default" variant="success">
            Success
          </ThemedButton>
          <ThemedButton size="default" variant="warning">
            Warning
          </ThemedButton>
          <ThemedButton size="default" variant="info">
            Info
          </ThemedButton>
          <ThemedButton size="default" variant="outline">
            Outline
          </ThemedButton>
          <ThemedButton size="default" variant="secondary">
            Secondary
          </ThemedButton>
          <ThemedButton size="default" variant="ghost">
            Ghost
          </ThemedButton>
          <ThemedButton size="default" variant="link">
            Link
          </ThemedButton>
        </section>
      </div>
    </main>
  );
}
