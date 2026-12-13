import { useState } from "react";
import {
  AlertTriangle,
  BarChart3,
  Bell,
  Box,
  ClipboardList,
  DollarSign,
  FileText,
  FlaskConical,
  History,
  LayoutGrid,
  Settings as SettingsIcon,
  ShoppingCart,
  TrendingDown,
  TrendingUp,
  Truck,
  UserCog,
  UserPlus,
  Users,
} from "lucide-react";
import { LoginScreen } from "./components/LoginScreen";
import { MonthlySalesChart } from "./components/MonthlySalesChart";
import { SectionViews } from "./components/SectionViews";
import {
  INITIAL_AUDIT_LOGS,
  INITIAL_CUSTOMERS,
  INITIAL_EXPENSES,
  INITIAL_INVOICES,
  INITIAL_POS,
  INITIAL_PRODUCTS,
  INITIAL_SALES,
  INITIAL_SETTINGS,
  INITIAL_SUPPLIERS,
  INITIAL_USERS,
} from "./data/sampleData";
import { BusinessSettings, Customer, Expense, NavTab, Product, PurchaseOrder, Sale } from "./types";

const NAV_ITEMS: { label: NavTab; icon: typeof LayoutGrid }[] = [
  { label: "Dashboard", icon: LayoutGrid },
  { label: "Inventory", icon: Box },
  { label: "Sales", icon: ShoppingCart },
  { label: "Customers", icon: Users },
  { label: "Invoices", icon: FileText },
  { label: "Suppliers", icon: Truck },
  { label: "Purchase Orders", icon: ClipboardList },
  { label: "Expenses", icon: DollarSign },
  { label: "Reports", icon: BarChart3 },
  { label: "Users", icon: UserCog },
  { label: "Audit Log", icon: History },
  { label: "Settings", icon: SettingsIcon },
];

