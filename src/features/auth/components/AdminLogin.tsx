import Link from "next/link";
import { ShieldCheck, LockKeyhole } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { Button, buttonClass } from "@/components/ui/Button";
import { ThemeMenu } from "@/components/layout/ThemeMenu";
export function AdminLogin({ preview }: { preview: boolean }) {
  return (
    <main className="relative grid min-h-dvh place-items-center bg-background p-5">
      <div className="absolute right-5 top-5">
        <ThemeMenu />
      </div>
      <div className="w-full max-w-md">
        <div className="mb-6 text-center">
          <div className="text-4xl font-bold tracking-[-0.075em] text-brand">
            geaux337<span className="text-ember">.</span>
          </div>
          <p className="mt-1 text-xs font-semibold uppercase tracking-widest text-muted-foreground">
            Platform administration
          </p>
        </div>
        <Card className="p-7">
          <span className="grid size-12 place-items-center rounded-xl bg-brand-soft text-brand">
            <ShieldCheck className="size-6" />
          </span>
          <h1 className="mt-4 text-2xl font-semibold tracking-tight">
            Admin sign in
          </h1>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
            Restricted to authorized Novaris platform administrators. Consumer
            and organizer registration do not grant admin access.
          </p>
          <Button disabled className="mt-6 w-full">
            <LockKeyhole className="size-4" />
            Sign in with Clerk
          </Button>
          <p className="mt-3 text-center text-xs text-muted-foreground">
            Authentication and administrator authorization are not connected.
          </p>
          {preview && (
            <Link href="/" className={`${buttonClass("outline")} mt-4 w-full`}>
              Return to UI preview
            </Link>
          )}
        </Card>
      </div>
    </main>
  );
}
