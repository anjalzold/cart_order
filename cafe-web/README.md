# Cafe Ordering System

**Live demo:** [https://cart-order.vercel.app](https://cart-order.vercel.app)

## What it does
An online cafe ordering app where customers can browse the menu and order drinks and bakery items easily. Staff can view incoming orders and update each order's status as it moves from received to ready and completed.

## Features
- Simple, responsive menu and cart experience for customers
- Password-protected admin view for staff to manage incoming orders
- Order status tracking (`received` → `ready` → `completed`)
- Request validation with Zod and persistent data storage with Drizzle ORM and Turso

## Built with
- Next.js
- TypeScript
- Drizzle ORM
- Turso
- Zod
- Vercel

## Screenshots
![Desktop menu view](laptopMenu.png)
![Mobile menu view](mobileMenu.png)
![Order details view](orderItem.png)

## What I learned
- Implementing shopping cart state and checkout flow
- Connecting and querying a database with Drizzle ORM and Turso
- Writing end-to-end features with TypeScript and Next.js
- Protecting admin routes and managing order status updates

## What I'd add next
- Admin controls to add, edit, and remove menu items
- A more visual menu layout with images for customers
- Session- and cookie-based authentication for persistent, more secure admin login