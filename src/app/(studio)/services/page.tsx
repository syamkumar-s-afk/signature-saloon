"use client";

import { useEffect, useState } from "react";
import {
  getServiceCards,
  loadServices,
  saveServices,
  type ServiceRecord,
} from "@/components/service-storage";
import { StatusPill } from "@/components/status-pill";

const initialForm = {
  name: "",
  category: "",
  price: "",
  gst: "5",
  commission: "",
  staffOptions: "",
};

type ServiceForm = typeof initialForm;

function toFormValues(service: ServiceRecord): ServiceForm {
  return {
    name: service.name,
    category: service.category,
    price: String(service.price),
    gst: String(service.gst),
    commission: service.commission === "Not set" ? "" : service.commission,
    staffOptions: service.staffOptions.join(", "),
  };
}

export default function ServicesPage() {
  const [serviceList, setServiceList] = useState<ServiceRecord[]>(() =>
    loadServices(),
  );
  const [form, setForm] = useState(initialForm);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editingForm, setEditingForm] = useState<ServiceForm>(initialForm);
  const [notice, setNotice] = useState("");

  useEffect(() => {
    saveServices(serviceList);
  }, [serviceList]);

  const toggleService = (id: string) => {
    setServiceList((current) =>
      current.map((service) =>
        service.id === id ? { ...service, active: !service.active } : service,
      ),
    );
    setNotice("Service status updated.");
  };

  const addService = () => {
    if (!form.name.trim() || !form.price.trim()) {
      setNotice("Only service name and price are required.");
      return;
    }

    const nextService: ServiceRecord = {
      id: `SER${String(serviceList.length + 1).padStart(3, "0")}`,
      name: form.name.trim(),
      category: form.category.trim() || "General",
      price: Number(form.price),
      gst: Number(form.gst) || 5,
      commission: form.commission.trim() || "Not set",
      active: true,
      staffOptions: form.staffOptions
        .split(",")
        .map((value) => value.trim())
        .filter(Boolean),
    };

    setServiceList((current) => [nextService, ...current]);
    setForm(initialForm);
    setNotice(`${nextService.name} added. It is now available in Billing.`);
  };

  const startEditing = (service: ServiceRecord) => {
    setEditingId(service.id);
    setEditingForm(toFormValues(service));
    setNotice("");
  };

  const cancelEditing = () => {
    setEditingId(null);
    setEditingForm(initialForm);
  };

  const saveEditedService = (id: string) => {
    if (!editingForm.name.trim() || !editingForm.price.trim()) {
      setNotice("Only service name and price are required.");
      return;
    }

    setServiceList((current) =>
      current.map((service) =>
        service.id === id
          ? {
              ...service,
              name: editingForm.name.trim(),
              category: editingForm.category.trim() || "General",
              price: Number(editingForm.price),
              gst: Number(editingForm.gst) || 5,
              commission: editingForm.commission.trim() || "Not set",
              staffOptions: editingForm.staffOptions
                .split(",")
                .map((value) => value.trim())
                .filter(Boolean),
            }
          : service,
      ),
    );
    setEditingId(null);
    setEditingForm(initialForm);
    setNotice("Service updated.");
  };

  const serviceCards = getServiceCards(serviceList);

  return (
    <div className="space-y-6">
      <section className="soft-panel rounded-[32px] p-5 md:p-6">
        <h2 className="section-title text-3xl">Add a new service</h2>
        <div className="mt-5 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          <input
            value={form.name}
            onChange={(event) =>
              setForm((current) => ({ ...current, name: event.target.value }))
            }
            placeholder="Service name"
            className="field-input"
          />
          <input
            value={form.category}
            onChange={(event) =>
              setForm((current) => ({ ...current, category: event.target.value }))
            }
            placeholder="Category (optional)"
            className="field-input"
          />
          <input
            value={form.price}
            onChange={(event) =>
              setForm((current) => ({ ...current, price: event.target.value }))
            }
            placeholder="Price"
            type="number"
            className="field-input"
          />
          <input
            value={form.gst}
            onChange={(event) =>
              setForm((current) => ({ ...current, gst: event.target.value }))
            }
            placeholder="GST % (optional)"
            type="number"
            className="field-input"
          />
          <input
            value={form.commission}
            onChange={(event) =>
              setForm((current) => ({ ...current, commission: event.target.value }))
            }
            placeholder="Commission (optional)"
            className="field-input"
          />
          <input
            value={form.staffOptions}
            onChange={(event) =>
              setForm((current) => ({
                ...current,
                staffOptions: event.target.value,
              }))
            }
            placeholder="Staff names separated by commas (optional)"
            className="field-input"
          />
        </div>
        <button type="button" onClick={addService} className="btn-primary mt-5">
          Save Service
        </button>
        {notice ? (
          <p className="mt-4 text-sm text-[var(--accent-deep)]">{notice}</p>
        ) : null}
      </section>

      <div className="grid gap-4">
        {serviceCards.map((service) => {
          const isEditing = editingId === service.id;

          return (
            <article
              key={service.id}
              className="soft-panel rounded-[28px] p-5 md:p-6"
            >
              <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                <div>
                  <p className="text-lg font-semibold">{service.name}</p>
                  <p className="mt-1 text-sm text-[var(--muted)]">
                    {service.category}
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-3">
                  <StatusPill tone={service.active ? "paid" : "danger"}>
                    {service.active ? "Active" : "Inactive"}
                  </StatusPill>
                  <button
                    type="button"
                    onClick={() => toggleService(service.id)}
                    className="btn-secondary"
                  >
                    {service.active ? "Disable" : "Enable"}
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      isEditing ? saveEditedService(service.id) : startEditing(service)
                    }
                    className="btn-secondary"
                  >
                    {isEditing ? "Save Changes" : "Edit"}
                  </button>
                  {isEditing ? (
                    <button
                      type="button"
                      onClick={cancelEditing}
                      className="btn-secondary"
                    >
                      Cancel
                    </button>
                  ) : null}
                </div>
              </div>

              {isEditing ? (
                <div className="mt-5 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
                  <input
                    value={editingForm.name}
                    onChange={(event) =>
                      setEditingForm((current) => ({
                        ...current,
                        name: event.target.value,
                      }))
                    }
                    placeholder="Service name"
                    className="field-input"
                  />
                  <input
                    value={editingForm.category}
                    onChange={(event) =>
                      setEditingForm((current) => ({
                        ...current,
                        category: event.target.value,
                      }))
                    }
                    placeholder="Category"
                    className="field-input"
                  />
                  <input
                    value={editingForm.price}
                    onChange={(event) =>
                      setEditingForm((current) => ({
                        ...current,
                        price: event.target.value,
                      }))
                    }
                    type="number"
                    placeholder="Price"
                    className="field-input"
                  />
                  <input
                    value={editingForm.gst}
                    onChange={(event) =>
                      setEditingForm((current) => ({
                        ...current,
                        gst: event.target.value,
                      }))
                    }
                    type="number"
                    placeholder="GST %"
                    className="field-input"
                  />
                  <input
                    value={editingForm.commission}
                    onChange={(event) =>
                      setEditingForm((current) => ({
                        ...current,
                        commission: event.target.value,
                      }))
                    }
                    placeholder="Commission"
                    className="field-input"
                  />
                  <input
                    value={editingForm.staffOptions}
                    onChange={(event) =>
                      setEditingForm((current) => ({
                        ...current,
                        staffOptions: event.target.value,
                      }))
                    }
                    placeholder="Staff names separated by commas"
                    className="field-input"
                  />
                </div>
              ) : (
                <div className="mt-5 grid gap-3 md:grid-cols-3">
                  <div className="rounded-2xl bg-white p-4">
                    <p className="text-sm text-[var(--muted)]">Price</p>
                    <p className="mt-1 font-semibold">{service.priceLabel}</p>
                  </div>
                  <div className="rounded-2xl bg-white p-4">
                    <p className="text-sm text-[var(--muted)]">GST</p>
                    <p className="mt-1 font-semibold">{service.gstLabel}</p>
                  </div>
                  <div className="rounded-2xl bg-white p-4">
                    <p className="text-sm text-[var(--muted)]">Commission</p>
                    <p className="mt-1 font-semibold">{service.commission}</p>
                  </div>
                </div>
              )}
            </article>
          );
        })}
      </div>
    </div>
  );
}
