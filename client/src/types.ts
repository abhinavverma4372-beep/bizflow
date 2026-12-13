export type NavTab =
  | "Dashboard"
  | "Inventory"
  | "Sales"
  | "Customers"
  | "Invoices"
  | "Suppliers"
  | "Purchase Orders"
  | "Expenses"
  | "Reports"
  | "Users"
  | "Audit Log"
  | "Settings";

export interface Product {
  id: number;
  sku: string;
  name: string;
  category: string;
  price: number;
  stock: number;
  reorderAt: number;
  supplier: string;
}

export interface Sale {
  id: string;
  customer: string;
  items: number;
  total: number;
  payment: "Card" | "UPI" | "Bank Transfer" | "Cash";
  status: "Completed" | "Pending" | "Cancelled";
  date: string;
}

export interface Customer {
  id: number;
  code: string;
  name: string;
  email: string;
  phone: string;
  segment: "Enterprise" | "Wholesale" | "Retail";
  status: "Active" | "Inactive";
  orders: number;
  spent: number;
  balance: number;
}

export interface Invoice {
  id: string;
  customer: string;
  amount: number;
  status: "Paid" | "Pending" | "Overdue";
  issued: string;
  due: string;
}

export interface Supplier {
  id: number;
  name: string;
  contact: string;
  email: string;
  phone: string;
  leadDays: number;
  activeSkus: number;
}

export interface PurchaseOrder {
  id: string;
  supplier: string;
  items: number;
  totalCost: number;
  status: "Received" | "In Transit" | "Ordered";
  date: string;
}

export interface Expense {
  id: number;
  category: string;
  vendor: string;
  amount: number;
  date: string;
  notes: string;
}

export interface TeamUser {
  id: number;
  name: string;
  email: string;
  role: "Admin" | "Manager" | "Analyst" | "Cashier";
  status: "Active" | "Inactive";
  lastActive: string;
}

export interface AuditEntry {
  id: number;
  actor: string;
  action: string;
  entity: string;
  details: string;
  timestamp: string;
}

export interface BusinessSettings {
  businessName: string;
  currency: string;
  taxRate: string;
  lowStockThreshold: number;
  emailAlerts: boolean;
}
