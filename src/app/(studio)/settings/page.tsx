"use client";

import { useState } from "react";
import { salonSettings } from "@/lib/mock-data";

export default function SettingsPage() {
  const [settings, setSettings] = useState(salonSettings);
  const [saved, setSaved] = useState(false);

  const updateField = (key: keyof typeof salonSettings, value: string) => {
    setSettings((current) => ({ ...current, [key]: value }));
    setSaved(false);
  };

  return (
    <div className="soft-panel rounded-[32px] p-5 md:p-6">
      <div className="grid gap-4 md:grid-cols-2">
        <label className="field">
          <span className="field-label">Salon name</span>
          <input value={settings.name} onChange={(event) => updateField("name", event.target.value)} className="field-input" />
        </label>
        <label className="field">
          <span className="field-label">Phone</span>
          <input value={settings.phone} onChange={(event) => updateField("phone", event.target.value)} className="field-input" />
        </label>
        <label className="field md:col-span-2">
          <span className="field-label">Address</span>
          <input value={settings.address} onChange={(event) => updateField("address", event.target.value)} className="field-input" />
        </label>
        <label className="field">
          <span className="field-label">GSTIN</span>
          <input value={settings.gstin} onChange={(event) => updateField("gstin", event.target.value)} className="field-input" />
        </label>
        <label className="field">
          <span className="field-label">Email</span>
          <input value={settings.email} onChange={(event) => updateField("email", event.target.value)} className="field-input" />
        </label>
        <label className="field">
          <span className="field-label">Invoice prefix</span>
          <input value={settings.invoicePrefix} onChange={(event) => updateField("invoicePrefix", event.target.value)} className="field-input" />
        </label>
        <label className="field">
          <span className="field-label">Default service GST</span>
          <input value={settings.defaultServiceGst} onChange={(event) => updateField("defaultServiceGst", event.target.value)} className="field-input" />
        </label>
        <label className="field md:col-span-2">
          <span className="field-label">UPI ID</span>
          <input value={settings.upiId} onChange={(event) => updateField("upiId", event.target.value)} className="field-input" />
        </label>
      </div>

      <div className="mt-6 flex items-center gap-4">
        <button type="button" onClick={() => setSaved(true)} className="btn-primary">
          Save settings
        </button>
        {saved ? <p className="text-sm text-[var(--success)]">Settings saved locally.</p> : null}
      </div>
    </div>
  );
}
