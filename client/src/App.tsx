import { useState } from "react";
import {
  BarChart3,
  Bell,
  Box,
  ClipboardList,
  DollarSign,
  FileText,
  FlaskConical,
  History,
  LayoutGrid,
  ShoppingCart,
  TrendingDown,
  TrendingUp,
  Truck,
  UserCog,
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
  INITIAL_SUPPLIERS,
  INITIAL_USERS,
} from "./data/sampleData";
import { NavTab, Product, Sale, Customer, PurchaseOrder, Expense } from "./types";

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
];

export function App() {
  const [mode, setMode] = useState<"login" | "demo" | "auth">(() => {
    const params = new URLSearchParams(window.location.search);
    return params.get("demo") === "1" ? "demo" : "login";
  });
  const [activeTab, setActiveTab] = useState<NavTab>("Dashboard");
  const [showNotifs, setShowNotifs] = useState(false);

  const [products, setProducts] = useState(INITIAL_PRODUCTS);
  const [sales, setSales] = useState(INITIAL_SALES);
  const [customers, setCustomers] = useState(INITIAL_CUSTOMERS);
  const [invoices, setInvoices] = useState(INITIAL_INVOICES);
  const [suppliers] = useState(INITIAL_SUPPLIERS);
  const [purchaseOrders, setPurchaseOrders] = useState(INITIAL_POS);
  const [expenses, setExpenses] = useState(INITIAL_EXPENSES);
  const [users, setUsers] = useState(INITIAL_USERS);
  const [auditLogs, setAuditLogs] = useState(INITIAL_AUDIT_LOGS);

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
    setActiveTab("Dashboard");
  }

  if (mode === "login") {
    return (
      <LoginScreen
        onEnterDemo={() => {
          resetDemoState();
          setMode("demo");
        }}
        onLogin={() => {
          setMode("auth");
        }}
      />
    );
  }

  const baseRevenue = 245830.0 + sales.slice(0, Math.max(0, sales.length - INITIAL_SALES.length)).reduce((s, x) => s + x.total, 0);
  const totalSalesCount = 1284 + (sales.length - INITIAL_SALES.length);
  const totalProductsCount = 842 + (products.length - INITIAL_PRODUCTS.length);
  const totalCustomersCount = 367 + (customers.length - INITIAL_CUSTOMERS.length);

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="sidebar-brand">
          <div className="sidebar-brand-code">BF</div>
          <div className="sidebar-brand-name">BizFlow</div>
        </div>
        <nav className="nav-list">
          {NAV_ITEMS.map(({ label, icon: Icon }) => (
            <button
              key={label}
              className={`nav-item ${activeTab === label ? "active" : ""}`}
              onClick={() => setActiveTab(label)}
            >
              <Icon size={17} />
              <span>{label}</span>
            </button>
          ))}
        </nav>
      </aside>

      <div className="main-column">
        <header className="topbar">
          <div className="topbar-title">BizFlow</div>
          <div className="topbar-actions">
            <button className="icon-btn" onClick={() => setShowNotifs((v) => !v)} aria-label="Notifications">
              <Bell size={19} />
              <span className="notif-badge">2</span>
            </button>
            <div className="avatar">{mode === "demo" ? "D" : "A"}</div>
            {showNotifs && (
              <div className="notif-popover">
                <div style={{ fontWeight: 700, marginBottom: 8, fontSize: 13 }}>Notifications</div>
                <div style={{ fontSize: 12.5, color: "#cbd5e1", marginBottom: 8 }}>
                  • <b>Low stock:</b> Wireless Barcode Scanner (11 remaining)
                </div>
                <div style={{ fontSize: 12.5, color: "#cbd5e1" }}>
                  • <b>Overdue invoice:</b> INV-2039 ($1,450.00)
                </div>
              </div>
            )}
          </div>
        </header>

        {mode === "demo" && (
          <div className="demo-banner">
            <span style={{ display: "inline-flex", alignItems: "center", gap: 8 }}>
              <FlaskConical size={16} />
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
                <div>
                  <h1 className="page-title">Dashboard</h1>
                  <p className="page-subtitle">Welcome back! Here&apos;s an overview of your business.</p>
                </div>
              </div>

              <div className="kpi-grid">
                <div className="kpi-card">
                  <div className="kpi-top">
                    <span>Revenue</span>
                    <TrendingUp size={17} color="#22c55e" />
                  </div>
                  <div className="kpi-value">
                    ${baseRevenue.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                  </div>
                  <span className="pill pill-green">+12%</span>
                </div>

                <div className="kpi-card">
                  <div className="kpi-top">
                    <span>Sales</span>
                    <TrendingUp size={17} color="#22c55e" />
                  </div>
                  <div className="kpi-value">{totalSalesCount.toLocaleString()}</div>
                  <span className="pill pill-green">+8%</span>
                </div>

                <div className="kpi-card">
                  <div className="kpi-top">
                    <span>Products</span>
                    <TrendingDown size={17} color="#ef4444" />
                  </div>
                  <div className="kpi-value">{totalProductsCount.toLocaleString()}</div>
                  <span className="pill pill-red">-3%</span>
                </div>

                <div className="kpi-card">
                  <div className="kpi-top">
                    <span>Customers</span>
                    <TrendingUp size={17} color="#22c55e" />
                  </div>
                  <div className="kpi-value">{totalCustomersCount.toLocaleString()}</div>
                  <span className="pill pill-green">+21%</span>
                </div>
              </div>

              <MonthlySalesChart />

              <div className="panel">
                <div className="panel-header">
                  <div>
                    <h2 className="panel-title">Recent Sales</h2>
                    <p className="panel-sub">Latest customer orders across channels</p>
                  </div>
                  <button className="btn-secondary" onClick={() => setActiveTab("Sales")}>
                    View all
                  </button>
                </div>
                <table className="data-table">
                  <thead>
                    <tr>
                      <th>Order</th>
                      <th>Customer</th>
                      <th>Payment</th>
                      <th>Total</th>
                      <th>Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {sales.slice(0, 4).map((s) => (
                      <tr key={s.id}>
                        <td><code>{s.id}</code></td>
                        <td><b>{s.customer}</b></td>
                        <td>{s.payment}</td>
                        <td>${s.total.toLocaleString(undefined, { minimumFractionDigits: 2 })}</td>
                        <td><span className={`pill ${s.status === "Completed" ? "pill-green" : "pill-red"}`}>{s.status}</span></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </>
          ) : (
            <SectionViews
              tab={activeTab}
              products={products}
              sales={sales}
              customers={customers}
              invoices={invoices}
              suppliers={suppliers}
              purchaseOrders={purchaseOrders}
              expenses={expenses}
              users={users}
              auditLogs={auditLogs}
              onAddProduct={(p: Omit<Product, "id">) => {
                setProducts((prev) => [{ id: prev.length + 1, ...p }, ...prev]);
                appendAudit("CREATE_PRODUCT", `Product ${p.sku}`, `Added ${p.name} (${p.stock} units)`);
              }}
              onAddSale={(s: Omit<Sale, "id" | "date">) => {
                const id = `SL-${9049 + sales.length}`;
                const today = new Date().toISOString().slice(0, 10);
                setSales((prev) => [{ id, date: today, ...s }, ...prev]);
                appendAudit("RECORD_SALE", `Sale ${id}`, `Recorded $${s.total.toFixed(2)} for ${s.customer}`);
              }}
              onAddCustomer={(c: Omit<Customer, "id" | "orders" | "spent">) => {
                setCustomers((prev) => [{ id: prev.length + 1, orders: 0, spent: 0, ...c }, ...prev]);
                appendAudit("ADD_CUSTOMER", c.name, `Created ${c.segment} customer account`);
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
                appendAudit("LOG_EXPENSE", ex.vendor, `Logged $${ex.amount.toFixed(2)} under ${ex.category}`);
              }}
              onToggleUserStatus={(id: number) => {
                setUsers((prev) =>
                  prev.map((u) => (u.id === id ? { ...u, status: u.status === "Active" ? "Inactive" : "Active" } : u)),
                );
                appendAudit("UPDATE_USER", `User #${id}`, "Toggled account active status");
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
