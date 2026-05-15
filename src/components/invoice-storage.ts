"use client";

import type { PrintableInvoice } from "@/components/invoice-print";

export type StoredInvoice = PrintableInvoice;

const STORAGE_KEY = "signature-salon-invoices";

export function loadInvoices(): StoredInvoice[] {
  if (typeof window === "undefined") {
    return [];
  }

  const raw = window.localStorage.getItem(STORAGE_KEY);
  if (!raw) {
    return [];
  }

  try {
    const parsed = JSON.parse(raw) as StoredInvoice[];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveInvoice(invoice: StoredInvoice) {
  if (typeof window === "undefined") {
    return;
  }

  const current = loadInvoices();
  window.localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify([invoice, ...current]),
  );
}

export function updateInvoice(updatedInvoice: StoredInvoice) {
  if (typeof window === "undefined") {
    return;
  }

  const current = loadInvoices();
  const next = current.map((invoice) =>
    invoice.id === updatedInvoice.id ? updatedInvoice : invoice,
  );

  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
}
