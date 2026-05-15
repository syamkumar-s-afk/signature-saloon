"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Bell, ChevronRight, Menu, Scissors, Search, ShieldCheck, Sparkles } from "lucide-react";
import { navItems } from "@/lib/mock-data";

const pageMeta: Record<string, { title: string; description: string }> = {
  "/dashboard": {
    title: "Daily operations at a glance",
    description: "Track sales, low stock, bridal activity, and billing momentum without losing clarity.",
  },
  "/billing": {
    title: "Billing built for speed",
    description: "Capture customer details, add services, and settle split payments from one workbench.",
  },
  "/services": {
    title: "Service catalogue control",
    description: "Keep pricing, GST, and commission settings tidy without exposing cost-sensitive details.",
  },
  "/invoices": {
    title: "Invoice history you can trust",
    description: "Review paid, partial, and balance-due transactions in a clean operational view.",
  },
  "/payments": {
    title: "Payment collection",
    description: "Record advances, partial payments, and settlement references in one place.",
  },
  "/reports": {
    title: "Reporting without noise",
    description: "Move between GST, staff, outstanding, and stock views with export-ready summaries.",
  },
  "/settings": {
    title: "Business configuration",
    description: "Keep salon identity, billing defaults, and GST values aligned with your operations.",
  },
};

export function StudioShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const currentMeta = pageMeta[pathname] ?? pageMeta["/dashboard"];

  return (
    <main className="min-h-screen p-4 text-[var(--foreground)] md:p-6">
      <div className="glass-panel mx-auto flex min-h-[calc(100vh-2rem)] w-full max-w-[1500px] overflow-hidden rounded-[32px]">
        <aside className="hidden w-[280px] shrink-0 flex-col justify-between border-r border-[var(--line)] bg-[rgba(255,248,241,0.72)] p-6 lg:flex">
          <div className="space-y-8">
            <div className="space-y-3">
              <div className="inline-flex items-center gap-3 rounded-full border border-[var(--line)] bg-white/75 px-4 py-2">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[var(--accent-deep)] text-white">
                  <Sparkles className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-xs uppercase tracking-[0.3em] text-[var(--muted)]">
                    Signature
                  </p>
                  <p className="section-title text-2xl leading-none">
                    Salon Billing
                  </p>
                </div>
              </div>
              <p className="max-w-[220px] text-sm leading-6 text-[var(--muted)]">
                Premium operations for a modern bridal and salon floor in Madurai.
              </p>
            </div>

            <nav className="space-y-2">
              {navItems.map(({ href, icon: Icon, label }) => {
                const active = pathname === href;

                return (
                  <Link
                    key={href}
                    href={href}
                    className={`flex items-center justify-between rounded-2xl px-4 py-3 text-sm transition ${
                      active
                        ? "bg-[var(--accent-deep)] text-white shadow-lg"
                        : "text-[var(--foreground)] hover:bg-white/70"
                    }`}
                  >
                    <span className="flex items-center gap-3">
                      <Icon className="h-4 w-4" />
                      {label}
                    </span>
                    <ChevronRight className="h-4 w-4" />
                  </Link>
                );
              })}
            </nav>
          </div>

          <div className="soft-panel rounded-[28px] p-5">
            <div className="mb-4 flex items-center gap-3">
              <div className="rounded-2xl bg-[rgba(140,94,60,0.12)] p-3 text-[var(--accent-deep)]">
                <ShieldCheck className="h-5 w-5" />
              </div>
              <div>
                <p className="text-sm font-semibold">Owner access</p>
                <p className="text-xs text-[var(--muted)]">
                  GST, audit logs, user roles
                </p>
              </div>
            </div>
            <p className="text-sm leading-6 text-[var(--muted)]">
              Keep taxes configurable, lock paid invoices, and surface staff commission
              without exposing cost prices to the floor.
            </p>
          </div>
        </aside>

        <section className="flex min-w-0 flex-1 flex-col">
          <header className="border-b border-[var(--line)] px-4 py-4 md:px-8 md:py-6">
            <div className="flex flex-col gap-4">
              <div className="flex items-center justify-between gap-4 lg:hidden">
                <div className="inline-flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[var(--accent-deep)] text-white">
                    <Scissors className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-[0.3em] text-[var(--muted)]">
                      Signature
                    </p>
                    <p className="section-title text-2xl leading-none">Salon Billing</p>
                  </div>
                </div>
                <button className="soft-panel rounded-2xl p-3" aria-label="Menu">
                  <Menu className="h-5 w-5" />
                </button>
              </div>

              <div className="flex flex-col gap-4 xl:flex-row xl:items-center xl:justify-between">
                <div>
                  <p className="text-xs uppercase tracking-[0.35em] text-[var(--muted)]">
                    Signature Unisex Bridal Salon
                  </p>
                  <h1 className="section-title mt-2 text-4xl md:text-5xl">
                    {currentMeta.title}
                  </h1>
                  <p className="mt-3 max-w-3xl text-sm leading-7 text-[var(--muted)] md:text-base">
                    {currentMeta.description}
                  </p>
                </div>

                <div className="flex flex-col gap-3 sm:flex-row">
                  <label className="soft-panel flex items-center gap-3 rounded-2xl px-4 py-3 sm:min-w-[320px]">
                    <Search className="h-4 w-4 text-[var(--muted)]" />
                    <input
                      aria-label="Search"
                      placeholder="Search customer, invoice, mobile..."
                      className="w-full bg-transparent text-sm outline-none placeholder:text-[var(--muted)]"
                    />
                  </label>
                  <Link
                    href="/billing"
                    className="flex items-center justify-center gap-2 rounded-2xl bg-[var(--accent-deep)] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[var(--accent)]"
                  >
                    <Scissors className="h-4 w-4" />
                    New Invoice
                  </Link>
                  <button className="soft-panel rounded-2xl p-3" aria-label="Notifications">
                    <Bell className="h-5 w-5 text-[var(--accent-deep)]" />
                  </button>
                </div>
              </div>

              <div className="no-scrollbar -mx-1 flex gap-2 overflow-x-auto lg:hidden">
                {navItems.map(({ href, label }) => {
                  const active = pathname === href;

                  return (
                    <Link
                      key={href}
                      href={href}
                      className={`shrink-0 rounded-full px-4 py-2 text-sm ${
                        active
                          ? "bg-[var(--accent-deep)] text-white"
                          : "soft-panel"
                      }`}
                    >
                      {label}
                    </Link>
                  );
                })}
              </div>
            </div>
          </header>

          <div className="data-grid flex-1 px-4 py-6 md:px-8 md:py-8">{children}</div>
        </section>
      </div>
    </main>
  );
}
