# Cafe Ordering System

**Live demo:** https://cart-order.vercel.app

## What it does
An online ordering system for cafes. Customers pick drinks and bakery items
and place an order in a few taps. Staff see new orders on a protected page
and mark them ready, then completed.

## Features
- Menu loaded from a database
- Cart with add and remove, and a running total
- Prices calculated on the server, so they can't be changed from the browser
- Every order is validated, then saved all together or not at all
- Password-protected staff page to view orders and update their status

## Built with
Next.js, TypeScript, Drizzle ORM, Turso, Zod, Vercel

## Screenshots
![Menu on a laptop](laptopMenu.png)
![Menu on a phone](mobileMenu.png)
![Order screen](orderItem.png)

## What I learned
- Why the server must look up prices and never trust the browser
- How a transaction stops an order from being half saved
- Protecting routes on the server, not just hiding a page
- Using TypeScript types from the database schema across the whole app

## What I'd add next
- Menu management for the cafe admin
- A more visual menu for customers
- Staff login with sessions and cookies

**Demo video:**

https://github.com/user-attachments/assets/29a408dc-81e9-4fd0-b89c-30ef28af29bd