# BizFlow — Business Management Platform

A modern, full-featured business management platform designed to help manage products, sales, suppliers, customers, stock levels, purchase orders, invoices, expenses, and analytics from a centralized system.

**Live Demo:** https://abhinavverma4372-beep.github.io/bizflow/

## Tech Stack

- **Frontend:** React 18, TypeScript, Vite, Lucide Icons, Custom SVG Charts
- **Backend:** Node.js, Express.js
- **ORM & Database:** Prisma ORM, PostgreSQL

## Features

- **Login & Live Demo Mode:** One-click sandbox mode populated with sample business data.
- **Dashboard:** KPI cards (Revenue, Sales, Products, Customers) + 6-month Monthly Sales trend chart + Recent Sales.
- **Operations:** Inventory SKU tracking with reorder alerts, Sales recording, Customer CRM, Invoice tracking, Suppliers, Purchase Orders, Expenses, CSV Reports, User roles, and live Audit Log.

## Local Setup

```bash
# 1. Frontend
cd client
npm install
npm run dev

# 2. Backend API (requires PostgreSQL DATABASE_URL in server/.env)
cd server
npm install
npx prisma generate
npm run dev
```
