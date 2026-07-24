# Mini ERP + CRM Operations Portal
## Project Overview
Mini ERP + CRM Operations Portal is a full-stack web application developed for wholesale and distribution business operations.
The system helps internal teams manage customers, products, inventory, sales challans, and accounts through a simple admin-style dashboard.
The main goal of this project is to demonstrate full-stack development, REST APIs, frontend UI, and real-world business workflow implementation.
---
## Tech Stack
### Frontend
- React JS
- Vite
- HTML
- CSS
- JavaScript
- React Router

### Backend
- Node.js
- Express.js
- REST APIs

### Development Tools
- VS Code
- GitHub
- Postman
---
# Modules
## 1. Authentication & Role Management
Roles:
- Admin
- Sales
- Warehouse
- Accounts

Features:
- Login functionality
- Role-based dashboard access
- Logout functionality

---

## 2. Customer CRM Module
Features:
- Add Customer
- Edit Customer
- Delete Customer
- Search Customer
- View Customer Details
- Follow-up Notes Management

Customer Details:
- Customer Name
- Mobile Number
- Email
- Business Name
- GST Number
- Customer Type
- Address
- Status
- Follow-up Date
- Notes

---
## 3. Product Management Module

Features:
- Add Product
- Edit Product
- Delete Product
- Product Listing

Product Details:
- Product Name
- SKU / Product Code
- Category
- Unit Price
- Current Stock
- Minimum Stock Alert
- Warehouse Location

---

## 4. Inventory / Warehouse Module

Features:
- Stock IN
- Stock OUT
- Inventory Movement Tracking

Inventory Log Contains:
- Product
- Quantity Changed
- Movement Type
- Reason
- Created By
- Date


---

## 5. Sales Challan Module

Features:
- Select Customer
- Add Multiple Products
- Add Product Quantity
- Automatic Challan Number Generation
- Draft Challan
- Confirmed Challan
- Cancelled Challan

Business Logic:
- Stock reduces automatically after confirmed challan
- Prevents negative stock
- Shows error when stock is insufficient
---

## 6. Accounts Module

Features:
- Sales Summary
- Invoice Details
- Confirmed Bills Tracking
---

# Project Structure
# How to Run Project

## Backend Setup

```bash
cd backend
npm install
node server.js
# Future Improvements

- PostgreSQL / MySQL Database Integration
- JWT Authentication
- Cloud Deployment
- Invoice PDF Export
- Product Image Upload
# Conclusion

Mini ERP + CRM Operations Portal provides a complete workflow for customer management, product management, inventory tracking, sales challan processing and accounts management.

This project demonstrates full-stack development skills including React frontend, Node.js backend, REST APIs and real-world business workflow implementation.
