"use client";

import { useState } from "react";
import { Printer } from "lucide-react";
import { printInvoice, type PrintableInvoice } from "@/components/invoice-print";
import {
  loadInvoices,
  type StoredInvoice,
} from "@/components/invoice-storage";
import { StatusPill } from "@/components/status-pill";
import { formatRupees, recentInvoices } from "@/lib/mock-data";

type InvoiceListItem = {
  id: string;
  customer: string;
  items: string;
  total: string;
  status: "Paid" | "Partial";
  balance: string;
  paymentMode: string;
  createdAt?: string;
  printable: PrintableInvoice;
};

function getInvoiceItemsText(invoice: StoredInvoice) {
  return invoice.lines.map((line) => line.name).join(", ");
}

export default function InvoicesPage() {
  const storedInvoices = loadInvoices();
  const invoiceList: InvoiceListItem[] = [
    ...storedInvoices.map((invoice) => ({
      id: invoice.id,
      customer: invoice.customerName,
      items: getInvoiceItemsText(invoice),
      total: formatRupees(invoice.grandTotal),
      status: invoice.status,
      balance: formatRupees(invoice.balanceAmount),
      paymentMode: invoice.paymentMode,
      createdAt: invoice.createdAt,
      printable: invoice,
    })),
    ...recentInvoices.map((invoice) => ({
      ...invoice,
      status: invoice.status as "Paid" | "Partial",
      printable: {
        id: invoice.id,
        createdAt: "Saved sample invoice",
        customerName: invoice.customer,
        customerMobile: "Not available",
        customerWhatsapp: "Not available",
        customerGender: "Not specified",
        customerNotes: "",
        paymentMode: invoice.paymentMode,
        paidAmount:
          Number(invoice.total.replace(/[^0-9]/g, "")) -
          Number(invoice.balance.replace(/[^0-9]/g, "")),
        balanceAmount: Number(invoice.balance.replace(/[^0-9]/g, "")),
        discount: 0,
        subtotal:
          Number(invoice.total.replace(/[^0-9]/g, "")) -
          Math.round(Number(invoice.total.replace(/[^0-9]/g, "")) * 0.05),
        gstTotal: Math.round(Number(invoice.total.replace(/[^0-9]/g, "")) * 0.05),
        grandTotal: Number(invoice.total.replace(/[^0-9]/g, "")),
        status: invoice.status as "Paid" | "Partial",
        lines: [
          {
            name: invoice.items,
            qty: 1,
            price: Number(invoice.total.replace(/[^0-9]/g, "")),
            gst: 5,
            staff: "Not captured",
          },
        ],
      },
    })),
  ];

  const [filter, setFilter] = useState<"All" | "Paid" | "Partial">("All");
  const [selectedId, setSelectedId] = useState(invoiceList[0]?.id ?? "");

  const visibleInvoices = invoiceList.filter((invoice) =>
    filter === "All" ? true : invoice.status === filter,
  );
  const selectedInvoice =
    visibleInvoices.find((invoice) => invoice.id === selectedId) ??
    visibleInvoices[0];

  return (
    <div className="grid gap-6 xl:grid-cols-[1fr_0.9fr]">
      <section className="soft-panel rounded-[32px] p-5 md:p-6">
        <div className="mb-5 flex flex-wrap gap-3">
          {(["All", "Paid", "Partial"] as const).map((option) => (
            <button
              key={option}
              type="button"
              onClick={() => setFilter(option)}
              className={filter === option ? "btn-primary" : "btn-secondary"}
            >
              {option}
            </button>
          ))}
        </div>

        <div className="space-y-4">
          {visibleInvoices.map((invoice) => (
            <button
              key={invoice.id}
              type="button"
              onClick={() => setSelectedId(invoice.id)}
              className={`w-full rounded-[28px] border p-4 text-left transition ${
                selectedId === invoice.id
                  ? "border-[var(--accent-deep)] bg-white shadow-sm"
                  : "border-[var(--line)] bg-white/70 hover:bg-white"
              }`}
            >
              <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
                <div>
                  <p className="font-semibold">{invoice.id}</p>
                  <p className="mt-1 text-sm text-[var(--muted)]">
                    {invoice.customer}
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-3">
                  <p className="font-semibold">{invoice.total}</p>
                  <StatusPill tone={invoice.status === "Paid" ? "paid" : "partial"}>
                    {invoice.status}
                  </StatusPill>
                </div>
              </div>
            </button>
          ))}
        </div>
      </section>

      <aside className="soft-panel rounded-[32px] p-5 md:p-6">
        {selectedInvoice ? (
          <>
            <p className="text-xs uppercase tracking-[0.28em] text-[var(--muted)]">
              Invoice Detail
            </p>
            <h2 className="section-title mt-2 text-3xl">{selectedInvoice.id}</h2>
            <div className="mt-5 space-y-3 rounded-[24px] bg-white p-4 text-sm">
              <div className="flex justify-between">
                <span className="text-[var(--muted)]">Customer</span>
                <span className="font-semibold">{selectedInvoice.customer}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[var(--muted)]">Items</span>
                <span className="font-semibold">{selectedInvoice.items}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[var(--muted)]">Payment mode</span>
                <span className="font-semibold">{selectedInvoice.paymentMode}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[var(--muted)]">Balance</span>
                <span className="font-semibold">{selectedInvoice.balance}</span>
              </div>
              {selectedInvoice.createdAt ? (
                <div className="flex justify-between">
                  <span className="text-[var(--muted)]">Created</span>
                  <span className="font-semibold">{selectedInvoice.createdAt}</span>
                </div>
              ) : null}
            </div>
            <button
              type="button"
              onClick={() => printInvoice(selectedInvoice.printable)}
              className="btn-primary mt-5 w-full"
            >
              <Printer className="h-4 w-4" />
              Print This Invoice
            </button>
          </>
        ) : null}
      </aside>
    </div>
  );
}
