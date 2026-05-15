"use client";

import { useState } from "react";
import { ArrowRight, Plus, Printer, Trash2, UserRound } from "lucide-react";
import {
  saveInvoice,
  type StoredInvoice,
} from "@/components/invoice-storage";
import {
  getBillingCatalogFromServices,
  loadServices,
} from "@/components/service-storage";
import { printInvoice } from "@/components/invoice-print";
import { StatusPill } from "@/components/status-pill";
import { formatRupees } from "@/lib/mock-data";

type InvoiceLine = {
  id: string;
  name: string;
  qty: number;
  price: number;
  gst: number;
  staff: string;
  type: "service" | "product";
};

type CustomerDetails = {
  name: string;
  mobile: string;
  whatsapp: string;
  gender: string;
  notes: string;
};

const starterLines: InvoiceLine[] = [
  {
    id: "svc-bridal-trial",
    name: "Bridal Makeup Trial",
    qty: 1,
    price: 4200,
    gst: 5,
    staff: "Priya",
    type: "service",
  },
];

const initialCustomer: CustomerDetails = {
  name: "",
  mobile: "",
  whatsapp: "",
  gender: "Female",
  notes: "",
};

function buildInvoiceNumber() {
  const stamp = Date.now().toString().slice(-6);
  return `SIGN/26-27/${stamp}`;
}

