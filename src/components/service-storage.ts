"use client";

import { formatRupees } from "@/lib/mock-data";

export type ServiceRecord = {
  id: string;
  name: string;
  category: string;
  price: number;
  gst: number;
  commission: string;
  active: boolean;
  staffOptions: string[];
};

const STORAGE_KEY = "signature-salon-services";

const defaultServices: ServiceRecord[] = [
  {
    id: "SER001",
    name: "Bridal Makeup",
    category: "Bridal Makeup",
    price: 18000,
    gst: 5,
    commission: "12%",
    active: true,
    staffOptions: ["Priya", "Nivetha"],
  },
  {
    id: "SER002",
    name: "Hydra Facial",
    category: "Facial",
    price: 2250,
    gst: 5,
    commission: "10%",
    active: true,
    staffOptions: ["Nivetha", "Janani"],
  },
  {
    id: "SER003",
    name: "Keratin Hair Spa",
    category: "Spa",
    price: 2800,
    gst: 5,
    commission: "Fixed Rs. 250",
    active: false,
    staffOptions: ["Rahul", "Siva"],
  },
];

export function loadServices(): ServiceRecord[] {
  if (typeof window === "undefined") {
    return defaultServices;
  }

  const raw = window.localStorage.getItem(STORAGE_KEY);
  if (!raw) {
    return defaultServices;
  }

  try {
    const parsed = JSON.parse(raw) as ServiceRecord[];
    return Array.isArray(parsed) && parsed.length > 0 ? parsed : defaultServices;
  } catch {
    return defaultServices;
  }
}

export function saveServices(services: ServiceRecord[]) {
  if (typeof window === "undefined") {
    return;
  }

  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(services));
}

export function getBillingCatalogFromServices(serviceList: ServiceRecord[]) {
  return serviceList
    .filter((service) => service.active)
    .map((service) => ({
      id: service.id,
      name: service.name,
      category: service.category,
      price: service.price,
      type: "service" as const,
      gst: service.gst,
      staffOptions: service.staffOptions,
    }));
}

export function getServiceCards(serviceList: ServiceRecord[]) {
  return serviceList.map((service) => ({
    ...service,
    priceLabel: formatRupees(service.price),
    gstLabel: `${service.gst}%`,
  }));
}