export function App() {
  const [mode, setMode] = useState<"login" | "demo" | "auth">(() => {
    const params = new URLSearchParams(window.location.search);
    return params.get("demo") === "1" ? "demo" : "login";
  });
  const [activeTab, setActiveTab] = useState<NavTab>("Dashboard");
  const [showNotifs, setShowNotifs] = useState(false);
  const [quickModal, setQuickModal] = useState<"product" | "sale" | "customer" | null>(null);

  const [products, setProducts] = useState(INITIAL_PRODUCTS);
  const [sales, setSales] = useState(INITIAL_SALES);
  const [customers, setCustomers] = useState(INITIAL_CUSTOMERS);
  const [invoices, setInvoices] = useState(INITIAL_INVOICES);
  const [suppliers] = useState(INITIAL_SUPPLIERS);
  const [purchaseOrders, setPurchaseOrders] = useState(INITIAL_POS);
  const [expenses, setExpenses] = useState(INITIAL_EXPENSES);
  const [users, setUsers] = useState(INITIAL_USERS);
  const [auditLogs, setAuditLogs] = useState(INITIAL_AUDIT_LOGS);
  const [settings, setSettings] = useState<BusinessSettings>(INITIAL_SETTINGS);

  function appendAudit(action: string, entity: string, details: string) {
    const ts = new Date().toISOString().slice(0, 16).replace("T", " ");
    setAuditLogs((prev) => [
      { id: prev.length + 1, actor: "Demo User", action, entity, details, timestamp: ts },
      ...prev,
    ]);
  }

  function resetDemoState() {
    setProducts(INITIAL_PRODUCTS);
    setSales(INITIAL_SALES);
    setCustomers(INITIAL_CUSTOMERS);
    setInvoices(INITIAL_INVOICES);
    setPurchaseOrders(INITIAL_POS);
    setExpenses(INITIAL_EXPENSES);
    setUsers(INITIAL_USERS);
    setAuditLogs(INITIAL_AUDIT_LOGS);
    setSettings(INITIAL_SETTINGS);
    setQuickModal(null);
    setActiveTab("Dashboard");
  }

  if (mode === "login") {
    return (
      <LoginScreen
        onEnterDemo={() => {
          resetDemoState();
          setMode("demo");
        }}
        onLogin={() => setMode("auth")}
      />
    );
  }

  const currency = settings.currency;
  const addedRevenue = sales.slice(0, Math.max(0, sales.length - INITIAL_SALES.length)).reduce((s, x) => s + x.total, 0);
  const baseRevenue = 245830.0 + addedRevenue;
  const totalSalesCount = 1284 + (sales.length - INITIAL_SALES.length);
  const totalProductsCount = 842 + (products.length - INITIAL_PRODUCTS.length);
  const totalCustomersCount = 367 + (customers.length - INITIAL_CUSTOMERS.length);
  const lowStockList = products.filter((p) => p.stock <= p.reorderAt).slice(0, 3);

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="sidebar-brand">
          <div className="sidebar-brand-code">BF</div>
          <div className="sidebar-brand-name">{settings.businessName}</div>
        </div>
        <nav className="nav-list">
          {NAV_ITEMS.map(({ label, icon: Icon }) => (
            <button
              key={label}
              className={`nav-item ${activeTab === label ? "active" : ""}`}
              onClick={() => {
                setQuickModal(null);
                setActiveTab(label);
              }}
            >
              <Icon size={16} />
              <span>{label}</span>
            </button>
          ))}
        </nav>
      </aside>

      <div className="main-column">
        <header className="topbar">
          <div className="topbar-title">{settings.businessName}</div>
          <div className="topbar-actions">
            <button className="icon-btn" onClick={() => setShowNotifs((v) => !v)} aria-label="Notifications">
              <Bell size={18} />
              <span className="notif-badge">2</span>
            </button>
            <div className="avatar">{mode === "demo" ? "D" : "A"}</div>
            {showNotifs && (
              <div className="notif-popover">
                <div style={{ fontWeight: 700, marginBottom: 8, fontSize: 13 }}>Notifications</div>
                <div style={{ fontSize: 12.5, color: "#cbd5e1", marginBottom: 8 }}>
                  • <b>Low stock:</b> {lowStockList[0]?.name || "Wireless Mouse"} ({lowStockList[0]?.stock ?? 6} left)
                </div>
                <div style={{ fontSize: 12.5, color: "#cbd5e1" }}>
                  • <b>Overdue invoice:</b> SL-2026-1005 ({currency} 14,500)
                </div>
              </div>
            )}
          </div>
        </header>

        {mode === "demo" && (
          <div className="demo-banner">
            <span style={{ display: "inline-flex", alignItems: "center", gap: 8 }}>
              <FlaskConical size={15} />
              <b>Live Demo Mode</b> — you are exploring with sample data. Nothing you do here is saved.
            </span>
            <button
              className="btn-exit-demo"
              onClick={() => {
                resetDemoState();
                setMode("login");
              }}
            >
              Exit Demo
            </button>
          </div>
        )}

        <main className="content">
          {activeTab === "Dashboard" ? (
            <>
              <div className="page-header">
                <h1 className="page-title">Dashboard</h1>
                <p className="page-subtitle">Welcome back! Here&apos;s an overview of your business.</p>
              </div>

              <div className="kpi-grid">
                <div className="kpi-card">
                  <div className="kpi-top">
                    <span>Revenue</span>
                    <TrendingUp size={16} color="#22c55e" />
                  </div>
                  <div className="kpi-value">
                    {currency} {baseRevenue.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                  </div>
                  <span className="pill pill-green">+12%</span>
                </div>

                <div className="kpi-card">
                  <div className="kpi-top">
                    <span>Sales</span>
                    <TrendingUp size={16} color="#22c55e" />
                  </div>
                  <div className="kpi-value">{totalSalesCount.toLocaleString()}</div>
                  <span className="pill pill-green">+8%</span>
                </div>

                <div className="kpi-card">
                  <div className="kpi-top">
                    <span>Products</span>
                    <TrendingDown size={16} color="#ef4444" />
                  </div>
                  <div className="kpi-value">{totalProductsCount.toLocaleString()}</div>
                  <span className="pill pill-red">-3%</span>
                </div>

                <div className="kpi-card">
                  <div className="kpi-top">
                    <span>Customers</span>
                    <TrendingUp size={16} color="#22c55e" />
                  </div>
                  <div className="kpi-value">{totalCustomersCount.toLocaleString()}</div>
                  <span className="pill pill-green">+21%</span>
                </div>
              </div>

              <MonthlySalesChart currencyLabel={currency} />

              <div className="dashboard-bottom-grid">
                <div className="panel" style={{ marginBottom: 0 }}>
                  <div className="panel-header">
                    <h2 className="panel-title">Recent Transactions</h2>
                    <button className="link-teal" onClick={() => setActiveTab("Sales")}>View All</button>
                  </div>
                  <table className="data-table">
                    <thead>
                      <tr>
                        <th>Invoice</th>
                        <th>Customer</th>
                        <th>Amount</th>
                        <th>Status</th>
                      </tr>
                    </thead>
                    <tbody>
                      {invoices.slice(0, 5).map((inv) => {
                        const cls = inv.status === "Paid" ? "pill-green" : inv.status === "Overdue" ? "pill-red" : "pill-amber";
                        const label = inv.status === "Overdue" ? "Failed" : inv.status;
                        return (
                          <tr key={inv.id}>
                            <td>{inv.id}</td>
                            <td>{inv.customer}</td>
                            <td>{currency} {inv.amount.toLocaleString()}</td>
                            <td><span className={`pill ${cls}`}>{label}</span></td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>

                <div className="side-stack">
                  <div className="panel" style={{ marginBottom: 0 }}>
                    <div className="panel-header">
                      <h2 className="panel-title">Low Stock Products</h2>
                      <button className="link-teal" onClick={() => setActiveTab("Inventory")}>View All</button>
                    </div>
                    {lowStockList.map((item) => {
                      const pct = Math.min(100, Math.round((item.stock / Math.max(1, item.reorderAt)) * 100));
                      return (
                        <div className="low-stock-item" key={item.id}>
                          <div className="low-stock-row">
                            <div>
                              <div style={{ fontSize: 13.5, fontWeight: 600 }}>{item.name}</div>
                              <div style={{ fontSize: 11.5, color: "#94a3b8" }}>{item.stock} items remaining</div>
                            </div>
                            <span className="pill pill-amber-soft">
                              <AlertTriangle size={11} /> Low
                            </span>
                          </div>
                          <div className="progress-track">
                            <div className="progress-fill-amber" style={{ width: `${Math.max(8, pct)}%` }} />
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  <div className="panel" style={{ marginBottom: 0 }}>
                    <div className="panel-header" style={{ marginBottom: 12 }}>
                      <div>
                        <h2 className="panel-title">Quick Actions</h2>
                        <p className="panel-sub">Frequently used actions</p>
                      </div>
                    </div>
                    <div className="quick-actions-col">
                      <button
                        className="btn-quick-primary"
                        onClick={() => {
                          setActiveTab("Sales");
                          setQuickModal("sale");
                        }}
                      >
                        <ShoppingCart size={15} /> New Sale
                      </button>
                      <button
                        className="btn-quick-outline"
                        onClick={() => {
                          setActiveTab("Inventory");
                          setQuickModal("product");
                        }}
                      >
                        <Box size={15} /> Add Product
                      </button>
                      <button
                        className="btn-quick-outline"
                        onClick={() => {
                          setActiveTab("Customers");
                          setQuickModal("customer");
                        }}
                      >
                        <UserPlus size={15} /> Add Customer
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </>
          ) : (
            <SectionViews
              tab={activeTab}
              currency={currency}
              products={products}
              sales={sales}
              customers={customers}
              invoices={invoices}
              suppliers={suppliers}
              purchaseOrders={purchaseOrders}
              expenses={expenses}
              users={users}
              auditLogs={auditLogs}
              settings={settings}
              quickModal={quickModal}
              onClearQuickModal={() => setQuickModal(null)}
              onSaveProduct={(p: Omit<Product, "id">, editId?: number) => {
                if (editId !== undefined) {
                  setProducts((prev) => prev.map((item) => (item.id === editId ? { ...item, ...p } : item)));
                  appendAudit("UPDATE_PRODUCT", `Product ${p.sku}`, `Updated ${p.name}`);
                } else {
                  setProducts((prev) => [{ id: prev.length + 1, ...p }, ...prev]);
                  appendAudit("CREATE_PRODUCT", `Product ${p.sku}`, `Added ${p.name} (${p.stock} units)`);
                }
              }}
              onDeleteProduct={(id: number) => {
                setProducts((prev) => prev.filter((p) => p.id !== id));
                appendAudit("DELETE_PRODUCT", `Product #${id}`, "Removed product from inventory");
              }}
              onAddSale={(s: Omit<Sale, "id" | "date">) => {
                const id = `SL-2026-${1006 + sales.length}`;
                const today = new Date().toISOString().slice(0, 10);
                setSales((prev) => [{ id, date: today, ...s }, ...prev]);
                setInvoices((prev) => [{ id, customer: s.customer, amount: s.total, status: "Paid", issued: today, due: today }, ...prev]);
                appendAudit("RECORD_SALE", `Sale ${id}`, `Recorded ${currency} ${s.total.toFixed(2)} for ${s.customer}`);
              }}
              onSaveCustomer={(c: Omit<Customer, "id" | "code" | "orders" | "spent" | "balance">, editId?: number) => {
                if (editId !== undefined) {
                  setCustomers((prev) => prev.map((item) => (item.id === editId ? { ...item, ...c } : item)));
                  appendAudit("UPDATE_CUSTOMER", c.name, "Updated customer profile");
                } else {
                  const code = `CUS-${1001 + customers.length}`;
                  setCustomers((prev) => [{ id: prev.length + 1, code, orders: 0, spent: 0, balance: 0, ...c }, ...prev]);
                  appendAudit("ADD_CUSTOMER", `${c.name} (${code})`, "Created customer account");
                }
              }}
              onDeleteCustomer={(id: number) => {
                setCustomers((prev) => prev.filter((c) => c.id !== id));
                appendAudit("DELETE_CUSTOMER", `Customer #${id}`, "Removed customer record");
              }}
              onToggleInvoicePaid={(id: string) => {
                setInvoices((prev) => prev.map((inv) => (inv.id === id ? { ...inv, status: "Paid" } : inv)));
                appendAudit("MARK_PAID", `Invoice ${id}`, "Marked invoice as Paid");
              }}
              onAddPO={(po: Omit<PurchaseOrder, "id" | "date" | "status">) => {
                const id = `PO-${413 + purchaseOrders.length}`;
                const today = new Date().toISOString().slice(0, 10);
                setPurchaseOrders((prev) => [{ id, date: today, status: "Ordered", ...po }, ...prev]);
                appendAudit("CREATE_PO", id, `Ordered ${po.items} units from ${po.supplier}`);
              }}
              onAddExpense={(ex: Omit<Expense, "id" | "date">) => {
                const today = new Date().toISOString().slice(0, 10);
                setExpenses((prev) => [{ id: prev.length + 1, date: today, ...ex }, ...prev]);
                appendAudit("LOG_EXPENSE", ex.vendor, `Logged ${currency} ${ex.amount.toFixed(2)} under ${ex.category}`);
              }}
              onToggleUserStatus={(id: number) => {
                setUsers((prev) =>
                  prev.map((u) => (u.id === id ? { ...u, status: u.status === "Active" ? "Inactive" : "Active" } : u)),
                );
                appendAudit("UPDATE_USER", `User #${id}`, "Toggled account active status");
              }}
              onSaveSettings={(next: BusinessSettings) => {
                setSettings(next);
                appendAudit("UPDATE_SETTINGS", "Workspace Settings", `Currency ${next.currency}, Low Stock <= ${next.lowStockThreshold}`);
              }}
              onExportReport={() => {
                const header = "Order,Customer,Items,Total,Payment,Status,Date\n";
                const rows = sales.map((s) => `${s.id},"${s.customer}",${s.items},${s.total},${s.payment},${s.status},${s.date}`).join("\n");
                const blob = new Blob([header + rows], { type: "text/csv;charset=utf-8;" });
                const url = URL.createObjectURL(blob);
                const a = document.createElement("a");
                a.href = url;
                a.download = "bizflow-sales-report.csv";
                a.click();
                URL.revokeObjectURL(url);
                appendAudit("EXPORT_REPORT", "Sales CSV", "Downloaded bizflow-sales-report.csv");
              }}
            />
          )}
        </main>
      </div>
    </div>
  );
}

export default App;
