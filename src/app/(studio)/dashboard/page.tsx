import Link from "next/link";
import { ArrowRight, TrendingUp, Users } from "lucide-react";
import { StatusPill } from "@/components/status-pill";
import { recentInvoices, statCards, topServices, topStaff } from "@/lib/mock-data";

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {statCards.map(({ icon: Icon, label, note, value }) => (
          <article key={label} className="soft-panel rounded-[28px] p-5 transition hover:-translate-y-0.5">
            <div className="mb-5 flex items-start justify-between">
              <div>
                <p className="text-sm text-[var(--muted)]">{label}</p>
                <p className="mt-2 text-3xl font-semibold tracking-tight">{value}</p>
              </div>
              <div className="rounded-2xl bg-[rgba(140,94,60,0.12)] p-3 text-[var(--accent-deep)]">
                <Icon className="h-5 w-5" />
              </div>
            </div>
            <p className="text-sm text-[var(--muted)]">{note}</p>
          </article>
        ))}
      </section>

      <section className="grid gap-6 xl:grid-cols-[1.45fr_1fr]">
        <article className="soft-panel rounded-[32px] p-5 md:p-6">
          <div className="mb-6 flex items-center justify-between">
            <div>
              <p className="text-xs uppercase tracking-[0.28em] text-[var(--muted)]">
                Service Momentum
              </p>
              <h2 className="section-title mt-1 text-3xl">Top performing categories</h2>
            </div>
            <TrendingUp className="h-5 w-5 text-[var(--accent-deep)]" />
          </div>
          <div className="space-y-4">
            {topServices.map((service, index) => (
              <div
                key={service.name}
                className="grid gap-3 rounded-[28px] border border-[var(--line)] bg-white px-4 py-4 md:grid-cols-[auto_1fr_auto_auto] md:items-center"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[rgba(140,94,60,0.12)] font-semibold text-[var(--accent-deep)]">
                  0{index + 1}
                </div>
                <div>
                  <p className="font-semibold">{service.name}</p>
                  <p className="text-sm text-[var(--muted)]">{service.bookings} bookings today</p>
                </div>
                <p className="text-sm text-[var(--muted)]">Revenue</p>
                <p className="font-semibold">{service.revenue}</p>
              </div>
            ))}
          </div>
        </article>

        <article className="soft-panel rounded-[32px] p-5 md:p-6">
          <div className="mb-6 flex items-center justify-between">
            <div>
              <p className="text-xs uppercase tracking-[0.28em] text-[var(--muted)]">
                Staff Snapshot
              </p>
              <h2 className="section-title mt-1 text-3xl">Top staff by value</h2>
            </div>
            <Users className="h-5 w-5 text-[var(--accent-deep)]" />
          </div>
          <div className="space-y-4">
            {topStaff.map((staff) => (
              <div key={staff.name} className="rounded-[28px] border border-[var(--line)] bg-white p-4">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="text-lg font-semibold">{staff.name}</p>
                    <p className="text-sm text-[var(--muted)]">{staff.specialty}</p>
                  </div>
                  <StatusPill tone="active">On track</StatusPill>
                </div>
                <p className="mt-4 text-xl font-semibold">{staff.value}</p>
              </div>
            ))}
          </div>
        </article>
      </section>

      <section className="grid gap-6 xl:grid-cols-[1.15fr_0.85fr]">
        <article className="soft-panel rounded-[32px] p-5 md:p-6">
          <div className="mb-6 flex items-center justify-between">
            <div>
              <p className="text-xs uppercase tracking-[0.28em] text-[var(--muted)]">
                Recent Invoices
              </p>
              <h2 className="section-title mt-1 text-3xl">Readable transaction history</h2>
            </div>
            <Link href="/invoices" className="btn-secondary">
              Open invoices
            </Link>
          </div>

          <div className="overflow-hidden rounded-[28px] border border-[var(--line)] bg-white">
            {recentInvoices.map((invoice) => (
              <div
                key={invoice.id}
                className="grid gap-4 border-b border-[var(--line)] px-4 py-4 md:grid-cols-[1.1fr_1fr_0.7fr_auto] md:items-center last:border-b-0"
              >
                <div>
                  <p className="font-semibold">{invoice.id}</p>
                  <p className="text-sm text-[var(--muted)]">{invoice.customer}</p>
                </div>
                <p className="text-sm text-[var(--muted)]">{invoice.items}</p>
                <p className="font-semibold">{invoice.total}</p>
                <StatusPill tone={invoice.status === "Paid" ? "paid" : "partial"}>
                  {invoice.status}
                </StatusPill>
              </div>
            ))}
          </div>
        </article>

        <article className="rounded-[32px] bg-[linear-gradient(180deg,rgba(91,57,38,0.98),rgba(63,40,27,0.96))] p-5 text-white md:p-6">
          <p className="text-xs uppercase tracking-[0.3em] text-white/60">Reception Shortcut</p>
          <h2 className="section-title mt-3 text-4xl text-white">Create a bill in under 60 seconds.</h2>
          <p className="mt-4 text-sm leading-7 text-white/75">
            Jump straight into billing, assign staff line by line, and close split payments
            without leaving the workbench.
          </p>
          <Link href="/billing" className="mt-8 inline-flex items-center gap-2 rounded-2xl bg-white px-5 py-3 text-sm font-semibold text-[var(--accent-deep)] transition hover:bg-[#f4ece4]">
            Open billing
            <ArrowRight className="h-4 w-4" />
          </Link>
        </article>
      </section>
    </div>
  );
}
