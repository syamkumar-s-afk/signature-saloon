"use client";

import { formatRupees } from "@/lib/mock-data";
import { salonSettings } from "@/lib/mock-data";

export type PrintableInvoiceLine = {
  name: string;
  qty: number;
  price: number;
  gst: number;
  staff: string;
};

export type PrintableInvoice = {
  id: string;
  createdAt: string;
  customerName: string;
  customerMobile: string;
  customerWhatsapp: string;
  customerGender: string;
  customerNotes: string;
  paymentMode: string;
  paidAmount: number;
  balanceAmount: number;
  discount: number;
  subtotal: number;
  gstTotal: number;
  grandTotal: number;
  status: "Paid" | "Partial";
  lines: PrintableInvoiceLine[];
};

function escapeHtml(value: string) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function safeText(value: string | undefined, fallback = "Not provided") {
  const trimmed = value?.trim();
  return escapeHtml(trimmed && trimmed.length > 0 ? trimmed : fallback);
}

export function printInvoice(invoice: PrintableInvoice) {
  const printWindow = window.open("", "_blank", "width=900,height=700");
  if (!printWindow) {
    return;
  }

  const rows = invoice.lines
    .map(
      (line) => `
        <tr>
          <td>
            <div class="item-name">${safeText(line.name)}</div>
            <div class="item-meta">Unit price: ${formatRupees(line.price)}</div>
          </td>
          <td>${safeText(line.staff, "Unassigned")}</td>
          <td class="text-center">${line.qty}</td>
          <td class="text-center">${line.gst}%</td>
          <td class="text-right">${formatRupees(line.qty * line.price)}</td>
        </tr>
      `,
    )
    .join("");

  printWindow.document.write(`
    <html>
      <head>
        <meta charset="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <title>${invoice.id}</title>
        <style>
          @page {
            size: A4;
            margin: 12mm;
          }

          * {
            box-sizing: border-box;
          }

          html, body {
            margin: 0;
            padding: 0;
            background: #ffffff;
            color: #000000;
            font-family: Arial, Helvetica, sans-serif;
          }

          body {
            padding: 0;
          }

          p, h1, h2, h3 {
            margin: 0;
          }

          .sheet {
            width: 100%;
            margin: 0 auto;
            background: #ffffff;
            border: 1px solid #000000;
            padding: 22px 24px 20px;
          }

          .hero {
            display: flex;
            justify-content: space-between;
            align-items: flex-start;
            gap: 24px;
            padding-bottom: 18px;
            border-bottom: 1px solid #000000;
          }

          .brand-kicker {
            font-size: 10px;
            font-weight: 700;
            letter-spacing: 0.18em;
            text-transform: uppercase;
            color: #000000;
            margin-bottom: 8px;
          }

          .invoice-title {
            font-size: 28px;
            line-height: 1.1;
            margin-bottom: 10px;
            font-family: "Times New Roman", Times, serif;
          }

          .brand-name {
            font-size: 16px;
            font-weight: 700;
            margin-bottom: 6px;
          }

          .brand-copy,
          .meta-row,
          .summary-row,
          .item-meta,
          .footer-note {
            color: #000000;
          }

          .brand-copy,
          .meta-row,
          td,
          th,
          .summary-row,
          .footer-note {
            font-size: 12px;
            line-height: 1.5;
          }

          .hero-meta {
            min-width: 280px;
            padding: 12px 14px;
            border: 1px solid #000000;
          }

          .meta-grid {
            display: grid;
            gap: 12px;
          }

          .meta-label,
          .section-label {
            font-size: 10px;
            font-weight: 700;
            letter-spacing: 0.12em;
            text-transform: uppercase;
            color: #000000;
          }

          .meta-value {
            margin-top: 4px;
            font-size: 14px;
            font-weight: 700;
            color: #000000;
          }

          .content {
            padding-top: 18px;
          }

          .info-grid {
            display: grid;
            grid-template-columns: 1.2fr 1fr;
            gap: 16px;
            margin-bottom: 18px;
          }

          .card {
            border: 1px solid #000000;
            padding: 14px;
            background: #ffffff;
          }

          .card-title {
            margin-bottom: 12px;
          }

          .customer-name {
            font-size: 16px;
            font-weight: 700;
            margin-bottom: 10px;
          }

          .detail-grid {
            display: grid;
            gap: 8px;
          }

          .detail-row {
            display: flex;
            justify-content: space-between;
            align-items: flex-start;
            gap: 16px;
            padding-bottom: 8px;
            border-bottom: 1px solid #cfcfcf;
          }

          .detail-row:last-child {
            padding-bottom: 0;
            border-bottom: 0;
          }

          .detail-key {
            font-size: 12px;
            color: #000000;
            flex: 1;
          }

          .detail-value {
            font-size: 13px;
            font-weight: 600;
            text-align: right;
            color: #000000;
            min-width: 140px;
          }

          table {
            width: 100%;
            border-collapse: collapse;
            margin-top: 4px;
            border: 1px solid #000000;
          }

          thead th {
            padding: 10px 12px;
            background: #ffffff;
            border-bottom: 1px solid #000000;
            font-size: 11px;
            font-weight: 700;
            letter-spacing: 0.05em;
            text-transform: uppercase;
            color: #000000;
            text-align: left;
          }

          tbody td {
            padding: 10px 12px;
            border-bottom: 1px solid #cfcfcf;
            vertical-align: top;
          }

          tbody tr:last-child td {
            border-bottom: 0;
          }

          .item-name {
            font-size: 14px;
            font-weight: 700;
            color: #000000;
            margin-bottom: 2px;
          }

          .item-meta {
            font-size: 11px;
          }

          .text-center {
            text-align: center;
          }

          .text-right {
            text-align: right;
          }

          .bottom-grid {
            display: block;
            margin-top: 18px;
          }

          .summary-card {
            width: 100%;
            border: 1px solid #000000;
            overflow: hidden;
            background: #ffffff;
          }

          .summary-header {
            padding: 12px 14px;
            background: #ffffff;
            border-bottom: 1px solid #000000;
          }

          .summary-body {
            padding: 0;
            display: grid;
            grid-template-columns: repeat(4, 1fr);
          }

          .summary-row {
            display: flex;
            flex-direction: column;
            gap: 10px;
            padding: 14px;
            border-right: 1px solid #cfcfcf;
          }

          .summary-row:last-child {
            border-right: 0;
          }

          .summary-label {
            font-size: 11px;
            text-transform: uppercase;
            letter-spacing: 0.04em;
          }

          .summary-value {
            min-width: 0;
            text-align: right;
          }

          .summary-row strong {
            color: #000000;
            font-size: 14px;
          }

          .summary-total {
            color: #000000;
            font-weight: 800;
          }

          .notes-card {
            min-height: 100%;
          }

          .footer {
            margin-top: 18px;
            padding-top: 12px;
            border-top: 1px solid #000000;
            display: flex;
            justify-content: space-between;
            gap: 18px;
          }

          .footer-note {
            max-width: 70%;
          }

          .footer-sign {
            text-align: right;
            font-size: 12px;
            color: #000000;
          }

          @media print {
            body {
              padding: 0;
              background: #ffffff;
            }

            .sheet {
              border: 1px solid #000000;
            }
          }
        </style>
      </head>
      <body>
        <main class="sheet">
          <section class="hero">
            <div>
              <p class="brand-kicker">Tax Invoice</p>
              <h1 class="invoice-title">Tax Invoice</h1>
              <p class="brand-name">${safeText(salonSettings.name)}</p>
              <p class="brand-copy">${safeText(salonSettings.address)}</p>
              <p class="brand-copy">Phone: ${safeText(salonSettings.phone)}</p>
              <p class="brand-copy">GSTIN: ${safeText(salonSettings.gstin)}</p>
            </div>

            <div class="hero-meta">
              <div class="meta-grid">
                <div>
                  <p class="meta-label">Invoice Number</p>
                  <p class="meta-value">${safeText(invoice.id)}</p>
                </div>
                <div>
                  <p class="meta-label">Issued On</p>
                  <p class="meta-value">${safeText(invoice.createdAt)}</p>
                </div>
                <div>
                  <p class="meta-label">Payment Method</p>
                  <p class="meta-value">${safeText(invoice.paymentMode)}</p>
                </div>
              </div>
            </div>
          </section>

          <section class="content">
            <div class="info-grid">
              <div class="card">
                <p class="section-label card-title">Billed To</p>
                <p class="customer-name">${safeText(invoice.customerName, "Walk-in Customer")}</p>
                <div class="detail-grid">
                  <div class="detail-row">
                    <span class="detail-key">Mobile</span>
                    <span class="detail-value">${safeText(invoice.customerMobile)}</span>
                  </div>
                  <div class="detail-row">
                    <span class="detail-key">WhatsApp</span>
                    <span class="detail-value">${safeText(invoice.customerWhatsapp, "Not added")}</span>
                  </div>
                  <div class="detail-row">
                    <span class="detail-key">Gender</span>
                    <span class="detail-value">${safeText(invoice.customerGender, "Not specified")}</span>
                  </div>
                </div>
              </div>

              <div class="card notes-card">
                <p class="section-label card-title">Customer Notes</p>
                <p class="brand-copy">${safeText(invoice.customerNotes, "No notes added for this invoice.")}</p>
              </div>
            </div>

            <table>
              <thead>
                <tr>
                  <th>Service / Item</th>
                  <th>Staff</th>
                  <th class="text-center">Qty</th>
                  <th class="text-center">GST</th>
                  <th class="text-right">Amount</th>
                </tr>
              </thead>
              <tbody>
                ${rows}
              </tbody>
            </table>

            <div class="bottom-grid">
              <div class="summary-card">
                <div class="summary-header">
                  <p class="section-label">Invoice Totals</p>
                </div>
                <div class="summary-body">
                  <div class="summary-row">
                    <span class="summary-label">Subtotal</span>
                    <strong class="summary-value">${formatRupees(invoice.subtotal)}</strong>
                  </div>
                  <div class="summary-row">
                    <span class="summary-label">Discount</span>
                    <strong class="summary-value">${formatRupees(invoice.discount)}</strong>
                  </div>
                  <div class="summary-row">
                    <span class="summary-label">CGST + SGST</span>
                    <strong class="summary-value">${formatRupees(invoice.gstTotal)}</strong>
                  </div>
                  <div class="summary-row">
                    <span class="summary-label summary-total">Grand Total</span>
                    <strong class="summary-value summary-total">${formatRupees(invoice.grandTotal)}</strong>
                  </div>
                </div>
              </div>
            </div>

            <footer class="footer">
              <p class="footer-note">
                Thank you for choosing ${safeText(salonSettings.name)}. This is a computer-generated invoice and does not require a physical signature.
              </p>
              <div class="footer-sign">
                <p>For ${safeText(salonSettings.name)}</p>
                <p style="margin-top: 28px;">Authorized Signatory</p>
              </div>
            </footer>
          </section>
        </main>
      </body>
    </html>
  `);
  printWindow.document.close();
  printWindow.focus();
  printWindow.onload = () => {
    printWindow.print();
  };
}
