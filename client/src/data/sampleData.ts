import {
  AuditEntry,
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
  { month: "Jul", value: 162000 },
  { month: "Aug", value: 174500 },
  { month: "Sep", value: 186200 },
  { month: "Oct", value: 201400 },
  { month: "Nov", value: 221900 },
  { month: "Dec", value: 245830 },
];

export const INITIAL_PRODUCTS: Product[] = [
  { id: 1, sku: "BF-101", name: "Thermal POS Printer Pro", category: "Hardware", price: 189.0, stock: 42, reorderAt: 15, supplier: "Apex Electronics" },
  { id: 2, sku: "BF-102", name: "Wireless Barcode Scanner", category: "Hardware", price: 79.5, stock: 11, reorderAt: 15, supplier: "Apex Electronics" },
  { id: 3, sku: "BF-103", name: "Heavy-Duty Cash Drawer", category: "Hardware", price: 124.0, stock: 28, reorderAt: 10, supplier: "Metro Supply Co." },
  { id: 4, sku: "BF-104", name: "Thermal Paper Rolls (50-Pack)", category: "Consumables", price: 34.0, stock: 164, reorderAt: 30, supplier: "PaperCraft Ltd." },
  { id: 5, sku: "BF-105", name: "NFC Tap Terminal Dock", category: "Hardware", price: 149.0, stock: 0, reorderAt: 10, supplier: "PayTech Global" },
  { id: 6, sku: "BF-106", name: "Inventory Label Printer", category: "Hardware", price: 215.0, stock: 19, reorderAt: 12, supplier: "Metro Supply Co." },
  { id: 7, sku: "BF-107", name: "Adhesive Shipping Labels (1000)", category: "Consumables", price: 26.0, stock: 9, reorderAt: 20, supplier: "PaperCraft Ltd." },
];

export const INITIAL_SALES: Sale[] = [
  { id: "SL-9048", customer: "Northstar Retail", items: 12, total: 2480.0, payment: "Bank Transfer", status: "Completed", date: "2026-12-13" },
  { id: "SL-9047", customer: "Kiran General Store", items: 5, total: 642.5, payment: "UPI", status: "Completed", date: "2026-12-13" },
  { id: "SL-9046", customer: "Urban Mart Express", items: 18, total: 3910.0, payment: "Card", status: "Completed", date: "2026-12-12" },
  { id: "SL-9045", customer: "Vanguard Pharmacy", items: 4, total: 518.0, payment: "Card", status: "Completed", date: "2026-12-11" },
  { id: "SL-9044", customer: "BluePeak Cafe", items: 2, total: 159.0, payment: "Cash", status: "Refunded", date: "2026-12-10" },
];

export const INITIAL_CUSTOMERS: Customer[] = [
  { id: 1, name: "Northstar Retail", email: "ops@northstarretail.com", phone: "+91 98110 44210", segment: "Enterprise", orders: 29, spent: 48620 },
  { id: 2, name: "Urban Mart Express", email: "buying@urbanmart.io", phone: "+91 98204 71820", segment: "Wholesale", orders: 21, spent: 31450 },
  { id: 3, name: "Kiran General Store", email: "kiran.store@gmail.com", phone: "+91 97112 39011", segment: "Retail", orders: 14, spent: 9840 },
  { id: 4, name: "Vanguard Pharmacy", email: "accounts@vanguardrx.in", phone: "+91 99105 66230", segment: "Wholesale", orders: 17, spent: 19320 },
  { id: 5, name: "BluePeak Cafe", email: "hello@bluepeakcafe.com", phone: "+91 98730 12098", segment: "Retail", orders: 8, spent: 4120 },
];

export const INITIAL_INVOICES: Invoice[] = [
  { id: "INV-2041", customer: "Northstar Retail", amount: 2480.0, status: "Paid", issued: "2026-12-10", due: "2026-12-24" },
  { id: "INV-2040", customer: "Urban Mart Express", amount: 3910.0, status: "Pending", issued: "2026-12-09", due: "2026-12-23" },
  { id: "INV-2039", customer: "Vanguard Pharmacy", amount: 1450.0, status: "Overdue", issued: "2026-11-18", due: "2026-12-02" },
  { id: "INV-2038", customer: "Kiran General Store", amount: 642.5, status: "Paid", issued: "2026-12-06", due: "2026-12-20" },
];

