import { useState } from "react";
import {
  AlertTriangle,
  Banknote,
  Box,
  Boxes,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Download,
  Eye,
  Pencil,
  Plus,
  ShoppingCart,
  Trash2,
  TrendingUp,
  UserCheck,
  UserMinus,
  Users,
  Wallet,
} from "lucide-react";
import {
  AuditEntry,
  BusinessSettings,
  Customer,
  Expense,
  Invoice,
  NavTab,
  Product,
  PurchaseOrder,
  Sale,
  Supplier,
  TeamUser,
} from "../types";

interface SectionViewsProps {
  tab: Exclude<NavTab, "Dashboard">;
  currency: string;
  products: Product[];
  sales: Sale[];
  customers: Customer[];
  invoices: Invoice[];
  suppliers: Supplier[];
  purchaseOrders: PurchaseOrder[];
  expenses: Expense[];
  users: TeamUser[];
  auditLogs: AuditEntry[];
  settings: BusinessSettings;
  quickModal: "product" | "sale" | "customer" | null;
  onClearQuickModal: () => void;
  onSaveProduct: (p: Omit<Product, "id">, editId?: number) => void;
  onDeleteProduct: (id: number) => void;
  onAddSale: (s: Omit<Sale, "id" | "date">) => void;
  onSaveCustomer: (c: Omit<Customer, "id" | "code" | "orders" | "spent" | "balance">, editId?: number) => void;
  onDeleteCustomer: (id: number) => void;
  onToggleInvoicePaid: (id: string) => void;
  onAddPO: (po: Omit<PurchaseOrder, "id" | "date" | "status">) => void;
  onAddExpense: (e: Omit<Expense, "id" | "date">) => void;
  onToggleUserStatus: (id: number) => void;
  onSaveSettings: (s: BusinessSettings) => void;
  onExportReport: () => void;
}