export default function BillingPage() {
  const availableServices = getBillingCatalogFromServices(loadServices());
  const [customer, setCustomer] = useState<CustomerDetails>(initialCustomer);
  const [selectedCatalog, setSelectedCatalog] = useState(
    availableServices[0]?.id ?? "",
  );
  const [discount, setDiscount] = useState(0);
  const [paymentMode, setPaymentMode] = useState("Cash");
  const [paidAmount, setPaidAmount] = useState(0);
  const [lines, setLines] = useState<InvoiceLine[]>(starterLines);
  const [notice, setNotice] = useState("");
  const [createdInvoice, setCreatedInvoice] = useState<StoredInvoice | null>(null);

  const subtotal = lines.reduce((sum, line) => sum + line.qty * line.price, 0);
  const taxableTotal = Math.max(subtotal - discount, 0);
  const gstTotal = lines.reduce(
    (sum, line) => sum + line.qty * line.price * (line.gst / 100),
    0,
  );
  const total = taxableTotal + gstTotal;
  const balance = Math.max(total - paidAmount, 0);
  const customerName = customer.name.trim() || "Walk-in customer";
  const customerMobile = customer.mobile.trim() || "No mobile added";
  const customerWhatsapp = customer.whatsapp.trim() || "No WhatsApp added";

  const updateCustomer = (field: keyof CustomerDetails, value: string) => {
    setCustomer((current) => ({ ...current, [field]: value }));
  };

  const addItem = () => {
    const item = availableServices.find((entry) => entry.id === selectedCatalog);
    if (!item) return;

    setLines((current) => [
      ...current,
      {
        id: `${item.id}-${Date.now()}`,
        name: item.name,
        qty: 1,
        price: item.price,
        gst: item.gst,
        staff: item.staffOptions[0] ?? "Unassigned",
        type: item.type,
      },
    ]);
    setNotice(`${item.name} added to invoice.`);
  };

  const updateQty = (lineId: string, nextQty: number) => {
    setLines((current) =>
      current.map((line) =>
        line.id === lineId ? { ...line, qty: Math.max(1, nextQty) } : line,
      ),
    );
  };

  const removeLine = (lineId: string) => {
    setLines((current) => current.filter((line) => line.id !== lineId));
    setNotice("Invoice line removed.");
  };

  const setWalkIn = () => {
    setCustomer({
      name: "Walk-in customer",
      mobile: "",
      whatsapp: "",
      gender: "Female",
      notes: "",
    });
    setNotice("Walk-in customer selected.");
  };

  const setFullPaidAmount = () => {
    setPaidAmount(Math.round(total));
    setNotice("Paid amount set to full invoice total.");
  };

  const createInvoice = () => {
    const invoice: StoredInvoice = {
      id: buildInvoiceNumber(),
      createdAt: new Date().toLocaleString("en-IN"),
      customerName,
      customerMobile,
      customerWhatsapp,
      customerGender: customer.gender,
      customerNotes: customer.notes.trim(),
      paymentMode,
      paidAmount,
      balanceAmount: Math.round(balance),
      discount,
      subtotal,
      gstTotal: Math.round(gstTotal),
      grandTotal: Math.round(total),
      status: balance > 0 ? "Partial" : "Paid",
      lines: lines.map((line) => ({
        name: line.name,
        qty: line.qty,
        price: line.price,
        gst: line.gst,
        staff: line.staff,
      })),
    };

    saveInvoice(invoice);
    setCreatedInvoice(invoice);
    setNotice(`${invoice.id} created and ready to preview or print.`);
  };

  return (
    <div className="grid gap-6 xl:grid-cols-[1.35fr_0.9fr]">
      <section className="soft-panel rounded-[32px] p-5 md:p-6">
        <div className="mb-6 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-xs uppercase tracking-[0.28em] text-[var(--muted)]">
              Billing Workbench
            </p>
            <h2 className="section-title mt-1 text-3xl">
              Customer intake and invoice creation
            </h2>
          </div>
          <StatusPill tone="active">POS Active</StatusPill>
        </div>

        <div className="rounded-[28px] border border-[var(--line)] bg-white p-4 md:p-5">
          <div className="mb-4 flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
            <div className="flex items-center gap-3">
              <div className="rounded-2xl bg-[rgba(140,94,60,0.12)] p-3 text-[var(--accent-deep)]">
                <UserRound className="h-5 w-5" />
              </div>
              <div>
                <p className="text-sm font-semibold">Customer details</p>
                <p className="text-sm text-[var(--muted)]">
                  Enter guest details directly while creating the bill.
                </p>
              </div>
            </div>
            <button type="button" onClick={setWalkIn} className="btn-secondary">
              Use walk-in
            </button>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            <label className="field">
              <span className="field-label">Customer name</span>
              <input
                value={customer.name}
                onChange={(event) => updateCustomer("name", event.target.value)}
                placeholder="Enter customer name"
                className="field-input"
              />
            </label>
            <label className="field">
              <span className="field-label">Mobile number</span>
              <input
                value={customer.mobile}
                onChange={(event) => updateCustomer("mobile", event.target.value)}
                placeholder="+91 9XXXXXXXXX"
                className="field-input"
              />
            </label>
            <label className="field">
              <span className="field-label">WhatsApp number</span>
              <input
                value={customer.whatsapp}
                onChange={(event) => updateCustomer("whatsapp", event.target.value)}
                placeholder="Optional WhatsApp number"
                className="field-input"
              />
            </label>
            <label className="field">
              <span className="field-label">Gender</span>
              <select
                value={customer.gender}
                onChange={(event) => updateCustomer("gender", event.target.value)}
                className="field-input"
              >
                <option>Female</option>
                <option>Male</option>
                <option>Other</option>
              </select>
            </label>
            <label className="field md:col-span-2">
              <span className="field-label">Notes</span>
              <textarea
                value={customer.notes}
                onChange={(event) => updateCustomer("notes", event.target.value)}
                placeholder="Skin concerns, preferences, wedding timing, or reception notes"
                className="field-input min-h-28 resize-none"
              />
            </label>
          </div>
        </div>

        <div className="mt-5 grid gap-4 md:grid-cols-[1fr_auto]">
          <label className="field">
            <span className="field-label">Item to add</span>
            {availableServices.length > 0 ? (
              <select
                value={selectedCatalog}
                onChange={(event) => setSelectedCatalog(event.target.value)}
                className="field-input"
              >
                {availableServices.map((item) => (
                  <option key={item.id} value={item.id}>
                    {item.name} - {item.category}
                  </option>
                ))}
              </select>
            ) : (
              <div className="field-input text-[var(--muted)]">
                No active services yet. Add one in Services.
              </div>
            )}
          </label>
          <div className="flex items-end">
            <button
              type="button"
              onClick={addItem}
              className="btn-secondary"
              disabled={availableServices.length === 0}
            >
              <Plus className="h-4 w-4" />
              Add service
            </button>
          </div>
        </div>

        <div className="mt-5 rounded-[28px] border border-[var(--line)] bg-white">
          <div className="grid grid-cols-[1.5fr_0.7fr_0.5fr_0.55fr_0.75fr_auto] gap-3 border-b border-[var(--line)] px-4 py-3 text-xs uppercase tracking-[0.22em] text-[var(--muted)]">
            <span>Item</span>
            <span>Staff</span>
            <span>Qty</span>
            <span>GST</span>
            <span className="text-right">Amount</span>
            <span />
          </div>
          {lines.map((line) => (
            <div
              key={line.id}
              className="grid grid-cols-[1.5fr_0.7fr_0.5fr_0.55fr_0.75fr_auto] gap-3 border-b border-[var(--line)] px-4 py-4 text-sm last:border-b-0"
            >
              <div>
                <p className="font-medium">{line.name}</p>
                <p className="text-xs text-[var(--muted)]">{line.type}</p>
              </div>
              <span className="text-[var(--muted)]">{line.staff}</span>
              <input
                type="number"
                min={1}
                value={line.qty}
                onChange={(event) => updateQty(line.id, Number(event.target.value))}
                className="field-input px-3 py-2"
              />
              <span>{line.gst}%</span>
              <span className="text-right font-semibold">
                {formatRupees(line.qty * line.price)}
              </span>
              <button
                type="button"
                onClick={() => removeLine(line.id)}
                className="inline-flex h-10 w-10 items-center justify-center rounded-2xl border border-[var(--line)] text-[var(--muted)] transition hover:bg-[rgba(138,64,64,0.08)] hover:text-[var(--danger)]"
                aria-label={`Remove ${line.name}`}
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
          ))}
        </div>

        {createdInvoice ? (
          <section className="mt-6 rounded-[28px] border border-[var(--line)] bg-[rgba(255,250,245,0.95)] p-5 md:p-6">
            <div className="mb-5 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
              <div>
                <p className="text-xs uppercase tracking-[0.28em] text-[var(--muted)]">
                  Invoice Preview
                </p>
                <h3 className="section-title mt-1 text-3xl">{createdInvoice.id}</h3>
              </div>
              <button
                type="button"
                onClick={() => printInvoice(createdInvoice)}
                className="btn-primary"
              >
                <Printer className="h-4 w-4" />
                Print Invoice
              </button>
            </div>

            <div className="rounded-[24px] bg-white p-5 shadow-sm">
              <div className="flex flex-col gap-4 border-b border-[var(--line)] pb-5 md:flex-row md:items-start md:justify-between">
                <div>
                  <p className="text-sm font-semibold tracking-[0.2em] text-[var(--muted)]">
                    SIGNATURE UNISEX BRIDAL SALON
                  </p>
                  <p className="mt-2 text-sm text-[var(--muted)]">
                    KK Nagar, Madurai, Tamil Nadu
                  </p>
                  <p className="text-sm text-[var(--muted)]">+91 93604 28110</p>
                </div>
                <div className="text-sm">
                  <p className="font-semibold">{createdInvoice.id}</p>
                  <p className="mt-1 text-[var(--muted)]">{createdInvoice.createdAt}</p>
                  <p className="mt-2">
                    <StatusPill
                      tone={
                        createdInvoice.status === "Paid" ? "paid" : "partial"
                      }
                    >
                      {createdInvoice.status}
                    </StatusPill>
                  </p>
                </div>
              </div>

              <div className="mt-5 grid gap-4 md:grid-cols-2">
                <div className="rounded-2xl bg-[rgba(140,94,60,0.08)] p-4">
                  <p className="text-sm text-[var(--muted)]">Customer</p>
                  <p className="mt-1 font-semibold">{createdInvoice.customerName}</p>
                  <p className="mt-1 text-sm text-[var(--muted)]">
                    {createdInvoice.customerMobile}
                  </p>
                  <p className="text-sm text-[var(--muted)]">
                    {createdInvoice.customerWhatsapp}
                  </p>
                </div>
                <div className="rounded-2xl bg-[rgba(177,122,36,0.08)] p-4">
                  <p className="text-sm text-[var(--muted)]">Payment</p>
                  <p className="mt-1 font-semibold">{createdInvoice.paymentMode}</p>
                  <p className="mt-1 text-sm text-[var(--muted)]">
                    Paid: {formatRupees(createdInvoice.paidAmount)}
                  </p>
                  <p className="text-sm text-[var(--muted)]">
                    Balance: {formatRupees(createdInvoice.balanceAmount)}
                  </p>
                </div>
              </div>

              <div className="mt-5 overflow-hidden rounded-[24px] border border-[var(--line)]">
                <div className="grid grid-cols-[1.5fr_0.7fr_0.5fr_0.55fr_0.75fr] gap-3 border-b border-[var(--line)] bg-[#fcf7f1] px-4 py-3 text-xs uppercase tracking-[0.22em] text-[var(--muted)]">
                  <span>Item</span>
                  <span>Staff</span>
                  <span>Qty</span>
                  <span>GST</span>
                  <span className="text-right">Amount</span>
                </div>
                {createdInvoice.lines.map((line, index) => (
                  <div
                    key={`${line.name}-${index}`}
                    className="grid grid-cols-[1.5fr_0.7fr_0.5fr_0.55fr_0.75fr] gap-3 border-b border-[var(--line)] px-4 py-4 text-sm last:border-b-0"
                  >
                    <span className="font-medium">{line.name}</span>
                    <span className="text-[var(--muted)]">{line.staff}</span>
                    <span>{line.qty}</span>
                    <span>{line.gst}%</span>
                    <span className="text-right font-semibold">
                      {formatRupees(line.qty * line.price)}
                    </span>
                  </div>
                ))}
              </div>

              <div className="mt-5 ml-auto max-w-sm space-y-3 text-sm">
                <div className="flex justify-between">
                  <span className="text-[var(--muted)]">Subtotal</span>
                  <span>{formatRupees(createdInvoice.subtotal)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[var(--muted)]">Discount</span>
                  <span>{formatRupees(createdInvoice.discount)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[var(--muted)]">CGST + SGST</span>
                  <span>{formatRupees(createdInvoice.gstTotal)}</span>
                </div>
                <div className="flex justify-between border-t border-[var(--line)] pt-3 text-base font-semibold">
                  <span>Grand Total</span>
                  <span>{formatRupees(createdInvoice.grandTotal)}</span>
                </div>
              </div>
            </div>
          </section>
        ) : null}
      </section>

      <aside className="space-y-6">
        <section className="rounded-[32px] bg-[linear-gradient(180deg,rgba(91,57,38,0.98),rgba(63,40,27,0.96))] p-5 text-white md:p-6">
          <p className="text-xs uppercase tracking-[0.3em] text-white/60">
            Invoice Summary
          </p>
          <p className="mt-3 text-2xl font-semibold">
            {createdInvoice?.id ?? "SIGN/26-27/Preview"}
          </p>

          <div className="mt-5 rounded-[24px] bg-white/8 p-4 text-sm">
            <p className="font-semibold">{customerName}</p>
            <p className="mt-1 text-white/75">{customerMobile}</p>
            <p className="mt-1 text-white/75">{customerWhatsapp}</p>
          </div>

          <div className="mt-6 space-y-3 text-sm">
            <div className="flex justify-between text-white/72">
              <span>Subtotal</span>
              <span>{formatRupees(subtotal)}</span>
            </div>
            <div className="flex justify-between text-white/72">
              <span>Discount</span>
              <span>{formatRupees(discount)}</span>
            </div>
            <div className="flex justify-between text-white/72">
              <span>CGST + SGST</span>
              <span>{formatRupees(Math.round(gstTotal))}</span>
            </div>
            <div className="flex justify-between border-t border-white/12 pt-3 text-lg font-semibold">
              <span>Grand Total</span>
              <span>{formatRupees(Math.round(total))}</span>
            </div>
          </div>

          <div className="mt-6 rounded-[24px] bg-white/8 p-4">
            <div className="mb-4 flex items-center justify-between">
              <span className="text-sm text-white/72">Payment status</span>
              <StatusPill tone={balance > 0 ? "partial" : "paid"}>
                {balance > 0 ? "Partial" : "Paid"}
              </StatusPill>
            </div>
            <button
              type="button"
              onClick={createInvoice}
              className="mt-2 flex w-full items-center justify-center gap-2 rounded-2xl bg-white px-4 py-3 text-sm font-semibold text-[var(--accent-deep)] transition hover:bg-[#f4ece4]"
            >
              Create Invoice
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </section>

        <section className="soft-panel rounded-[32px] p-5 md:p-6">
          <h3 className="section-title text-2xl">Settlement details</h3>
          <div className="mt-4 space-y-4">
            <label className="field">
              <span className="field-label">Discount</span>
              <input
                type="number"
                value={discount}
                onChange={(event) => setDiscount(Number(event.target.value))}
                className="field-input"
              />
            </label>
            <label className="field">
              <span className="field-label">Payment mode</span>
              <select
                value={paymentMode}
                onChange={(event) => setPaymentMode(event.target.value)}
                className="field-input"
              >
                <option>Cash</option>
                <option>UPI</option>
                <option>Card</option>
                <option>Bank transfer</option>
                <option>Split</option>
              </select>
            </label>
            <label className="field">
              <span className="field-label">Paid amount</span>
              <div className="flex gap-2">
                <input
                  type="number"
                  value={paidAmount}
                  onChange={(event) => setPaidAmount(Number(event.target.value))}
                  className="field-input"
                />
                <button
                  type="button"
                  onClick={setFullPaidAmount}
                  className="btn-secondary shrink-0"
                >
                  Full Amount
                </button>
              </div>
            </label>
          </div>

          <div className="mt-5 rounded-[24px] bg-white p-4 text-sm">
            <p className="font-semibold">{customerName}</p>
            <p className="mt-1 text-[var(--muted)]">{customerMobile}</p>
            <div className="mt-4 grid grid-cols-2 gap-3">
              <div className="rounded-2xl bg-[rgba(140,94,60,0.08)] p-3">
                <p className="text-[var(--muted)]">Mode</p>
                <p className="mt-1 font-semibold">{paymentMode}</p>
              </div>
              <div className="rounded-2xl bg-[rgba(177,122,36,0.08)] p-3">
                <p className="text-[var(--muted)]">Balance</p>
                <p className="mt-1 font-semibold">
                  {formatRupees(Math.round(balance))}
                </p>
              </div>
            </div>
          </div>

          {createdInvoice ? (
            <button
              type="button"
              onClick={() => printInvoice(createdInvoice)}
              className="btn-secondary mt-4 w-full"
            >
              <Printer className="h-4 w-4" />
              Print Latest Invoice
            </button>
          ) : null}

          {notice ? (
            <p className="mt-4 text-sm text-[var(--accent-deep)]">{notice}</p>
          ) : null}
        </section>
      </aside>
    </div>
  );
}
