import { ShieldCheck, KeyRound, ScrollText, CreditCard } from "lucide-react";
import { PageHeading } from "@/components/layout/PageHeading";
import { Card } from "@/components/ui/Card";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { ThemeMenu } from "@/components/layout/ThemeMenu";
import { DetailFields } from "@/components/ui/DetailFields";
const integrations = [
  {
    name: "Clerk authentication",
    description:
      "Central identity and server-verified platform admin authorization.",
    icon: KeyRound,
  },
  {
    name: "Role enforcement",
    description:
      "Server-side access control for administrative actions, including permissions and account status.",
    icon: ShieldCheck,
  },
  {
    name: "Audit logging",
    description:
      "Server-generated, append-only administrator activity and security history.",
    icon: ScrollText,
  },
  {
    name: "Stripe Connect",
    description:
      "Future native ticketing, organizer onboarding and payments. Not in discovery launch.",
    icon: CreditCard,
  },
];
export function AdminSettings() {
  return (
    <>
      <PageHeading
        title="Settings"
        description="Platform configuration and security integration status."
      />
      <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)]">
        <Card className="p-5">
          <h2 className="mb-4 text-base font-semibold">Platform</h2>
          <DetailFields
            fields={[
              { label: "Application", value: "Geaux337" },
              { label: "Administration", value: "Novaris Technologies" },
              { label: "Event time zone", value: "America/Chicago" },
              {
                label: "Launch scope",
                value: "Discovery & external ticket links",
              },
            ]}
          />
          <div className="mt-6 flex items-center justify-between border-t border-border pt-4">
            <div>
              <p className="text-sm font-medium">Appearance</p>
              <p className="text-xs text-muted-foreground">
                Saved on this device
              </p>
            </div>
            <ThemeMenu />
          </div>
        </Card>
        <Card className="overflow-hidden">
          <h2 className="p-5 text-base font-semibold">Integration status</h2>
          <div className="divide-y divide-border border-t border-border">
            {integrations.map(({ name, description, icon: Icon }) => (
              <div
                key={name}
                className="flex flex-wrap items-start gap-3 px-5 py-4"
              >
                <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-brand-soft text-brand">
                  <Icon className="size-5" />
                </span>
                <div className="min-w-0 flex-1 basis-48">
                  <p className="text-sm font-semibold">{name}</p>
                  <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                    {description}
                  </p>
                </div>
                <StatusBadge label="Not connected" tone="neutral" />
              </div>
            ))}
          </div>
        </Card>
      </div>
    </>
  );
}
