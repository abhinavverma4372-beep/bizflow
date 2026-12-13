import {
  AuditEntry,
  BusinessSettings,
  Customer,
  Expense,
  Invoice,
  Product,
  PurchaseOrder,
  Sale,
  Supplier,
  TeamUser,
} from "../types";

export const MONTHLY_SALES_SERIES = [
  { month: "Jan", value: 162000 },
  { month: "Feb", value: 174500 },
  { month: "Mar", value: 186200 },
  { month: "Apr", value: 201400 },
  { month: "May", value: 221900 },
  { month: "Jun", value: 245830 },
];

export const INITIAL_PRODUCTS: Product[] = [
  { id: 1, sku: "BF-006", name: "24-inch LED Monitor", category: "Accessories", price: 15800.0, stock: 22, reorderAt: 10, supplier: "Apex Electronics" },
  { id: 2, sku: "BF-005", name: "Ergonomic Office Chair", category: "Furniture", price: 12500.0, stock: 4, reorderAt: 10, supplier: "Metro Supply Co." },
  { id: 3, sku: "BF-004", name: "8-Port Network Switch", category: "Networking", price: 3200.0, stock: 14, reorderAt: 10, supplier: "Apex Electronics" },
  { id: 4, sku: "BF-003", name: "USB Flash Disk 64GB", category: "Storage", price: 1500.0, stock: 0, reorderAt: 10, supplier: "PayTech Global" },
  { id: 5, sku: "BF-002", name: "Wireless Mouse", category: "Accessories", price: 1200.0, stock: 6, reorderAt: 10, supplier: "Apex Electronics" },
  { id: 6, sku: "BF-001", name: "LaserJet Toner Cartridge", category: "Printer Accessories", price: 4500.0, stock: 18, reorderAt: 10, supplier: "PaperCraft Ltd." },
];

export const INITIAL_SALES: Sale[] = [
  { id: "SL-2026-1005", customer: "Walk-in Customer", items: 3, total: 14500.0, payment: "Cash", status: "Cancelled", date: "2026-12-05" },
  { id: "SL-2026-1004", customer: "Aarav Sharma", items: 2, total: 3712.0, payment: "Bank Transfer", status: "Pending", date: "2026-12-10" },
  { id: "SL-2026-1003", customer: "Priya Nair", items: 1, total: 1392.0, payment: "Cash", status: "Completed", date: "2026-12-09" },
  { id: "SL-2026-1002", customer: "Rohan Verma", items: 4, total: 17748.0, payment: "Card", status: "Completed", date: "2026-12-11" },
  { id: "SL-2026-1001", customer: "Vikram Mehta", items: 2, total: 10440.0, payment: "UPI", status: "Completed", date: "2026-12-13" },
];

export const INITIAL_CUSTOMERS: Customer[] = [
  { id: 1, code: "CUS-1001", name: "Vikram Mehta", email: "vikram.mehta@example.com", phone: "+91 98110 45678", segment: "Enterprise", status: "Active", orders: 18, spent: 154250.0, balance: 0 },
  { id: 2, code: "CUS-1002", name: "Priya Nair", email: "priya.nair@example.com", phone: "+91 98204 11222", segment: "Wholesale", status: "Active", orders: 11, spent: 58900.0, balance: 4200 },
  { id: 3, code: "CUS-1003", name: "Rohan Verma", email: "rohan.verma@example.com", phone: "+91 97112 73933", segment: "Enterprise", status: "Active", orders: 24, spent: 242750.0, balance: 8500 },
  { id: 4, code: "CUS-1004", name: "Ananya Kapoor", email: "ananya.k@example.com", phone: "+91 99105 33444", segment: "Retail", status: "Inactive", orders: 4, spent: 21000.0, balance: 0 },
  { id: 5, code: "CUS-1005", name: "Aarav Sharma", email: "aarav.sharma@example.com", phone: "+91 98730 44666", segment: "Wholesale", status: "Active", orders: 15, spent: 118400.0, balance: 4000 },
];

