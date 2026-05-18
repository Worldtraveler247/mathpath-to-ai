import { SettingsClient } from "@/components/settings/SettingsClient";

export const metadata = {
  title: "Settings · MathPath to AI",
};

export default function SettingsPage() {
  return (
    <div className="mx-auto max-w-2xl px-6 py-10 md:py-14">
      <header>
        <h1 className="text-3xl font-semibold tracking-tight">Settings</h1>
        <p className="mt-2 text-muted-foreground">
          Theme is toggled from the top bar. Backup, restore, and reset your
          progress here.
        </p>
      </header>
      <SettingsClient />
    </div>
  );
}
