# Pizza Hub – Client

Pizza Hub is a full-stack pizza ordering platform where customers can browse the menu and place orders, vendors can manage their own menu items and orders, and admins can oversee users, transactions, and the entire catalog — all from role-based dashboards.

This repository contains the client-side application built with Next.js.

---

## Important Features

- ** Full Menu Browsing** – Browse pizzas by category, view details, and place orders with a dialog-based order form.
- **Authentication** – Secure sign-up / login powered by Better Auth (with MongoDB adapter).
- **Role-Based Access Control** – Three roles with dedicated dashboards:
  - **Customer** – view orders, manage profile
  - **Vendor** – add/edit/delete menu items, manage orders, subscription page
  - **Admin** – manage users, menu items, transactions, and profile
- **Stripe Payments** – Checkout sessions and payment success flow via Stripe.
- **Dashboard Statistics** – Stat cards and analytics for admin, vendor, and customer dashboards.
- **Dark / Light Theme** – Theme toggle with `next-themes`.
- **Animated UI** – Smooth page and section animations with Framer Motion.
- **Toast Notifications** – User feedback with `react-hot-toast`.
- **Responsive Design** – Mobile-friendly navbar with sheet-based sidebar.
- **Error & Loading States** – Custom `error.tsx`, `not-found.tsx`, and `loading.tsx` routes, plus blocked-user and unauthorized pages.
- **Image Upload** – Menu item image hosting via ImgBB.

---

## Technology Stack

### Core

Technology ---------------- Purpose 
|----------------------------------------------|
Next.js 16 (App Router) --- React framework 
React 19 -------------------UI library 
TypeScript -----------------Type safety 
Tailwind CSS v4 ----------- Styling 
|----------------------------------------------|

### Key npm Packages

**UI & Styling**
- `shadcn` + `radix-ui` – component primitives
- `@base-ui/react` – unstyled UI components
- `class-variance-authority`, `tailwind-merge`, `cn` – class utilities
- `tw-animate-css` – animations
- `lucide-react` – icons
- `framer-motion` – motion animations
- `styled-components` – styled components
- `next-themes` – theme management
- `react-hot-toast` – toast notifications

**Authentication**
- `better-auth` – authentication framework
- `@better-auth/mongo-adapter` – MongoDB session/user storage

**Database & Data**
- `mongodb` – MongoDB driver (used by Better Auth)

**Payments**
- `stripe` (server) – Stripe API integration
- `@stripe/stripe-js` – Stripe client-side

**Dev Tooling**
- `eslint` + `eslint-config-next` – linting
- `prettier` + `prettier-plugin-tailwindcss` – formatting
- `typescript` – type checking (`npm run typecheck`)

---

## Live Website Link

**Live Site:** --------> https://pizza-hub-client-ten.vercel.app/
**Live server:** ------> https://pizza-hub-server-five.vercel.app/

---

## 📂 Repository Links

**Client Repository** -----> https://github.com/MD-Shourv-00/pizza-hub-client
**Server Repository** -----> https://github.com/MD-Shourv-00/pizza-hub-server

---