export const INITIAL_INVOICES: Invoice[] = [
  { id: "SL-2026-1001", customer: "Vikram Mehta", amount: 10440.0, status: "Paid", issued: "2026-12-13", due: "2026-12-27" },
  { id: "SL-2026-1002", customer: "Rohan Verma", amount: 17748.0, status: "Pending", issued: "2026-12-11", due: "2026-12-25" },
  { id: "SL-2026-1003", customer: "Priya Nair", amount: 1392.0, status: "Paid", issued: "2026-12-09", due: "2026-12-23" },
  { id: "SL-2026-1004", customer: "Aarav Sharma", amount: 3712.0, status: "Pending", issued: "2026-12-10", due: "2026-12-24" },
  { id: "SL-2026-1005", customer: "Walk-in Customer", amount: 14500.0, status: "Overdue", issued: "2026-12-05", due: "2026-12-12" },
];

export const INITIAL_SUPPLIERS: Supplier[] = [
  { id: 1, name: "Apex Electronics", contact: "Rohan Mehta", email: "rohan@apexelectronics.in", phone: "+91 98180 22019", leadDays: 4, activeSkus: 14 },
  { id: 2, name: "Metro Supply Co.", contact: "Priya Nair", email: "priya@metrosupply.co", phone: "+91 98450 91823", leadDays: 6, activeSkus: 9 },
  { id: 3, name: "PaperCraft Ltd.", contact: "Vikram Sethi", email: "orders@papercraft.in", phone: "+91 99114 77012", leadDays: 2, activeSkus: 18 },
  { id: 4, name: "PayTech Global", contact: "Elena Vance", email: "elena@paytechglobal.com", phone: "+1 415 890 2214", leadDays: 8, activeSkus: 6 },
];

export const INITIAL_POS: PurchaseOrder[] = [
  { id: "PO-412", supplier: "Apex Electronics", items: 45, totalCost: 42800.0, status: "In Transit", date: "2026-12-12" },
  { id: "PO-411", supplier: "PaperCraft Ltd.", items: 200, totalCost: 16400.0, status: "Ordered", date: "2026-12-11" },
  { id: "PO-410", supplier: "Metro Supply Co.", items: 30, totalCost: 37200.0, status: "Received", date: "2026-12-08" },
];

export const INITIAL_EXPENSES: Expense[] = [
  { id: 1, category: "Cloud & Hosting", vendor: "AWS / Vercel", amount: 2800.0, date: "2026-12-12", notes: "Production API & database clusters" },
  { id: 2, category: "Logistics", vendor: "Delhivery Freight", amount: 6400.0, date: "2026-12-10", notes: "Regional warehouse dispatch" },
  { id: 3, category: "Warehouse Rent", vendor: "Indus Logistics Park", amount: 24000.0, date: "2026-12-01", notes: "December storage bay lease" },
  { id: 4, category: "Utilities", vendor: "GridPower Corp", amount: 3150.0, date: "2026-12-03", notes: "Office & packing station" },
];

export const INITIAL_USERS: TeamUser[] = [
  { id: 1, name: "Abhinav Verma", email: "abhinavverma4372@gmail.com", role: "Admin", status: "Active", lastActive: "Just now" },
  { id: 2, name: "Ananya Sharma", email: "ananya@bizflow.app", role: "Manager", status: "Active", lastActive: "14m ago" },
  { id: 3, name: "Kabir Singh", email: "kabir@bizflow.app", role: "Analyst", status: "Active", lastActive: "2h ago" },
  { id: 4, name: "Neha Gupta", email: "neha@bizflow.app", role: "Cashier", status: "Inactive", lastActive: "3d ago" },
];

export const INITIAL_AUDIT_LOGS: AuditEntry[] = [
  { id: 1, actor: "Abhinav Verma", action: "RECORD_SALE", entity: "Sale #SL-2026-1001", details: "Completed order for Vikram Mehta (INR 10,440)", timestamp: "2026-12-13 16:40" },
  { id: 2, actor: "Ananya Sharma", action: "CREATE_PO", entity: "PO #PO-412", details: "Ordered 45 units from Apex Electronics", timestamp: "2026-12-12 14:15" },
  { id: 3, actor: "System", action: "LOW_STOCK_ALERT", entity: "Product BF-002", details: "Wireless Mouse fell below reorder threshold (6 left)", timestamp: "2026-12-12 11:05" },
  { id: 4, actor: "Kabir Singh", action: "EXPORT_REPORT", entity: "Monthly Sales", details: "Generated Q4 revenue breakdown CSV", timestamp: "2026-12-11 18:22" },
];

export const INITIAL_SETTINGS: BusinessSettings = {
  businessName: "BizFlow",
  currency: "INR",
  taxRate: "18",
  lowStockThreshold: 10,
  emailAlerts: true,
};
