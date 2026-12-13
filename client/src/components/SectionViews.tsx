import { useState } from "react";
import { Download, Plus } from "lucide-react";
import {
  AuditEntry,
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
  products: Product[];
  sales: Sale[];
  customers: Customer[];
  invoices: Invoice[];
  suppliers: Supplier[];
  purchaseOrders: PurchaseOrder[];
  expenses: Expense[];
  users: TeamUser[];
  auditLogs: AuditEntry[];
  onAddProduct: (p: Omit<Product, "id">) => void;
  onAddSale: (s: Omit<Sale, "id" | "date">) => void;
  onAddCustomer: (c: Omit<Customer, "id" | "orders" | "spent">) => void;
  onToggleInvoicePaid: (id: string) => void;
  onAddPO: (po: Omit<PurchaseOrder, "id" | "date" | "status">) => void;
  onAddExpense: (e: Omit<Expense, "id" | "date">) => void;
  onToggleUserStatus: (id: number) => void;
  onExportReport: () => void;
}

export function SectionViews({
  tab,
  products,
  sales,
  customers,
  invoices,
  suppliers,
  purchaseOrders,
  expenses,
  users,
  auditLogs,
  onAddProduct,
  onAddSale,
  onAddCustomer,
  onToggleInvoicePaid,
  onAddPO,
  onAddExpense,
  onToggleUserStatus,
  onExportReport,
}: SectionViewsProps) {
  const [query, setQuery] = useState("");
  const [modal, setModal] = useState<"product" | "sale" | "customer" | "po" | "expense" | null>(null);

  const [pForm, setPForm] = useState({ sku: "BF-108", name: "", category: "Hardware", price: "95", stock: "25", supplier: "Apex Electronics" });
  const [sForm, setSForm] = useState({ customer: "Northstar Retail", items: "4", total: "480", payment: "Card" as Sale["payment"] });
  const [cForm, setCForm] = useState({ name: "", email: "", phone: "", segment: "Retail" as Customer["segment"] });
  const [poForm, setPoForm] = useState({ supplier: "Apex Electronics", items: "30", totalCost: "1850" });
  const [eForm, setEForm] = useState({ category: "Operations", vendor: "", amount: "220", notes: "" });

  const q = query.trim().toLowerCase();

  if (tab === "Inventory") {
    const filtered = products.filter(
      (p) => p.name.toLowerCase().includes(q) || p.sku.toLowerCase().includes(q) || p.category.toLowerCase().includes(q),
    );
    return (
      <>
        <div className="page-header">
          <div>
            <h1 className="page-title">Inventory</h1>
            <p className="page-subtitle">Track SKUs, stock levels, and reorder thresholds</p>
          </div>
          <div className="toolbar">
            <input className="search-input" placeholder="Search SKU, name, category..." value={query} onChange={(e) => setQuery(e.target.value)} />
            <button className="btn-action" onClick={() => setModal("product")}>
              <Plus size={16} /> Add Product
            </button>
          </div>
        </div>
        <div className="panel">
          <table className="data-table">
            <thead>
              <tr>
                <th>SKU</th>
                <th>Product</th>
                <th>Category</th>
                <th>Supplier</th>
                <th>Unit Price</th>
                <th>Stock</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((p) => {
                const status = p.stock === 0 ? ["Out of Stock", "pill-red"] : p.stock <= p.reorderAt ? ["Low Stock", "pill-amber"] : ["In Stock", "pill-green"];
                return (
                  <tr key={p.id}>
                    <td><code>{p.sku}</code></td>
                    <td><b>{p.name}</b></td>
                    <td>{p.category}</td>
                    <td>{p.supplier}</td>
                    <td>${p.price.toFixed(2)}</td>
                    <td>{p.stock}</td>
                    <td><span className={`pill ${status[1]}`}>{status[0]}</span></td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        {modal === "product" && (
          <div className="modal-backdrop" onClick={() => setModal(null)}>
            <div className="modal-card" onClick={(e) => e.stopPropagation()}>
              <h3 style={{ marginTop: 0 }}>Add Product</h3>
              <label className="field-label">SKU</label>
              <input className="field-input" value={pForm.sku} onChange={(e) => setPForm({ ...pForm, sku: e.target.value })} />
              <label className="field-label">Name</label>
              <input className="field-input" placeholder="Product name" value={pForm.name} onChange={(e) => setPForm({ ...pForm, name: e.target.value })} />
              <label className="field-label">Price ($)</label>
              <input className="field-input" type="number" value={pForm.price} onChange={(e) => setPForm({ ...pForm, price: e.target.value })} />
              <label className="field-label">Initial Stock</label>
              <input className="field-input" type="number" value={pForm.stock} onChange={(e) => setPForm({ ...pForm, stock: e.target.value })} />
              <div className="toolbar" style={{ justifyContent: "flex-end" }}>
                <button className="btn-secondary" onClick={() => setModal(null)}>Cancel</button>
                <button
                  className="btn-action"
                  onClick={() => {
                    if (!pForm.name.trim()) return;
                    onAddProduct({
                      sku: pForm.sku || "BF-NEW",
                      name: pForm.name.trim(),
                      category: pForm.category,
                      price: Number(pForm.price) || 0,
                      stock: Number(pForm.stock) || 0,
                      reorderAt: 15,
                      supplier: pForm.supplier,
                    });
                    setModal(null);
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
    const filtered = sales.filter((s) => s.id.toLowerCase().includes(q) || s.customer.toLowerCase().includes(q));
    return (
      <>
        <div className="page-header">
          <div>
            <h1 className="page-title">Sales</h1>
            <p className="page-subtitle">Completed transactions and order totals</p>
          </div>
          <div className="toolbar">
            <input className="search-input" placeholder="Search order or customer..." value={query} onChange={(e) => setQuery(e.target.value)} />
            <button className="btn-action" onClick={() => setModal("sale")}>
              <Plus size={16} /> Record Sale
            </button>
          </div>
        </div>
        <div className="panel">
          <table className="data-table">
            <thead>
              <tr><th>Order</th><th>Customer</th><th>Items</th><th>Payment</th><th>Total</th><th>Date</th><th>Status</th></tr>
            </thead>
            <tbody>
              {filtered.map((s) => (
                <tr key={s.id}>
                  <td><code>{s.id}</code></td>
                  <td><b>{s.customer}</b></td>
                  <td>{s.items}</td>
                  <td>{s.payment}</td>
                  <td>${s.total.toLocaleString(undefined, { minimumFractionDigits: 2 })}</td>
                  <td>{s.date}</td>
                  <td><span className={`pill ${s.status === "Completed" ? "pill-green" : "pill-red"}`}>{s.status}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {modal === "sale" && (
          <div className="modal-backdrop" onClick={() => setModal(null)}>
            <div className="modal-card" onClick={(e) => e.stopPropagation()}>
              <h3 style={{ marginTop: 0 }}>Record Sale</h3>
              <label className="field-label">Customer</label>
              <input className="field-input" value={sForm.customer} onChange={(e) => setSForm({ ...sForm, customer: e.target.value })} />
              <label className="field-label">Items</label>
              <input className="field-input" type="number" value={sForm.items} onChange={(e) => setSForm({ ...sForm, items: e.target.value })} />
              <label className="field-label">Total ($)</label>
              <input className="field-input" type="number" value={sForm.total} onChange={(e) => setSForm({ ...sForm, total: e.target.value })} />
              <label className="field-label">Payment Method</label>
              <select className="field-input" value={sForm.payment} onChange={(e) => setSForm({ ...sForm, payment: e.target.value as Sale["payment"] })}>
                <option value="Card">Card</option>
                <option value="UPI">UPI</option>
                <option value="Bank Transfer">Bank Transfer</option>
                <option value="Cash">Cash</option>
              </select>
              <div className="toolbar" style={{ justifyContent: "flex-end" }}>
                <button className="btn-secondary" onClick={() => setModal(null)}>Cancel</button>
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
                    setModal(null);
                  }}
                >
                  Confirm Sale
                </button>
              </div>
            </div>
          </div>
        )}
      </>
    );
  }

  if (tab === "Customers") {
    const filtered = customers.filter((c) => c.name.toLowerCase().includes(q) || c.email.toLowerCase().includes(q));
    return (
      <>
        <div className="page-header">
          <div>
            <h1 className="page-title">Customers</h1>
            <p className="page-subtitle">Active business accounts and lifetime value</p>
          </div>
          <div className="toolbar">
            <input className="search-input" placeholder="Search customer..." value={query} onChange={(e) => setQuery(e.target.value)} />
            <button className="btn-action" onClick={() => setModal("customer")}>
              <Plus size={16} /> Add Customer
            </button>
          </div>
        </div>
        <div className="panel">
          <table className="data-table">
            <thead>
              <tr><th>Customer</th><th>Email</th><th>Phone</th><th>Segment</th><th>Orders</th><th>Lifetime Spend</th></tr>
            </thead>
            <tbody>
              {filtered.map((c) => (
                <tr key={c.id}>
                  <td><b>{c.name}</b></td>
                  <td>{c.email}</td>
                  <td>{c.phone}</td>
                  <td><span className="pill pill-teal">{c.segment}</span></td>
                  <td>{c.orders}</td>
                  <td>${c.spent.toLocaleString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {modal === "customer" && (
          <div className="modal-backdrop" onClick={() => setModal(null)}>
            <div className="modal-card" onClick={(e) => e.stopPropagation()}>
              <h3 style={{ marginTop: 0 }}>Add Customer</h3>
              <label className="field-label">Business / Customer Name</label>
              <input className="field-input" value={cForm.name} onChange={(e) => setCForm({ ...cForm, name: e.target.value })} />
              <label className="field-label">Email</label>
              <input className="field-input" value={cForm.email} onChange={(e) => setCForm({ ...cForm, email: e.target.value })} />
              <label className="field-label">Phone</label>
              <input className="field-input" value={cForm.phone} onChange={(e) => setCForm({ ...cForm, phone: e.target.value })} />
              <div className="toolbar" style={{ justifyContent: "flex-end" }}>
                <button className="btn-secondary" onClick={() => setModal(null)}>Cancel</button>
                <button
                  className="btn-action"
                  onClick={() => {
                    if (!cForm.name.trim()) return;
                    onAddCustomer(cForm);
                    setModal(null);
                  }}
                >
                  Save Customer
                </button>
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
          <div>
            <h1 className="page-title">Invoices</h1>
            <p className="page-subtitle">Billing statuses and payment due dates</p>
          </div>
        </div>
        <div className="panel">
          <table className="data-table">
            <thead>
              <tr><th>Invoice</th><th>Customer</th><th>Amount</th><th>Issued</th><th>Due Date</th><th>Status</th><th>Action</th></tr>
            </thead>
            <tbody>
              {invoices.map((inv) => {
                const cls = inv.status === "Paid" ? "pill-green" : inv.status === "Overdue" ? "pill-red" : "pill-amber";
                return (
                  <tr key={inv.id}>
                    <td><code>{inv.id}</code></td>
                    <td><b>{inv.customer}</b></td>
                    <td>${inv.amount.toLocaleString(undefined, { minimumFractionDigits: 2 })}</td>
                    <td>{inv.issued}</td>
                    <td>{inv.due}</td>
                    <td><span className={`pill ${cls}`}>{inv.status}</span></td>
                    <td>
                      {inv.status !== "Paid" && (
                        <button className="btn-secondary" onClick={() => onToggleInvoicePaid(inv.id)}>
                          Mark Paid
                        </button>
                      )}
                    </td>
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
          <div>
            <h1 className="page-title">Suppliers</h1>
            <p className="page-subtitle">Vendor contacts and fulfillment lead times</p>
          </div>
        </div>
        <div className="panel">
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
        <div className="page-header">
          <div>
            <h1 className="page-title">Purchase Orders</h1>
            <p className="page-subtitle">Inbound stock replenishment tracking</p>
          </div>
          <button className="btn-action" onClick={() => setModal("po")}>
            <Plus size={16} /> Create PO
          </button>
        </div>
        <div className="panel">
          <table className="data-table">
            <thead>
              <tr><th>PO #</th><th>Supplier</th><th>Units</th><th>Total Cost</th><th>Order Date</th><th>Status</th></tr>
            </thead>
            <tbody>
              {purchaseOrders.map((po) => {
                const cls = po.status === "Received" ? "pill-green" : po.status === "In Transit" ? "pill-teal" : "pill-amber";
                return (
                  <tr key={po.id}>
                    <td><code>{po.id}</code></td>
                    <td><b>{po.supplier}</b></td>
                    <td>{po.items}</td>
                    <td>${po.totalCost.toLocaleString(undefined, { minimumFractionDigits: 2 })}</td>
                    <td>{po.date}</td>
                    <td><span className={`pill ${cls}`}>{po.status}</span></td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        {modal === "po" && (
          <div className="modal-backdrop" onClick={() => setModal(null)}>
            <div className="modal-card" onClick={(e) => e.stopPropagation()}>
              <h3 style={{ marginTop: 0 }}>Create Purchase Order</h3>
              <label className="field-label">Supplier</label>
              <input className="field-input" value={poForm.supplier} onChange={(e) => setPoForm({ ...poForm, supplier: e.target.value })} />
              <label className="field-label">Units</label>
              <input className="field-input" type="number" value={poForm.items} onChange={(e) => setPoForm({ ...poForm, items: e.target.value })} />
              <label className="field-label">Total Cost ($)</label>
              <input className="field-input" type="number" value={poForm.totalCost} onChange={(e) => setPoForm({ ...poForm, totalCost: e.target.value })} />
              <div className="toolbar" style={{ justifyContent: "flex-end" }}>
                <button className="btn-secondary" onClick={() => setModal(null)}>Cancel</button>
                <button
                  className="btn-action"
                  onClick={() => {
                    onAddPO({ supplier: poForm.supplier, items: Number(poForm.items) || 1, totalCost: Number(poForm.totalCost) || 0 });
                    setModal(null);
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
        <div className="page-header">
          <div>
            <h1 className="page-title">Expenses</h1>
            <p className="page-subtitle">Operational and vendor disbursements</p>
          </div>
          <button className="btn-action" onClick={() => setModal("expense")}>
            <Plus size={16} /> Log Expense
          </button>
        </div>
        <div className="panel">
          <table className="data-table">
            <thead>
              <tr><th>Category</th><th>Vendor</th><th>Amount</th><th>Date</th><th>Notes</th></tr>
            </thead>
            <tbody>
              {expenses.map((ex) => (
                <tr key={ex.id}>
                  <td><span className="pill pill-teal">{ex.category}</span></td>
                  <td><b>{ex.vendor}</b></td>
                  <td>${ex.amount.toFixed(2)}</td>
                  <td>{ex.date}</td>
                  <td style={{ color: "#94a3b8" }}>{ex.notes}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {modal === "expense" && (
          <div className="modal-backdrop" onClick={() => setModal(null)}>
            <div className="modal-card" onClick={(e) => e.stopPropagation()}>
              <h3 style={{ marginTop: 0 }}>Log Expense</h3>
              <label className="field-label">Category</label>
              <input className="field-input" value={eForm.category} onChange={(e) => setEForm({ ...eForm, category: e.target.value })} />
              <label className="field-label">Vendor</label>
              <input className="field-input" value={eForm.vendor} onChange={(e) => setEForm({ ...eForm, vendor: e.target.value })} />
              <label className="field-label">Amount ($)</label>
              <input className="field-input" type="number" value={eForm.amount} onChange={(e) => setEForm({ ...eForm, amount: e.target.value })} />
              <label className="field-label">Notes</label>
              <input className="field-input" value={eForm.notes} onChange={(e) => setEForm({ ...eForm, notes: e.target.value })} />
              <div className="toolbar" style={{ justifyContent: "flex-end" }}>
                <button className="btn-secondary" onClick={() => setModal(null)}>Cancel</button>
                <button
                  className="btn-action"
                  onClick={() => {
                    if (!eForm.vendor.trim()) return;
                    onAddExpense({ category: eForm.category, vendor: eForm.vendor, amount: Number(eForm.amount) || 0, notes: eForm.notes });
                    setModal(null);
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
        <div className="page-header">
          <div>
            <h1 className="page-title">Reports</h1>
            <p className="page-subtitle">Financial summary and downloadable snapshots</p>
          </div>
          <button className="btn-action" onClick={onExportReport}>
            <Download size={16} /> Export Sales CSV
          </button>
        </div>
        <div className="kpi-grid">
          <div className="kpi-card">
            <div className="kpi-top">Recorded Demo Revenue</div>
            <div className="kpi-value">${totalSales.toLocaleString(undefined, { minimumFractionDigits: 2 })}</div>
            <span className="pill pill-green">Healthy</span>
          </div>
          <div className="kpi-card">
            <div className="kpi-top">Logged Expenses</div>
            <div className="kpi-value">${totalExpenses.toLocaleString(undefined, { minimumFractionDigits: 2 })}</div>
            <span className="pill pill-amber">Monthly Ops</span>
          </div>
          <div className="kpi-card">
            <div className="kpi-top">Net Operating Delta</div>
            <div className="kpi-value">${netMargin.toLocaleString(undefined, { minimumFractionDigits: 2 })}</div>
            <span className="pill pill-teal">Positive</span>
          </div>
          <div className="kpi-card">
            <div className="kpi-top">Low / Out-of-Stock SKUs</div>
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
          <div>
            <h1 className="page-title">Users</h1>
            <p className="page-subtitle">Role-based access control for staff accounts</p>
          </div>
        </div>
        <div className="panel">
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
                  <td><span className={`pill ${u.status === "Active" ? "pill-green" : "pill-red"}`}>{u.status}</span></td>
                  <td>
                    <button className="btn-secondary" onClick={() => onToggleUserStatus(u.id)}>
                      Toggle Status
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </>
    );
  }

  return (
    <>
      <div className="page-header">
        <div>
          <h1 className="page-title">Audit Log</h1>
          <p className="page-subtitle">Chronological trail of workspace changes (live in demo session)</p>
        </div>
      </div>
      <div className="panel">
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
