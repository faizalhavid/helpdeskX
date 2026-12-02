import { AuthBrandPanel } from "@/components/features/auth/auth-brand-panel";

/** Split auth layout: brand/operations panel on the left, focused form on the right. */
export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <main className="flex min-h-screen w-full flex-col bg-background lg:flex-row">
      <AuthBrandPanel />
      <section className="flex flex-1 flex-col items-center justify-center p-6 sm:p-10 lg:w-[54%] lg:p-12">
        {children}
      </section>
    </main>
  );
}
