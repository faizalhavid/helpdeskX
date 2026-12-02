import type { Metadata } from "next";
import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { SignOutButton } from "@/components/features/auth/sign-out-button";
import { cn } from "@/lib/utils";

export const metadata: Metadata = { title: "Access denied" };

export default function ForbiddenPage() {
  return (
    <main className="flex flex-1 items-center justify-center bg-background p-6">
      <Card className="flex w-full max-w-md flex-col gap-3 p-6 text-center">
        <p className="mono-data text-label-sm uppercase text-muted-foreground">Error 403</p>
        <h1 className="text-headline-lg">Access denied</h1>
        <p className="text-body-md text-muted-foreground">
          Your role doesn&apos;t have the privilege required for this page. Ask an administrator
          if you need access.
        </p>
        <div className="mt-2 flex justify-center gap-2">
          <Link href="/incidents" className={cn(buttonVariants({ variant: "primary" }))}>
            Go to incidents
          </Link>
          <SignOutButton variant="secondary">Switch account</SignOutButton>
        </div>
      </Card>
    </main>
  );
}
