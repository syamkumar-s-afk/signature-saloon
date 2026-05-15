"use client";

import { useState } from "react";
import { reportTabs } from "@/lib/mock-data";

const reportRows: Record<(typeof reportTabs)[number], Array<Record<string, string>>> = {
  "Daily Closing": [
    { Metric: "Sales", Value: "Rs. 48,620" },
    { Metric: "Cash", Value: "Rs. 12,400" },
    { Metric: "UPI", Value: "Rs. 24,820" },
  ],
  "Monthly Sales": [
    { Month: "April", Sales: "Rs. 8,42,000" },
    { Month: "March", Sales: "Rs. 7,86,500" },
  ],
  "GST Summary": [
    { Type: "CGST", Amount: "Rs. 12,880" },
    { Type: "SGST", Amount: "Rs. 12,880" },
    { Type: "IGST", Amount: "Rs. 0" },
  ],
  "Staff Commission": [
    { Staff: "Priya", Commission: "Rs. 8,600" },
    { Staff: "Nivetha", Commission: "Rs. 5,250" },
  ],
  "Outstanding Balances": [
    { Customer: "Ananya Raj", Balance: "Rs. 10,000" },
    { Customer: "Walk-in 183", Balance: "Rs. 540" },
  ],
  "Service Sales": [
    { Service: "Bridal Makeup", Revenue: "Rs. 68,000" },
    { Service: "Hair Spa", Revenue: "Rs. 21,400" },
  ],
};

export default function ReportsPage() {
  const [activeTab, setActiveTab] =
    useState<(typeof reportTabs)[number]>("Daily Closing");
  const [exported, setExported] = useState("");
  const rows = reportRows[activeTab];
  const headers = Object.keys(rows[0] ?? {});

  const exportCsv = () => {
    const csv = [
      headers.join(","),
      ...rows.map((row) => headers.map((header) => row[header]).join(",")),
    ].join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `${activeTab.toLowerCase().replaceAll(" ", "-")}.csv`;
    link.click();
    URL.revokeObjectURL(url);
    setExported(`${activeTab} exported as CSV.`);
  };

  return (
    <div className="space-y-6">
      <section className="soft-panel rounded-[32px] p-5 md:p-6">
        <div className="flex flex-wrap gap-3">
          {reportTabs.map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setActiveTab(tab)}
              className={activeTab === tab ? "btn-primary" : "btn-secondary"}
            >
              {tab}
            </button>
          ))}
        </div>
      </section>

      <section className="soft-panel rounded-[32px] p-5 md:p-6">
        <div className="mb-6 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-xs uppercase tracking-[0.28em] text-[var(--muted)]">
              Active Report
            </p>
            <h2 className="section-title mt-1 text-3xl">{activeTab}</h2>
          </div>
          <button type="button" onClick={exportCsv} className="btn-primary">
            Export CSV
          </button>
        </div>
        <div className="overflow-hidden rounded-[28px] border border-[var(--line)] bg-white">
          <div
            className="grid gap-3 border-b border-[var(--line)] px-4 py-3 text-xs uppercase tracking-[0.22em] text-[var(--muted)]"
            style={{ gridTemplateColumns: `repeat(${headers.length}, minmax(0, 1fr))` }}
          >
            {headers.map((header) => (
              <span key={header}>{header}</span>
            ))}
          </div>
          {rows.map((row, rowIndex) => (
            <div
              key={`${activeTab}-${rowIndex}`}
              className="grid gap-3 border-b border-[var(--line)] px-4 py-4 text-sm last:border-b-0"
              style={{ gridTemplateColumns: `repeat(${headers.length}, minmax(0, 1fr))` }}
            >
              {headers.map((header) => (
                <span key={header}>{row[header]}</span>
              ))}
            </div>
          ))}
        </div>
        {exported ? (
          <p className="mt-4 text-sm text-[var(--accent-deep)]">{exported}</p>
        ) : null}
      </section>
    </div>
  );
}
