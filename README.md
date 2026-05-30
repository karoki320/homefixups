# Homefixups Hardware — Full-Stack E-Commerce Platform

Premium e-commerce website for Homefixups Hardware, Nairobi. Built with React + Vite (frontend) and Node.js + Express + PostgreSQL (backend).

---

## Project Structure

```
homefixups/
├── client/          # React + Vite frontend
│   ├── src/
│   │   ├── components/
│   │   │   ├── layout/    # Navbar, Footer, MainLayout, AdminLayout
│   │   │   ├── product/   # ProductCard
│   │   │   └── ui/        # ProtectedRoute, AdminRoute
│   │   ├── context/       # CartContext, AuthContext
│   │   ├── data/          # Mock product/category data
│   │   └── pages/
│   │       ├── admin/     # Full admin dashboard pages
│   │       └── ...        # Customer-facing pages
│   ├── tailwind.config.js
│   ├── vite.config.js
│   └── package.json
│
└── server/          # Node.js + Express backend
    ├── config/
    │   ├── db.js          # PostgreSQL pool
    │   └── migrate.js     # DB schema migration
    ├── middleware/
    │   └── auth.js        # JWT protect, adminOnly, staffOrAdmin
    ├── routes/
    │   ├── auth.js        # Register, login, me, change-password
    │   ├── products.js    # CRUD with filters, pagination
    │   ├── categories.js
    │   ├── orders.js      # Order creation, tracking, admin management
    │   ├── payments.js    # M-Pesa STK Push + callback
    │   ├── customers.js   # Admin customer list
    │   ├── analytics.js   # Overview, charts, top products
    │   ├── reviews.js
    │   ├── promotions.js  # Coupon codes
    │   ├── blog.js
    │   └── upload.js      # Cloudinary image upload
    └── server.js
```

---

## Quick Start

### 1. Prerequisites
- Node.js 18+
- PostgreSQL 14+
- npm or yarn

### 2. Backend Setup

```bash
cd server
cp .env.example .env
# Edit .env with your database credentials and API keys
npm install
node config/migrate.js     # Run DB migrations
node config/seed.js        # (Optional) Seed sample data
npm run dev                # Starts on http://localhost:5000
```

### 3. Frontend Setup

```bash
cd client
cp .env.example .env
# Edit VITE_API_URL if needed
npm install
npm run dev                # Starts on http://localhost:3000
```

---

## Environment Variables

### Server (`server/.env`)
| Variable | Description |
|---|---|
| `DATABASE_URL` | PostgreSQL connection string |
| `JWT_SECRET` | Secret key for JWT signing |
| `MPESA_CONSUMER_KEY` | Safaricom Daraja consumer key |
| `MPESA_CONSUMER_SECRET` | Safaricom Daraja consumer secret |
| `MPESA_SHORTCODE` | Business shortcode |
| `MPESA_PASSKEY` | M-Pesa passkey |
| `CLOUDINARY_*` | Cloudinary credentials for image uploads |
| `SMTP_*` | Email SMTP config |
| `CLIENT_URL` | Frontend URL for CORS |

### Client (`client/.env`)
| Variable | Description |
|---|---|
| `VITE_API_URL` | Backend API URL (default: `/api`) |

---

## API Endpoints

### Auth
| Method | Endpoint | Access |
|---|---|---|
| POST | `/api/auth/register` | Public |
| POST | `/api/auth/login` | Public |
| GET | `/api/auth/me` | Authenticated |
| PATCH | `/api/auth/me` | Authenticated |
| POST | `/api/auth/change-password` | Authenticated |

### Products
| Method | Endpoint | Access |
|---|---|---|
| GET | `/api/products` | Public |
| GET | `/api/products/:id` | Public |
| POST | `/api/products` | Admin/Staff |
| PATCH | `/api/products/:id` | Admin/Staff |
| DELETE | `/api/products/:id` | Admin only |

### Orders
| Method | Endpoint | Access |
|---|---|---|
| POST | `/api/orders` | Authenticated |
| GET | `/api/orders` | Auth (own) / Admin (all) |
| GET | `/api/orders/:id` | Auth (own) / Admin |
| PATCH | `/api/orders/:id/status` | Admin/Staff |

### Payments
| Method | Endpoint | Access |
|---|---|---|
| POST | `/api/payments/mpesa/stk-push` | Authenticated |
| POST | `/api/payments/mpesa/callback` | Public (Safaricom webhook) |

### Admin
| Method | Endpoint | Access |
|---|---|---|
| GET | `/api/analytics/overview` | Admin/Staff |
| GET | `/api/analytics/sales-chart` | Admin/Staff |
| GET | `/api/analytics/top-products` | Admin/Staff |
| GET | `/api/customers` | Admin/Staff |
| GET/POST/PATCH/DELETE | `/api/promotions` | Admin/Staff |
| GET/POST/PATCH/DELETE | `/api/blog` | Admin/Staff |

---

## Admin Panel

Access at `/admin` — requires user with `role: 'admin'`.

| Page | Path | Features |
|---|---|---|
| Dashboard | `/admin` | Revenue stats, sales chart, recent orders, low stock alerts |
| Products | `/admin/products` | List, search, filter, toggle active, delete |
| Add/Edit Product | `/admin/products/new` or `/admin/products/:id/edit` | Full form with images, specs, features |
| Orders | `/admin/orders` | List with status filters, summary cards |
| Order Detail | `/admin/orders/:id` | Status update, order progress timeline |
| Customers | `/admin/customers` | Customer list with order stats |
| Inventory | `/admin/inventory` | Inline stock editing, low stock alerts |
| Analytics | `/admin/analytics` | Revenue charts, category breakdown, top products |
| Promotions | `/admin/promotions` | Create/toggle/delete coupon codes |
| Blog | `/admin/blog` | Post management, publish/draft toggle |
| Settings | `/admin/settings` | Store info, shipping, social media, admins |

---

## Production Deployment

### Frontend (Vercel / Netlify)
```bash
cd client
npm run build
# Deploy the `dist/` folder
```

### Backend (Railway / Render / EC2)
```bash
cd server
NODE_ENV=production node server.js
```

### Database
- Use a managed PostgreSQL service (Railway, Supabase, AWS RDS, Neon)
- Run `node config/migrate.js` after first deploy

### Environment Notes for Production
- Set `NODE_ENV=production`
- Change M-Pesa sandbox URLs to production (`api.safaricom.co.ke`)
- Enable SSL on PostgreSQL connection
- Set `CLIENT_URL` to your production frontend domain
- Use a strong `JWT_SECRET` (min 32 chars random string)

---

## Brand Info

- **Company:** Homefixups Hardware
- **Phone:** 0707 156 062 / 0713 112 407
- **Address:** Familia Business Center, Mfangano-Luthuli Lane, opposite Sheraton Hotel, Shop M2/3, 1st Floor, Nairobi
- **TikTok:** @homefixups_hardware
- **Instagram:** @homefixups
- **Colors:** Navy (#1a2e5a) · Green (#5cb85c) · Gold (#c9a84c)
