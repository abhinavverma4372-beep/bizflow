import "dotenv/config";
import cors from "cors";
import express from "express";
import { PrismaClient } from "@prisma/client";

const app = express();
const prisma = new PrismaClient();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

app.get("/api/health", (_req, res) => {
  res.json({ status: "ok", service: "bizflow-api" });
});

app.get("/api/dashboard/summary", async (_req, res) => {
  try {
    const [salesAgg, productsCount, customersCount, recentSales] = await Promise.all([
      prisma.sale.aggregate({ _sum: { total: true }, _count: { id: true } }),
      prisma.product.count(),
      prisma.customer.count(),
      prisma.sale.findMany({ take: 5, orderBy: { createdAt: "desc" }, include: { customer: true } }),
    ]);
    res.json({
      revenue: salesAgg._sum.total || 0,
      salesCount: salesAgg._count.id || 0,
      productsCount,
      customersCount,
      recentSales,
    });
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch dashboard summary", detail: err.message });
  }
});

app.get("/api/products", async (_req, res) => {
  const products = await prisma.product.findMany({ include: { supplier: true }, orderBy: { id: "asc" } });
  res.json(products);
});

app.post("/api/products", async (req, res) => {
  const product = await prisma.product.create({ data: req.body });
  await prisma.auditLog.create({
    data: { action: "CREATE_PRODUCT", entity: "Product", details: `Added ${product.name} (${product.sku})` },
  });
  res.status(201).json(product);
});

app.get("/api/sales", async (_req, res) => {
  const sales = await prisma.sale.findMany({ include: { customer: true }, orderBy: { createdAt: "desc" } });
  res.json(sales);
});

app.get("/api/customers", async (_req, res) => {
  const customers = await prisma.customer.findMany({ orderBy: { id: "asc" } });
  res.json(customers);
});

app.get("/api/invoices", async (_req, res) => {
  const invoices = await prisma.invoice.findMany({ include: { customer: true }, orderBy: { createdAt: "desc" } });
  res.json(invoices);
});

app.get("/api/suppliers", async (_req, res) => {
  const suppliers = await prisma.supplier.findMany({ orderBy: { id: "asc" } });
  res.json(suppliers);
});

app.get("/api/purchase-orders", async (_req, res) => {
  const pos = await prisma.purchaseOrder.findMany({ include: { supplier: true }, orderBy: { createdAt: "desc" } });
  res.json(pos);
});

app.get("/api/expenses", async (_req, res) => {
  const expenses = await prisma.expense.findMany({ orderBy: { incurredAt: "desc" } });
  res.json(expenses);
});

app.get("/api/users", async (_req, res) => {
  const users = await prisma.user.findMany({ orderBy: { id: "asc" } });
  res.json(users);
});

app.get("/api/audit-logs", async (_req, res) => {
  const logs = await prisma.auditLog.findMany({ include: { user: true }, orderBy: { createdAt: "desc" } });
  res.json(logs);
});

app.listen(PORT, () => {
  console.log(`BizFlow API running on http://localhost:${PORT}`);
});