export const INITIAL_SUPPLIERS: Supplier[] = [
  { id: 1, name: "Apex Electronics", contact: "Rohan Mehta", email: "rohan@apexelectronics.in", phone: "+91 98180 22019", leadDays: 4, activeSkus: 14 },
  { id: 2, name: "Metro Supply Co.", contact: "Priya Nair", email: "priya@metrosupply.co", phone: "+91 98450 91823", leadDays: 6, activeSkus: 9 },
  { id: 3, name: "PaperCraft Ltd.", contact: "Vikram Sethi", email: "orders@papercraft.in", phone: "+91 99114 77012", leadDays: 2, activeSkus: 18 },
  { id: 4, name: "PayTech Global", contact: "Elena Vance", email: "elena@paytechglobal.com", phone: "+1 415 890 2214", leadDays: 8, activeSkus: 6 },
];

export const INITIAL_POS: PurchaseOrder[] = [
  { id: "PO-412", supplier: "Apex Electronics", items: 45, totalCost: 4280.0, status: "In Transit", date: "2026-12-12" },
  { id: "PO-411", supplier: "PaperCraft Ltd.", items: 200, totalCost: 1640.0, status: "Ordered", date: "2026-12-11" },
  { id: "PO-410", supplier: "Metro Supply Co.", items: 30, totalCost: 3720.0, status: "Received", date: "2026-12-08" },
];

export const INITIAL_EXPENSES: Expense[] = [
  { id: 1, category: "Cloud & Hosting", vendor: "AWS / Vercel", amount: 280.0, date: "2026-12-12", notes: "Production API & database clusters" },
  { id: 2, category: "Logistics", vendor: "Delhivery Freight", amount: 640.0, date: "2026-12-10", notes: "Regional warehouse dispatch" },
  { id: 3, category: "Warehouse Rent", vendor: "Indus Logistics Park", amount: 2400.0, date: "2026-12-01", notes: "December storage bay lease" },
  { id: 4, category: "Utilities", vendor: "GridPower Corp", amount: 315.0, date: "2026-12-03", notes: "Office & packing station" },
];

export const INITIAL_USERS: TeamUser[] = [
  { id: 1, name: "Abhinav Verma", email: "abhinavverma4372@gmail.com", role: "Admin", status: "Active", lastActive: "Just now" },
  { id: 2, name: "Ananya Sharma", email: "ananya@bizflow.app", role: "Manager", status: "Active", lastActive: "14m ago" },
  { id: 3, name: "Kabir Singh", email: "kabir@bizflow.app", role: "Analyst", status: "Active", lastActive: "2h ago" },
  { id: 4, name: "Neha Gupta", email: "neha@bizflow.app", role: "Cashier", status: "Inactive", lastActive: "3d ago" },
];

export const INITIAL_AUDIT_LOGS: AuditEntry[] = [
  { id: 1, actor: "Abhinav Verma", action: "RECORD_SALE", entity: "Sale #SL-9048", details: "Completed order for Northstar Retail ($2,480.00)", timestamp: "2026-12-13 16:40" },
  { id: 2, actor: "Ananya Sharma", action: "CREATE_PO", entity: "PO #PO-412", details: "Ordered 45 units from Apex Electronics", timestamp: "2026-12-12 14:15" },
  { id: 3, actor: "System", action: "LOW_STOCK_ALERT", entity: "Product BF-102", details: "Wireless Barcode Scanner fell below reorder threshold (11 left)", timestamp: "2026-12-12 11:05" },
  { id: 4, actor: "Kabir Singh", action: "EXPORT_REPORT", entity: "Monthly Sales", details: "Generated Q4 revenue breakdown CSV", timestamp: "2026-12-11 18:22" },
];
