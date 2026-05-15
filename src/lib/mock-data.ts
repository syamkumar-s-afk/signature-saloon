import type { LucideIcon } from "lucide-react";
import {
  CreditCard,
  IndianRupee,
  LayoutGrid,
  LineChart,
  Scissors,
  Settings,
  ShieldCheck,
} from "lucide-react";

export type NavItem = {
  label: string;
  href: string;
  icon: LucideIcon;
};

export type BillCatalogItem = {
  id: string;
  name: string;
  category: string;
  price: number;
  type: "service" | "product";
  gst: number;
  staffOptions: string[];
};

export const navItems: NavItem[] = [
  { label: "Dashboard", href: "/dashboard", icon: LayoutGrid },
  { label: "Billing", href: "/billing", icon: Scissors },
  { label: "Services", href: "/services", icon: ShieldCheck },
  { label: "Invoices", href: "/invoices", icon: CreditCard },
  { label: "Payments", href: "/payments", icon: IndianRupee },
  { label: "Reports", href: "/reports", icon: LineChart },
  { label: "Settings", href: "/settings", icon: Settings },
];

export const statCards = [
  {
    label: "Today's sales",
    value: "Rs. 48,620",
    note: "+12.4% vs yesterday",
    icon: IndianRupee,
  },
  {
    label: "Pending balance",
    value: "Rs. 18,450",
    note: "7 open invoices",
    icon: CreditCard,
  },
  {
    label: "Today's invoices",
    value: "29 bills",
    note: "6 still partially paid",
    icon: Scissors,
  },
  {
    label: "Average bill value",
    value: "Rs. 1,676",
    note: "Steady over the last 7 days",
    icon: CreditCard,
  },
];

export const topServices = [
  { name: "Bridal Makeup", revenue: "Rs. 68,000", bookings: 6 },
  { name: "Hair Spa", revenue: "Rs. 21,400", bookings: 14 },
  { name: "Hydra Facial", revenue: "Rs. 18,250", bookings: 9 },
];

export const topStaff = [
  { name: "Priya", specialty: "Bridal", value: "Rs. 52,000" },
  { name: "Nivetha", specialty: "Skin", value: "Rs. 31,500" },
  { name: "Rahul", specialty: "Hair", value: "Rs. 24,900" },
];

export const recentInvoices = [
  {
    id: "SIGN/26-27/000184",
    customer: "Keerthana S",
    items: "Bridal trial + skincare",
    total: "Rs. 7,850",
    status: "Paid",
    balance: "Rs. 0",
    paymentMode: "UPI",
  },
  {
    id: "SIGN/26-27/000183",
    customer: "Walk-in",
    items: "Hair spa + haircut",
    total: "Rs. 1,740",
    status: "Partial",
    balance: "Rs. 540",
    paymentMode: "Cash",
  },
  {
    id: "SIGN/26-27/000182",
    customer: "Riyaz A",
    items: "Groom package",
    total: "Rs. 4,220",
    status: "Paid",
    balance: "Rs. 0",
    paymentMode: "Card",
  },
];

export const catalogItems: BillCatalogItem[] = [
  {
    id: "svc-bridal-trial",
    name: "Bridal Makeup Trial",
    category: "Bridal Makeup",
    price: 4200,
    type: "service",
    gst: 5,
    staffOptions: ["Priya", "Nivetha"],
  },
  {
    id: "svc-hydra-facial",
    name: "Hydra Facial",
    category: "Facial",
    price: 2250,
    type: "service",
    gst: 5,
    staffOptions: ["Nivetha", "Janani"],
  },
  {
    id: "svc-haircut",
    name: "Precision Haircut",
    category: "Hair",
    price: 650,
    type: "service",
    gst: 5,
    staffOptions: ["Rahul", "Siva"],
  },
];

export const services = [
  {
    id: "SER001",
    name: "Bridal Makeup",
    category: "Bridal Makeup",
    price: "Rs. 18,000",
    gst: "5%",
    commission: "12%",
    active: true,
  },
  {
    id: "SER002",
    name: "Hydra Facial",
    category: "Facial",
    price: "Rs. 2,250",
    gst: "5%",
    commission: "10%",
    active: true,
  },
  {
    id: "SER003",
    name: "Keratin Hair Spa",
    category: "Spa",
    price: "Rs. 2,800",
    gst: "5%",
    commission: "Fixed Rs. 250",
    active: false,
  },
];

export const paymentEntries = [
  {
    id: "PAY001",
    source: "Invoice SIGN/26-27/000183",
    mode: "Cash",
    amount: "Rs. 1,200",
    type: "Partial",
    reference: "Counter cash",
  },
  {
    id: "PAY002",
    source: "Invoice SIGN/26-27/000184",
    mode: "UPI",
    amount: "Rs. 8,000",
    type: "Settlement",
    reference: "UPI-236810",
  },
];

export const reportTabs = [
  "Daily Closing",
  "Monthly Sales",
  "GST Summary",
  "Staff Commission",
  "Outstanding Balances",
  "Service Sales",
] as const;

export const salonSettings = {
  name: "SIGNATURE UNISEX BRIDAL SALON",
  address: "KK Nagar, Madurai, Tamil Nadu",
  gstin: "33ABCDE1234F1Z5",
  phone: "+91 93604 28110",
  email: "signaturemadurai@example.com",
  invoicePrefix: "SIGN",
  defaultServiceGst: "5",
  upiId: "signature@upi",
};

export function formatRupees(value: number) {
  return `Rs. ${value.toLocaleString("en-IN")}`;
}