export function SectionViews({
  tab,
  currency,
  products,
  sales,
  customers,
  invoices,
  suppliers,
  purchaseOrders,
  expenses,
  users,
  auditLogs,
  settings,
  quickModal,
  onClearQuickModal,
  onSaveProduct,
  onDeleteProduct,
  onAddSale,
  onSaveCustomer,
  onDeleteCustomer,
  onToggleInvoicePaid,
  onAddPO,
  onAddExpense,
  onToggleUserStatus,
  onSaveSettings,
  onExportReport,
}: SectionViewsProps) {
  const [query, setQuery] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("All");
  const [statusFilter, setStatusFilter] = useState("All");
  const [paymentFilter, setPaymentFilter] = useState("All");
  const [customerFilter, setCustomerFilter] = useState("All");
  const [dateFilter, setDateFilter] = useState("");
  const [sortBy, setSortBy] = useState("Newest");
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [page, setPage] = useState(1);

  const [localModal, setLocalModal] = useState<"product" | "sale" | "customer" | "po" | "expense" | null>(null);
  const [editingId, setEditingId] = useState<number | undefined>(undefined);
  const [previewSale, setPreviewSale] = useState<Sale | null>(null);
  const [previewCustomer, setPreviewCustomer] = useState<Customer | null>(null);

  const [pForm, setPForm] = useState({ sku: "BF-007", name: "", category: "Accessories", price: "2400", stock: "16", supplier: "Apex Electronics" });
  const [sForm, setSForm] = useState({ customer: "Vikram Mehta", items: "2", total: "4800", payment: "UPI" as Sale["payment"], status: "Completed" as Sale["status"] });
  const [cForm, setCForm] = useState({ name: "", email: "", phone: "", segment: "Retail" as Customer["segment"], status: "Active" as Customer["status"] });
  const [poForm, setPoForm] = useState({ supplier: "Apex Electronics", items: "30", totalCost: "18500" });
  const [eForm, setEForm] = useState({ category: "Operations", vendor: "", amount: "2200", notes: "" });
  const [settingsDraft, setSettingsDraft] = useState<BusinessSettings>(settings);
  const [settingsSaved, setSettingsSaved] = useState(false);

  const activeModal = localModal ?? quickModal;
  const closeModals = () => {
    setLocalModal(null);
    setEditingId(undefined);
    onClearQuickModal();
  };

  const fmt = (n: number) => `${currency} ${n.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
  const fmtInt = (n: number) => `${currency} ${Math.round(n).toLocaleString()}`;
  const q = query.trim().toLowerCase();

  function paginate<T>(items: T[]) {
    const start = (page - 1) * rowsPerPage;
    const slice = items.slice(start, start + rowsPerPage);
    const from = items.length === 0 ? 0 : start + 1;
    const to = Math.min(start + rowsPerPage, items.length);
    return { slice, from, to, total: items.length };
  }

  function renderFooter(from: number, to: number, total: number) {
    return (
      <div className="table-footer">
        <span>
          Rows per page:&nbsp;
          <select
            className="ctrl-select"
            style={{ height: 26, minWidth: 54, padding: "0 6px" }}
            value={rowsPerPage}
            onChange={(e) => {
              setRowsPerPage(Number(e.target.value));
              setPage(1);
            }}
          >
            <option value={5}>5</option>
            <option value={10}>10</option>
            <option value={25}>25</option>
          </select>
        </span>
        <span>
          {from}–{to} of {total}
        </span>
        <span className="row-actions">
          <button className="action-icon-btn" style={{ color: "#94a3b8" }} disabled={page <= 1} onClick={() => setPage((p) => Math.max(1, p - 1))}>
            <ChevronLeft size={16} />
          </button>
          <button className="action-icon-btn" style={{ color: "#94a3b8" }} disabled={to >= total} onClick={() => setPage((p) => p + 1)}>
            <ChevronRight size={16} />
          </button>
        </span>
      </div>
    );
  }

  if (tab === "Inventory") {
    const categories = ["All", ...Array.from(new Set(products.map((p) => p.category)))];
    const filtered = products
      .filter((p) => {
        const matchQ = p.name.toLowerCase().includes(q) || p.sku.toLowerCase().includes(q) || p.category.toLowerCase().includes(q);
        const matchCat = categoryFilter === "All" || p.category === categoryFilter;
        const st = p.stock === 0 ? "Out of Stock" : p.stock <= p.reorderAt ? "Low Stock" : "In Stock";
        const matchSt = statusFilter === "All" || st === statusFilter;
        return matchQ && matchCat && matchSt;
      })
      .sort((a, b) => {
        if (sortBy === "Price: High") return b.price - a.price;
        if (sortBy === "Stock: Low") return a.stock - b.stock;
        return b.id - a.id;
      });

    const totalStock = products.reduce((s, p) => s + p.stock, 0);
    const invValue = products.reduce((s, p) => s + p.stock * p.price, 0);
    const lowCount = products.filter((p) => p.stock > 0 && p.stock <= p.reorderAt).length;
    const paged = paginate(filtered);

    return (
      <>
        <div className="page-header">
          <h1 className="page-title">Inventory</h1>
          <p className="page-subtitle">Manage products and stock levels.</p>
        </div>

        <div className="kpi-grid">
          <div className="kpi-card">
            <div className="kpi-top"><span>Products</span><Box size={16} color="#94a3b8" /></div>
            <div className="kpi-value">{products.length}</div>
          </div>
          <div className="kpi-card">
            <div className="kpi-top"><span>Total Stock</span><Boxes size={16} color="#94a3b8" /></div>
            <div className="kpi-value">{totalStock}</div>
          </div>
          <div className="kpi-card">
            <div className="kpi-top"><span>Inventory Value</span><Banknote size={16} color="#94a3b8" /></div>
            <div className="kpi-value">{fmtInt(invValue)}</div>
          </div>
          <div className="kpi-card">
            <div className="kpi-top"><span>Low Stock</span><AlertTriangle size={16} color="#94a3b8" /></div>
            <div className="kpi-value">{lowCount}</div>
          </div>
        </div>

        <div className="filter-bar">
          <div className="filter-controls">
            <input
              className="ctrl-input"
              style={{ minWidth: 210 }}
              placeholder="Search products..."
              value={query}
              onChange={(e) => { setQuery(e.target.value); setPage(1); }}
            />
            <div className="float-field">
              <span className="float-label">Category</span>
              <select className="ctrl-select" value={categoryFilter} onChange={(e) => { setCategoryFilter(e.target.value); setPage(1); }}>
                {categories.map((c) => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>
            <div className="float-field">
              <span className="float-label">Status</span>
              <select className="ctrl-select" value={statusFilter} onChange={(e) => { setStatusFilter(e.target.value); setPage(1); }}>
                <option value="All">All</option>
                <option value="In Stock">In Stock</option>
                <option value="Low Stock">Low Stock</option>
                <option value="Out of Stock">Out of Stock</option>
              </select>
            </div>
            <div className="float-field">
              <span className="float-label">Sort By</span>
              <select className="ctrl-select" value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
                <option value="Newest">Newest</option>
                <option value="Price: High">Price: High</option>
                <option value="Stock: Low">Stock: Low</option>
              </select>
            </div>
          </div>
          <button
            className="btn-action"
            onClick={() => {
              setEditingId(undefined);
              setPForm({ sku: `BF-00${products.length + 1}`, name: "", category: "Accessories", price: "2400", stock: "16", supplier: "Apex Electronics" });
              setLocalModal("product");
            }}
          >
            <Plus size={15} /> Add Product
          </button>
        </div>

        <div className="table-card">
          <table className="data-table">
            <thead>
              <tr>
                <th>SKU</th>
                <th>Product</th>
                <th>Category</th>
                <th>Stock</th>
                <th>Price</th>
                <th>Status</th>
                <th style={{ textAlign: "right" }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {paged.slice.map((p) => {
                const status = p.stock === 0 ? ["Out of Stock", "pill-red"] : p.stock <= p.reorderAt ? ["Low Stock", "pill-amber"] : ["In Stock", "pill-green"];
                return (
                  <tr key={p.id}>
                    <td>{p.sku}</td>
                    <td>{p.name}</td>
                    <td>{p.category}</td>
                    <td>{p.stock}</td>
                    <td>{fmt(p.price)}</td>
                    <td><span className={`pill ${status[1]}`}>{status[0]}</span></td>
                    <td style={{ textAlign: "right" }}>
                      <div className="row-actions">
                        <button
                          className="action-icon-btn"
                          style={{ color: "#e2e8f0" }}
                          title="Edit"
                          onClick={() => {
                            setEditingId(p.id);
                            setPForm({ sku: p.sku, name: p.name, category: p.category, price: String(p.price), stock: String(p.stock), supplier: p.supplier });
                            setLocalModal("product");
                          }}
                        >
                          <Pencil size={14} />
                        </button>
                        <button className="action-icon-btn" style={{ color: "#ef4444" }} title="Delete" onClick={() => onDeleteProduct(p.id)}>
                          <Trash2 size={14} />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
          {renderFooter(paged.from, paged.to, paged.total)}
        </div>

        {activeModal === "product" && (
          <div className="modal-backdrop" onClick={closeModals}>
            <div className="modal-card" onClick={(e) => e.stopPropagation()}>
              <h3 style={{ marginTop: 0 }}>{editingId ? "Edit Product" : "Add Product"}</h3>
              <label className="field-label">SKU</label>
              <input className="field-input" value={pForm.sku} onChange={(e) => setPForm({ ...pForm, sku: e.target.value })} />
              <label className="field-label">Product Name</label>
              <input className="field-input" placeholder="e.g. Wireless Keyboard" value={pForm.name} onChange={(e) => setPForm({ ...pForm, name: e.target.value })} />
              <label className="field-label">Category</label>
              <input className="field-input" value={pForm.category} onChange={(e) => setPForm({ ...pForm, category: e.target.value })} />
              <label className="field-label">Price ({currency})</label>
              <input className="field-input" type="number" value={pForm.price} onChange={(e) => setPForm({ ...pForm, price: e.target.value })} />
              <label className="field-label">Stock</label>
              <input className="field-input" type="number" value={pForm.stock} onChange={(e) => setPForm({ ...pForm, stock: e.target.value })} />
              <div style={{ display: "flex", justifyContent: "flex-end", gap: 10 }}>
                <button className="btn-secondary" onClick={closeModals}>Cancel</button>
                <button
                  className="btn-action"
                  onClick={() => {
                    if (!pForm.name.trim()) return;
                    onSaveProduct(
                      {
                        sku: pForm.sku || "BF-NEW",
                        name: pForm.name.trim(),
                        category: pForm.category || "General",
                        price: Number(pForm.price) || 0,
                        stock: Number(pForm.stock) || 0,
                        reorderAt: settings.lowStockThreshold,
                        supplier: pForm.supplier,
                      },
                      editingId,
                    );
                    closeModals();
                  }}
                >
                  Save Product
                </button>
              </div>
            </div>
          </div>
        )}
      </>
    );
  }

  if (tab === "Sales") {
    const todayStr = "2026-12-13";
    const completedToday = sales.filter((s) => s.date === todayStr && s.status === "Completed");
    const todayRevenue = completedToday.reduce((sum, s) => sum + s.total, 0);
    const monthlyRevenue = sales.filter((s) => s.status === "Completed").reduce((sum, s) => sum + s.total, 0);
    const avgOrder = sales.length ? monthlyRevenue / Math.max(1, sales.filter((s) => s.status === "Completed").length) : 0;

    const customerNames = ["All", ...Array.from(new Set(sales.map((s) => s.customer)))];
    const filtered = sales.filter((s) => {
      const matchQ = s.id.toLowerCase().includes(q) || s.customer.toLowerCase().includes(q);
      const matchDate = !dateFilter || s.date === dateFilter;
      const matchCust = customerFilter === "All" || s.customer === customerFilter;
      const matchPay = paymentFilter === "All" || s.payment === paymentFilter;
      const matchSt = statusFilter === "All" || s.status === statusFilter;
      return matchQ && matchDate && matchCust && matchPay && matchSt;
    });
    const paged = paginate(filtered);

    return (
      <>
        <div className="page-header">
          <h1 className="page-title">Sales</h1>
          <p className="page-subtitle">Manage sales transactions.</p>
        </div>

        <div className="kpi-grid">
          <div className="kpi-card">
            <div className="kpi-top"><span>Today&apos;s Revenue</span><span style={{ color: "#94a3b8" }}>$</span></div>
            <div className="kpi-value">{fmtInt(todayRevenue)}</div>
            <span className={`pill ${completedToday.length > 0 ? "pill-green" : "pill-red"}`}>{completedToday.length} Sales</span>
          </div>
          <div className="kpi-card">
            <div className="kpi-top"><span>Today&apos;s Orders</span><Box size={16} color="#94a3b8" /></div>
            <div className="kpi-value">{completedToday.length}</div>
            <span className="pill pill-green">Completed Today</span>
          </div>
          <div className="kpi-card">
            <div className="kpi-top"><span>Monthly Revenue</span><TrendingUp size={16} color="#94a3b8" /></div>
            <div className="kpi-value">{fmtInt(monthlyRevenue)}</div>
            <span className="pill pill-green">{sales.filter((s) => s.status === "Completed").length} Sales</span>
          </div>
          <div className="kpi-card">
            <div className="kpi-top"><span>Average Order</span><ShoppingCart size={16} color="#94a3b8" /></div>
            <div className="kpi-value">{fmtInt(avgOrder)}</div>
            <span className="pill pill-teal">Per transaction</span>
          </div>
        </div>

        <div className="filter-panel">
          <div className="filter-grid">
            <div className="float-field">
              <span className="float-label">Search Sales</span>
              <input className="ctrl-input" style={{ width: "100%" }} placeholder="Invoice or customer..." value={query} onChange={(e) => { setQuery(e.target.value); setPage(1); }} />
            </div>
            <div className="float-field">
              <span className="float-label">Date</span>
              <input className="ctrl-input" style={{ width: "100%" }} type="date" value={dateFilter} onChange={(e) => { setDateFilter(e.target.value); setPage(1); }} />
            </div>
            <div className="float-field">
              <span className="float-label">Customer</span>
              <select className="ctrl-select" style={{ width: "100%" }} value={customerFilter} onChange={(e) => setCustomerFilter(e.target.value)}>
                {customerNames.map((c) => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>
            <div className="float-field">
              <span className="float-label">Payment</span>
              <select className="ctrl-select" style={{ width: "100%" }} value={paymentFilter} onChange={(e) => setPaymentFilter(e.target.value)}>
                <option value="All">All</option>
                <option value="UPI">UPI</option>
                <option value="Card">Card</option>
                <option value="Bank Transfer">Bank Transfer</option>
                <option value="Cash">Cash</option>
              </select>
            </div>
            <div className="float-field">
              <span className="float-label">Status</span>
              <select className="ctrl-select" style={{ width: "100%" }} value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
                <option value="All">All</option>
                <option value="Completed">Completed</option>
                <option value="Pending">Pending</option>
                <option value="Cancelled">Cancelled</option>
              </select>
            </div>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
            <div className="float-field">
              <span className="float-label">Sort By</span>
              <select className="ctrl-select" style={{ width: "100%" }} value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
                <option value="Newest">Newest</option>
                <option value="Highest">Highest Total</option>
              </select>
            </div>
            <button className="btn-action" style={{ width: "100%" }} onClick={() => setLocalModal("sale")}>
              <Plus size={15} /> New Sale
            </button>
          </div>
        </div>

        <div className="table-card">
          <table className="data-table">
            <thead>
              <tr><th>Invoice</th><th>Date</th><th>Customer</th><th>Payment</th><th>Status</th><th>Total</th><th style={{ textAlign: "right" }}>Actions</th></tr>
            </thead>
            <tbody>
              {paged.slice.map((s) => {
                const cls = s.status === "Completed" ? "pill-green" : s.status === "Pending" ? "pill-amber" : "pill-red";
                return (
                  <tr key={s.id}>
                    <td>{s.id}</td>
                    <td>{s.date}</td>
                    <td>{s.customer}</td>
                    <td>{s.payment}</td>
                    <td><span className={`pill ${cls}`}>{s.status}</span></td>
                    <td>{fmt(s.total)}</td>
                    <td style={{ textAlign: "right" }}>
                      <button className="action-icon-btn" style={{ color: "#14b8a6" }} title="View Receipt" onClick={() => setPreviewSale(s)}>
                        <Eye size={16} />
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
          {renderFooter(paged.from, paged.to, paged.total)}
        </div>

        {activeModal === "sale" && (
          <div className="modal-backdrop" onClick={closeModals}>
            <div className="modal-card" onClick={(e) => e.stopPropagation()}>
              <h3 style={{ marginTop: 0 }}>New Sale</h3>
              <label className="field-label">Customer</label>
              <input className="field-input" value={sForm.customer} onChange={(e) => setSForm({ ...sForm, customer: e.target.value })} />
              <label className="field-label">Items</label>
              <input className="field-input" type="number" value={sForm.items} onChange={(e) => setSForm({ ...sForm, items: e.target.value })} />
              <label className="field-label">Total ({currency})</label>
              <input className="field-input" type="number" value={sForm.total} onChange={(e) => setSForm({ ...sForm, total: e.target.value })} />
              <label className="field-label">Payment Method</label>
              <select className="field-input" value={sForm.payment} onChange={(e) => setSForm({ ...sForm, payment: e.target.value as Sale["payment"] })}>
                <option value="UPI">UPI</option>
                <option value="Card">Card</option>
                <option value="Bank Transfer">Bank Transfer</option>
                <option value="Cash">Cash</option>
              </select>
              <div style={{ display: "flex", justifyContent: "flex-end", gap: 10 }}>
                <button className="btn-secondary" onClick={closeModals}>Cancel</button>
                <button
                  className="btn-action"
                  onClick={() => {
                    onAddSale({
                      customer: sForm.customer.trim() || "Walk-in Customer",
                      items: Number(sForm.items) || 1,
                      total: Number(sForm.total) || 0,
                      payment: sForm.payment,
                      status: "Completed",
                    });
                    closeModals();
                  }}
                >
                  Confirm Sale
                </button>
              </div>
            </div>
          </div>
        )}

        {previewSale && (
          <div className="modal-backdrop" onClick={() => setPreviewSale(null)}>
            <div className="modal-card" onClick={(e) => e.stopPropagation()}>
              <h3 style={{ marginTop: 0 }}>Invoice {previewSale.id}</h3>
              <p style={{ color: "#94a3b8", fontSize: 13 }}>Date: {previewSale.date}</p>
              <p><b>Customer:</b> {previewSale.customer}</p>
              <p><b>Items:</b> {previewSale.items}</p>
              <p><b>Payment:</b> {previewSale.payment}</p>
              <p><b>Total:</b> {fmt(previewSale.total)}</p>
              <div style={{ display: "flex", justifyContent: "flex-end" }}>
                <button className="btn-action" onClick={() => setPreviewSale(null)}>Close</button>
              </div>
            </div>
          </div>
        )}
      </>
    );
  }

  if (tab === "Customers") {
    const activeCount = customers.filter((c) => c.status === "Active").length;
    const inactiveCount = customers.length - activeCount;
    const outstanding = customers.reduce((sum, c) => sum + c.balance, 0);
    const filtered = customers.filter((c) => {
      const matchQ = c.name.toLowerCase().includes(q) || c.email.toLowerCase().includes(q) || c.phone.toLowerCase().includes(q);
      const matchSt = statusFilter === "All" || c.status === statusFilter;
      return matchQ && matchSt;
    });
    const paged = paginate(filtered);

    return (
      <>
        <div className="page-header">
          <h1 className="page-title">Customers</h1>
          <p className="page-subtitle">Manage customer information, purchase history and outstanding balances.</p>
        </div>

        <div className="kpi-grid">
          <div className="kpi-card">
            <div className="kpi-top"><span>Total Customers</span><Users size={16} color="#94a3b8" /></div>
            <div className="kpi-value">{customers.length}</div>
          </div>
          <div className="kpi-card">
            <div className="kpi-top"><span>Active Customers</span><UserCheck size={16} color="#94a3b8" /></div>
            <div className="kpi-value">{activeCount}</div>
          </div>
          <div className="kpi-card">
            <div className="kpi-top"><span>Inactive Customers</span><UserMinus size={16} color="#94a3b8" /></div>
            <div className="kpi-value">{inactiveCount}</div>
          </div>
          <div className="kpi-card">
            <div className="kpi-top"><span>Outstanding Balance</span><Wallet size={16} color="#94a3b8" /></div>
            <div className="kpi-value">{fmt(outstanding)}</div>
          </div>
        </div>

        <div className="filter-bar">
          <div className="filter-controls">
            <div className="float-field" style={{ flex: 1, minWidth: 240 }}>
              <span className="float-label">Search Customers</span>
              <input className="ctrl-input" style={{ width: "100%" }} placeholder="Name, email, phone..." value={query} onChange={(e) => { setQuery(e.target.value); setPage(1); }} />
            </div>
            <div className="float-field">
              <span className="float-label">Status</span>
              <select className="ctrl-select" value={statusFilter} onChange={(e) => { setStatusFilter(e.target.value); setPage(1); }}>
                <option value="All">All</option>
                <option value="Active">Active</option>
                <option value="Inactive">Inactive</option>
              </select>
            </div>
          </div>
          <button
            className="btn-action"
            onClick={() => {
              setEditingId(undefined);
              setCForm({ name: "", email: "", phone: "", segment: "Retail", status: "Active" });
              setLocalModal("customer");
            }}
          >
            Add Customer
          </button>
        </div>

        <div className="table-card">
          <table className="data-table">
            <thead>
              <tr><th>Customer ID</th><th>Customer</th><th>Phone</th><th>Email</th><th>Total Spent</th><th>Status</th><th style={{ textAlign: "right" }}>Actions</th></tr>
            </thead>
            <tbody>
              {paged.slice.map((c) => (
                <tr key={c.id}>
                  <td>{c.code}</td>
                  <td>{c.name}</td>
                  <td>{c.phone}</td>
                  <td>{c.email}</td>
                  <td>{fmt(c.spent)}</td>
                  <td><span className={`pill ${c.status === "Active" ? "pill-green" : "pill-muted"}`}>{c.status}</span></td>
                  <td style={{ textAlign: "right" }}>
                    <div className="row-actions">
                      <button className="action-icon-btn" style={{ color: "#e2e8f0" }} title="View" onClick={() => setPreviewCustomer(c)}>
                        <Eye size={14} />
                      </button>
                      <button
                        className="action-icon-btn"
                        style={{ color: "#e2e8f0" }}
                        title="Edit"
                        onClick={() => {
                          setEditingId(c.id);
                          setCForm({ name: c.name, email: c.email, phone: c.phone, segment: c.segment, status: c.status });
                          setLocalModal("customer");
                        }}
                      >
                        <Pencil size={14} />
                      </button>
                      <button className="action-icon-btn" style={{ color: "#ef4444" }} title="Delete" onClick={() => onDeleteCustomer(c.id)}>
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {renderFooter(paged.from, paged.to, paged.total)}
        </div>

        {activeModal === "customer" && (
          <div className="modal-backdrop" onClick={closeModals}>
            <div className="modal-card" onClick={(e) => e.stopPropagation()}>
              <h3 style={{ marginTop: 0 }}>{editingId ? "Edit Customer" : "Add Customer"}</h3>
              <label className="field-label">Customer Name</label>
              <input className="field-input" value={cForm.name} onChange={(e) => setCForm({ ...cForm, name: e.target.value })} />
              <label className="field-label">Phone</label>
              <input className="field-input" value={cForm.phone} onChange={(e) => setCForm({ ...cForm, phone: e.target.value })} />
              <label className="field-label">Email</label>
              <input className="field-input" value={cForm.email} onChange={(e) => setCForm({ ...cForm, email: e.target.value })} />
              <label className="field-label">Status</label>
              <select className="field-input" value={cForm.status} onChange={(e) => setCForm({ ...cForm, status: e.target.value as Customer["status"] })}>
                <option value="Active">Active</option>
                <option value="Inactive">Inactive</option>
              </select>
              <div style={{ display: "flex", justifyContent: "flex-end", gap: 10 }}>
                <button className="btn-secondary" onClick={closeModals}>Cancel</button>
                <button
                  className="btn-action"
                  onClick={() => {
                    if (!cForm.name.trim()) return;
                    onSaveCustomer(cForm, editingId);
                    closeModals();
                  }}
                >
                  Save Customer
                </button>
              </div>
            </div>
          </div>
        )}

        {previewCustomer && (
          <div className="modal-backdrop" onClick={() => setPreviewCustomer(null)}>
            <div className="modal-card" onClick={(e) => e.stopPropagation()}>
              <h3 style={{ marginTop: 0 }}>{previewCustomer.name} ({previewCustomer.code})</h3>
              <p><b>Email:</b> {previewCustomer.email}</p>
              <p><b>Phone:</b> {previewCustomer.phone}</p>
              <p><b>Total Orders:</b> {previewCustomer.orders}</p>
              <p><b>Total Spent:</b> {fmt(previewCustomer.spent)}</p>
              <p><b>Outstanding Balance:</b> {fmt(previewCustomer.balance)}</p>
              <div style={{ display: "flex", justifyContent: "flex-end" }}>
                <button className="btn-action" onClick={() => setPreviewCustomer(null)}>Close</button>
              </div>
            </div>
          </div>
        )}
      </>
    );
  }

  if (tab === "Invoices") {
    return (
      <>
        <div className="page-header">
          <h1 className="page-title">Invoices</h1>
          <p className="page-subtitle">Billing statuses and payment due dates.</p>
        </div>
        <div className="table-card">
          <table className="data-table">
            <thead>
              <tr><th>Invoice</th><th>Customer</th><th>Amount</th><th>Issued</th><th>Due Date</th><th>Status</th><th>Action</th></tr>
            </thead>
            <tbody>
              {invoices.map((inv) => {
                const cls = inv.status === "Paid" ? "pill-green" : inv.status === "Overdue" ? "pill-red" : "pill-amber";
                return (
                  <tr key={inv.id}>
                    <td>{inv.id}</td>
                    <td>{inv.customer}</td>
                    <td>{fmt(inv.amount)}</td>
                    <td>{inv.issued}</td>
                    <td>{inv.due}</td>
                    <td><span className={`pill ${cls}`}>{inv.status}</span></td>
                    <td>{inv.status !== "Paid" && <button className="btn-secondary" onClick={() => onToggleInvoicePaid(inv.id)}>Mark Paid</button>}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </>
    );
  }

  if (tab === "Suppliers") {
    return (
      <>
        <div className="page-header">
          <h1 className="page-title">Suppliers</h1>
          <p className="page-subtitle">Vendor contacts and fulfillment lead times.</p>
        </div>
        <div className="table-card">
          <table className="data-table">
            <thead>
              <tr><th>Supplier</th><th>Primary Contact</th><th>Email</th><th>Phone</th><th>Lead Time</th><th>Active SKUs</th></tr>
            </thead>
            <tbody>
              {suppliers.map((sup) => (
                <tr key={sup.id}>
                  <td><b>{sup.name}</b></td>
                  <td>{sup.contact}</td>
                  <td>{sup.email}</td>
                  <td>{sup.phone}</td>
                  <td>{sup.leadDays} days</td>
                  <td>{sup.activeSkus}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </>
    );
  }

  if (tab === "Purchase Orders") {
    return (
      <>
        <div className="page-header" style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div>
            <h1 className="page-title">Purchase Orders</h1>
            <p className="page-subtitle">Inbound stock replenishment tracking.</p>
          </div>
          <button className="btn-action" onClick={() => setLocalModal("po")}>
            <Plus size={15} /> Create PO
          </button>
        </div>
        <div className="table-card">
          <table className="data-table">
            <thead>
              <tr><th>PO #</th><th>Supplier</th><th>Units</th><th>Total Cost</th><th>Order Date</th><th>Status</th></tr>
            </thead>
            <tbody>
              {purchaseOrders.map((po) => {
                const cls = po.status === "Received" ? "pill-green" : po.status === "In Transit" ? "pill-teal" : "pill-amber";
                return (
                  <tr key={po.id}>
                    <td>{po.id}</td>
                    <td>{po.supplier}</td>
                    <td>{po.items}</td>
                    <td>{fmt(po.totalCost)}</td>
                    <td>{po.date}</td>
                    <td><span className={`pill ${cls}`}>{po.status}</span></td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        {activeModal === "po" && (
          <div className="modal-backdrop" onClick={closeModals}>
            <div className="modal-card" onClick={(e) => e.stopPropagation()}>
              <h3 style={{ marginTop: 0 }}>Create Purchase Order</h3>
              <label className="field-label">Supplier</label>
              <input className="field-input" value={poForm.supplier} onChange={(e) => setPoForm({ ...poForm, supplier: e.target.value })} />
              <label className="field-label">Units</label>
              <input className="field-input" type="number" value={poForm.items} onChange={(e) => setPoForm({ ...poForm, items: e.target.value })} />
              <label className="field-label">Total Cost ({currency})</label>
              <input className="field-input" type="number" value={poForm.totalCost} onChange={(e) => setPoForm({ ...poForm, totalCost: e.target.value })} />
              <div style={{ display: "flex", justifyContent: "flex-end", gap: 10 }}>
                <button className="btn-secondary" onClick={closeModals}>Cancel</button>
                <button
                  className="btn-action"
                  onClick={() => {
                    onAddPO({ supplier: poForm.supplier, items: Number(poForm.items) || 1, totalCost: Number(poForm.totalCost) || 0 });
                    closeModals();
                  }}
                >
                  Submit PO
                </button>
              </div>
            </div>
          </div>
        )}
      </>
    );
  }

  if (tab === "Expenses") {
    return (
      <>
        <div className="page-header" style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div>
            <h1 className="page-title">Expenses</h1>
            <p className="page-subtitle">Operational and vendor disbursements.</p>
          </div>
          <button className="btn-action" onClick={() => setLocalModal("expense")}>
            <Plus size={15} /> Log Expense
          </button>
        </div>
        <div className="table-card">
          <table className="data-table">
            <thead>
              <tr><th>Category</th><th>Vendor</th><th>Amount</th><th>Date</th><th>Notes</th></tr>
            </thead>
            <tbody>
              {expenses.map((ex) => (
                <tr key={ex.id}>
                  <td><span className="pill pill-teal">{ex.category}</span></td>
                  <td>{ex.vendor}</td>
                  <td>{fmt(ex.amount)}</td>
                  <td>{ex.date}</td>
                  <td style={{ color: "#94a3b8" }}>{ex.notes}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {activeModal === "expense" && (
          <div className="modal-backdrop" onClick={closeModals}>
            <div className="modal-card" onClick={(e) => e.stopPropagation()}>
              <h3 style={{ marginTop: 0 }}>Log Expense</h3>
              <label className="field-label">Category</label>
              <input className="field-input" value={eForm.category} onChange={(e) => setEForm({ ...eForm, category: e.target.value })} />
              <label className="field-label">Vendor</label>
              <input className="field-input" value={eForm.vendor} onChange={(e) => setEForm({ ...eForm, vendor: e.target.value })} />
              <label className="field-label">Amount ({currency})</label>
              <input className="field-input" type="number" value={eForm.amount} onChange={(e) => setEForm({ ...eForm, amount: e.target.value })} />
              <label className="field-label">Notes</label>
              <input className="field-input" value={eForm.notes} onChange={(e) => setEForm({ ...eForm, notes: e.target.value })} />
              <div style={{ display: "flex", justifyContent: "flex-end", gap: 10 }}>
                <button className="btn-secondary" onClick={closeModals}>Cancel</button>
                <button
                  className="btn-action"
                  onClick={() => {
                    if (!eForm.vendor.trim()) return;
                    onAddExpense({ category: eForm.category, vendor: eForm.vendor, amount: Number(eForm.amount) || 0, notes: eForm.notes });
                    closeModals();
                  }}
                >
                  Save Expense
                </button>
              </div>
            </div>
          </div>
        )}
      </>
    );
  }

  if (tab === "Reports") {
    const totalSales = sales.reduce((sum, s) => (s.status === "Completed" ? sum + s.total : sum), 0);
    const totalExpenses = expenses.reduce((sum, e) => sum + e.amount, 0);
    const netMargin = totalSales - totalExpenses;
    return (
      <>
        <div className="page-header" style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div>
            <h1 className="page-title">Reports</h1>
            <p className="page-subtitle">Financial summary and downloadable snapshots.</p>
          </div>
          <button className="btn-action" onClick={onExportReport}>
            <Download size={15} /> Export Sales CSV
          </button>
        </div>
        <div className="kpi-grid">
          <div className="kpi-card">
            <div className="kpi-top">Recorded Revenue</div>
            <div className="kpi-value">{fmt(totalSales)}</div>
            <span className="pill pill-green">Completed Orders</span>
          </div>
          <div className="kpi-card">
            <div className="kpi-top">Logged Expenses</div>
            <div className="kpi-value">{fmt(totalExpenses)}</div>
            <span className="pill pill-amber">Monthly Ops</span>
          </div>
          <div className="kpi-card">
            <div className="kpi-top">Net Operating Delta</div>
            <div className="kpi-value">{fmt(netMargin)}</div>
            <span className="pill pill-teal">Margin</span>
          </div>
          <div className="kpi-card">
            <div className="kpi-top">Low / Out-of-Stock</div>
            <div className="kpi-value">{products.filter((p) => p.stock <= p.reorderAt).length}</div>
            <span className="pill pill-red">Needs Reorder</span>
          </div>
        </div>
      </>
    );
  }

  if (tab === "Users") {
    return (
      <>
        <div className="page-header">
          <h1 className="page-title">Users</h1>
          <p className="page-subtitle">Role-based access control for staff accounts.</p>
        </div>
        <div className="table-card">
          <table className="data-table">
            <thead>
              <tr><th>Name</th><th>Email</th><th>Role</th><th>Last Active</th><th>Status</th><th>Action</th></tr>
            </thead>
            <tbody>
              {users.map((u) => (
                <tr key={u.id}>
                  <td><b>{u.name}</b></td>
                  <td>{u.email}</td>
                  <td><span className="pill pill-teal">{u.role}</span></td>
                  <td>{u.lastActive}</td>
                  <td><span className={`pill ${u.status === "Active" ? "pill-green" : "pill-muted"}`}>{u.status}</span></td>
                  <td><button className="btn-secondary" onClick={() => onToggleUserStatus(u.id)}>Toggle Status</button></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </>
    );
  }

  if (tab === "Audit Log") {
    return (
      <>
        <div className="page-header">
          <h1 className="page-title">Audit Log</h1>
          <p className="page-subtitle">Chronological trail of workspace actions.</p>
        </div>
        <div className="table-card">
          <table className="data-table">
            <thead>
              <tr><th>Timestamp</th><th>Actor</th><th>Action</th><th>Entity</th><th>Details</th></tr>
            </thead>
            <tbody>
              {auditLogs.map((log) => (
                <tr key={log.id}>
                  <td><code>{log.timestamp}</code></td>
                  <td><b>{log.actor}</b></td>
                  <td><span className="pill pill-teal">{log.action}</span></td>
                  <td>{log.entity}</td>
                  <td style={{ color: "#cbd5e1" }}>{log.details}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </>
    );
  }

  // Settings tab
  return (
    <>
      <div className="page-header">
        <h1 className="page-title">Settings</h1>
        <p className="page-subtitle">Configure workspace branding, currency, and alert thresholds.</p>
      </div>
      <div className="panel" style={{ maxWidth: 620 }}>
        <label className="field-label">Business Name</label>
        <input className="field-input" value={settingsDraft.businessName} onChange={(e) => setSettingsDraft({ ...settingsDraft, businessName: e.target.value })} />
        <label className="field-label">Display Currency</label>
        <select className="field-input" value={settingsDraft.currency} onChange={(e) => setSettingsDraft({ ...settingsDraft, currency: e.target.value })}>
          <option value="INR">INR (₹ / INR)</option>
          <option value="USD">USD ($)</option>
          <option value="KES">KES (Ksh)</option>
          <option value="EUR">EUR (€)</option>
        </select>
        <label className="field-label">Default Tax Rate (%)</label>
        <input className="field-input" value={settingsDraft.taxRate} onChange={(e) => setSettingsDraft({ ...settingsDraft, taxRate: e.target.value })} />
        <label className="field-label">Low Stock Alert Threshold</label>
        <input className="field-input" type="number" value={settingsDraft.lowStockThreshold} onChange={(e) => setSettingsDraft({ ...settingsDraft, lowStockThreshold: Number(e.target.value) || 5 })} />
        <label style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 18, fontSize: 13.5, cursor: "pointer" }}>
          <input type="checkbox" checked={settingsDraft.emailAlerts} onChange={(e) => setSettingsDraft({ ...settingsDraft, emailAlerts: e.target.checked })} />
          Enable automated low-stock and overdue invoice alerts
        </label>
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <button
            className="btn-action"
            onClick={() => {
              onSaveSettings(settingsDraft);
              setSettingsSaved(true);
              setTimeout(() => setSettingsSaved(false), 2500);
            }}
          >
            Save Settings
          </button>
          {settingsSaved && (
            <span style={{ display: "inline-flex", alignItems: "center", gap: 6, color: "#4ade80", fontSize: 13 }}>
              <CheckCircle2 size={15} /> Settings updated
            </span>
          )}
        </div>
      </div>
    </>
  );
}
