"use client";

import { useMemo, useState } from "react";
import {
  loadInvoices,
  updateInvoice,
  type StoredInvoice,
} from "@/components/invoice-storage";
import { formatRupees, paymentEntries as baseEntries } from "@/lib/mock-data";

type PaymentEntry = (typeof baseEntries)[number];

export default function PaymentsPage() {
  const [entries, setEntries] = useState<PaymentEntry[]>(baseEntries);
  const [storedInvoices, setStoredInvoices] = useState<StoredInvoice[]>(() =>
    loadInvoices(),
  );
  const [form, setForm] = useState({
    invoiceId: "",
    source: "",
    mode: "UPI",
    amount: "",
    type: "Settlement",
    reference: "",
  });

  const partialInvoices = useMemo(
    () => storedInvoices.filter((invoice) => invoice.status === "Partial"),
    [storedInvoices],
  );

  const selectedPartialInvoice =
    partialInvoices.find((invoice) => invoice.id === form.invoiceId) ?? null;

  const selectPartialInvoice = (invoiceId: string) => {
    const invoice = partialInvoices.find((entry) => entry.id === invoiceId) ?? null;

    setForm((current) => ({
      ...current,
      invoiceId,
      source: invoice ? invoice.id : "",
      amount: invoice ? String(invoice.balanceAmount) : "",
      type: invoice ? "Settlement" : current.type,
    }));
  };

  const addPayment = () => {
    if (!form.source.trim() || !form.amount.trim()) return;

    const numericAmount = Number(form.amount);
    let noticeSource = form.source;

    if (selectedPartialInvoice) {
      const nextPaidAmount = selectedPartialInvoice.paidAmount + numericAmount;
      const nextBalance = Math.max(
        selectedPartialInvoice.grandTotal - nextPaidAmount,
        0,
      );
      const updatedInvoice: StoredInvoice = {
        ...selectedPartialInvoice,
        paidAmount: nextPaidAmount,
        balanceAmount: nextBalance,
        paymentMode: form.mode,
        status: nextBalance === 0 ? "Paid" : "Partial",
      };

      updateInvoice(updatedInvoice);
      const refreshed = loadInvoices();
      setStoredInvoices(refreshed);
      noticeSource =
        nextBalance === 0
          ? `${selectedPartialInvoice.id} completed`
          : `${selectedPartialInvoice.id} partially settled`;
    }

    setEntries((current) => [
      {
        id: `PAY${String(current.length + 1).padStart(3, "0")}`,
        source: noticeSource,
        mode: form.mode,
        amount: `Rs. ${numericAmount.toLocaleString("en-IN")}`,
        type: form.type,
        reference: form.reference || "Manual entry",
      },
      ...current,
    ]);

    setForm({
      invoiceId: "",
      source: "",
      mode: "UPI",
      amount: "",
      type: "Settlement",
      reference: "",
    });
  };

  return (
    <div className="grid gap-6 xl:grid-cols-[0.9fr_1.1fr]">
      <section className="soft-panel rounded-[32px] p-5 md:p-6">
        <h2 className="section-title text-3xl">Record a payment</h2>
        <p className="mt-2 text-sm leading-6 text-[var(--muted)]">
          Use this tab when money is collected after invoice creation, like partial
          balance settlements, manual adjustments, or refunds against an invoice.
        </p>
        <div className="mt-5 space-y-4">
          <label className="field">
            <span className="field-label">Partial invoices</span>
            <select
              value={form.invoiceId}
              onChange={(event) => selectPartialInvoice(event.target.value)}
              className="field-input"
            >
              <option value="">Select a partial invoice</option>
              {partialInvoices.map((invoice) => (
                <option key={invoice.id} value={invoice.id}>
                  {invoice.id} - {invoice.customerName} - Balance{" "}
                  {formatRupees(invoice.balanceAmount)}
                </option>
              ))}
            </select>
          </label>

          {selectedPartialInvoice ? (
            <div className="rounded-[24px] bg-white p-4 text-sm">
              <p className="font-semibold">{selectedPartialInvoice.customerName}</p>
              <p className="mt-1 text-[var(--muted)]">
                Outstanding: {formatRupees(selectedPartialInvoice.balanceAmount)}
              </p>
              <p className="mt-1 text-[var(--muted)]">
                Paid so far: {formatRupees(selectedPartialInvoice.paidAmount)}
              </p>
            </div>
          ) : null}

          <input
            value={form.source}
            onChange={(event) =>
              setForm((current) => ({ ...current, source: event.target.value }))
            }
            placeholder="Invoice reference"
            className="field-input"
          />
          <div className="grid gap-4 md:grid-cols-2">
            <select
              value={form.mode}
              onChange={(event) =>
                setForm((current) => ({ ...current, mode: event.target.value }))
              }
              className="field-input"
            >
              <option>Cash</option>
              <option>UPI</option>
              <option>Card</option>
              <option>Bank transfer</option>
            </select>
            <input
              value={form.amount}
              onChange={(event) =>
                setForm((current) => ({ ...current, amount: event.target.value }))
              }
              placeholder="Amount"
              type="number"
              className="field-input"
            />
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            <select
              value={form.type}
              onChange={(event) =>
                setForm((current) => ({ ...current, type: event.target.value }))
              }
              className="field-input"
            >
              <option>Settlement</option>
              <option>Advance</option>
              <option>Partial</option>
              <option>Refund</option>
            </select>
            <input
              value={form.reference}
              onChange={(event) =>
                setForm((current) => ({ ...current, reference: event.target.value }))
              }
              placeholder="Reference number"
              className="field-input"
            />
          </div>
          <button type="button" onClick={addPayment} className="btn-primary">
            Save payment
          </button>
        </div>
      </section>

      <section className="soft-panel rounded-[32px] p-5 md:p-6">
        <h2 className="section-title text-3xl">Recent payment entries</h2>
        <div className="mt-5 space-y-4">
          {entries.map((entry) => (
            <article
              key={entry.id}
              className="rounded-[28px] border border-[var(--line)] bg-white p-4"
            >
              <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
                <div>
                  <p className="font-semibold">{entry.source}</p>
                  <p className="mt-1 text-sm text-[var(--muted)]">{entry.reference}</p>
                </div>
                <div className="text-right">
                  <p className="font-semibold">{entry.amount}</p>
                  <p className="mt-1 text-sm text-[var(--muted)]">
                    {entry.mode} - {entry.type}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
