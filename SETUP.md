# Homefixups Hardware — Full Setup & Deployment Guide

This guide walks you through setting up the project from scratch:
**GitHub → Supabase → Vercel → M-Pesa → Live**.

---

## What You'll Need

- A GitHub account → https://github.com
- A Supabase account (free) → https://supabase.com
- A Vercel account (free) → https://vercel.com
- A Safaricom Daraja API account (for M-Pesa) → https://developer.safaricom.co.ke

---

## Step 1 — Push Your Code to GitHub

1. Go to https://github.com/new and create a new **private** repository
   - Name it: `homefixups`
   - Leave it empty (no README, no .gitignore)
   - Click **Create repository**

2. Copy the repository URL (e.g. `https://github.com/YOUR_USERNAME/homefixups.git`)

3. Open a terminal in your `homefixups` folder and run:

```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/homefixups.git
git push -u origin main
```

Your code is now on GitHub. ✓

---

## Step 2 — Set Up Supabase

### 2.1 Create the Project

1. Go to https://supabase.com → Sign in → **New Project**
2. Choose your organization
3. Fill in:
   - **Name**: `homefixups`
   - **Database Password**: Choose a strong password and **save it**
   - **Region**: Choose one closest to Kenya (e.g. West Europe or US East)
4. Click **Create new project** and wait ~2 minutes

### 2.2 Run the Database Schema

1. In your Supabase project, click **SQL Editor** in the left sidebar
2. Click **New Query**
3. Open the file `supabase/schema.sql` from your project folder
4. Copy all the content and paste it into the SQL editor
5. Click **Run** (or press Ctrl+Enter)

This creates all tables, policies, triggers, and sample data. ✓

### 2.3 Set Up Storage (for product images)

1. Click **Storage** in the left sidebar
2. Click **New bucket**
3. Name: `product-images`
4. Make it **Public** (toggle on)
5. Click **Save**

### 2.4 Get Your API Keys

1. Click **Settings** (gear icon) → **API**
2. Copy these three values:
   - **Project URL** → this is your `NEXT_PUBLIC_SUPABASE_URL`
   - **anon public** key → this is your `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - **service_role secret** key → this is your `SUPABASE_SERVICE_ROLE_KEY`
   
   ⚠️ Keep the service_role key secret. Never commit it to GitHub.

### 2.5 Make Your First Admin Account

1. Click **Authentication** → **Users** → **Add user** → **Create new user**
2. Enter your email and password
3. Click **SQL Editor** → New Query and run:

```sql
UPDATE profiles
SET role = 'admin'
WHERE id = (
  SELECT id FROM auth.users WHERE email = 'YOUR_EMAIL_HERE'
);
```

Replace `YOUR_EMAIL_HERE` with your actual email. Now you have admin access. ✓

---

## Step 3 — Get M-Pesa Daraja API Credentials

### 3.1 Register on Daraja

1. Go to https://developer.safaricom.co.ke
2. Click **Sign Up** and create an account
3. Verify your email

### 3.2 Create an App

1. Click **My Apps** → **Add a new app**
2. Name: `Homefixups`
3. Select **Lipa Na M-Pesa Sandbox** (for testing) or **Production** (for live payments)
4. Click **Create App**
5. Copy your **Consumer Key** and **Consumer Secret**

### 3.3 Get Your Shortcode & Passkey

**For Sandbox (testing):**
- Shortcode: `174379` (Safaricom test shortcode)
- Passkey: `bfb279f9aa9bdbcf158e97dd71a467cd2e0c893059b10f78e6b72ada1ed2c919`

**For Production:**
- Visit https://developer.safaricom.co.ke/MyApps
- Click your app → **Go Live** and follow the steps
- You'll receive your own Shortcode and Passkey after approval

### 3.4 Set Up Your Callback URL

Your callback URL will be your Vercel domain + `/api/mpesa/callback`:
- Example: `https://homefixups.vercel.app/api/mpesa/callback`

You'll add this after deploying to Vercel.

---

## Step 4 — Deploy to Vercel

### 4.1 Import Your GitHub Repo

1. Go to https://vercel.com → **Add New Project**
2. Click **Import Git Repository**
3. Find `homefixups` in the list and click **Import**
4. Framework: **Next.js** (auto-detected) ✓
5. **DO NOT click Deploy yet** — you need to add environment variables first

### 4.2 Add Environment Variables

In the Vercel project setup page, click **Environment Variables** and add each of these:

| Variable | Value |
|---|---|
| `NEXT_PUBLIC_SUPABASE_URL` | Your Supabase Project URL |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Your Supabase anon/public key |
| `SUPABASE_SERVICE_ROLE_KEY` | Your Supabase service_role key |
| `MPESA_CONSUMER_KEY` | From Daraja |
| `MPESA_CONSUMER_SECRET` | From Daraja |
| `MPESA_SHORTCODE` | 174379 (sandbox) or your live shortcode |
| `MPESA_PASSKEY` | The passkey from Daraja |
| `MPESA_CALLBACK_URL` | `https://YOUR_VERCEL_DOMAIN.vercel.app/api/mpesa/callback` |
| `NEXT_PUBLIC_SITE_URL` | `https://YOUR_VERCEL_DOMAIN.vercel.app` |

⚠️ Replace `YOUR_VERCEL_DOMAIN` with your actual Vercel URL (you can use a placeholder now and update after first deploy)

6. Click **Deploy**

Vercel will build and deploy your site in ~2 minutes. ✓

### 4.3 Update Callback URL After Deploy

1. Once deployed, copy your Vercel URL (e.g. `https://homefixups-xyz.vercel.app`)
2. Go to Vercel → your project → **Settings** → **Environment Variables**
3. Update `MPESA_CALLBACK_URL` to: `https://homefixups-xyz.vercel.app/api/mpesa/callback`
4. Update `NEXT_PUBLIC_SITE_URL` to: `https://homefixups-xyz.vercel.app`
5. Go to **Deployments** → click the three dots on latest → **Redeploy**

---

## Step 5 — Connect Your Custom Domain (Optional)

If you have a domain like `homefixups.co.ke`:

1. Vercel → your project → **Settings** → **Domains**
2. Click **Add** and enter your domain
3. Follow the instructions to add DNS records to your domain registrar
4. Update your `MPESA_CALLBACK_URL` and `NEXT_PUBLIC_SITE_URL` to use your new domain
5. Redeploy

---

## Step 6 — After Deployment Checklist

- [ ] Visit your site and confirm the homepage loads
- [ ] Sign in with your admin email at `/login`
- [ ] Go to `/admin` and confirm you have access
- [ ] Add a product from Admin → Products → Add Product
- [ ] Add the product image via URL or upload
- [ ] Go to the store and confirm the product appears
- [ ] Test adding to cart
- [ ] Test checkout with an M-Pesa sandbox number

---

## Going Live (M-Pesa Production)

When you're ready for real payments:

1. On Daraja, click **Go Live** and submit your business details
2. Safaricom will review and approve (~3-7 business days)
3. You'll receive your live **Shortcode**, **Passkey**, **Consumer Key** and **Consumer Secret**
4. Update these in Vercel → Environment Variables
5. Change the API endpoints from sandbox to production:
   - In `app/api/mpesa/stk-push/route.ts`, change `sandbox` URLs to `api.safaricom.co.ke` (already done)
6. Redeploy

---

## How to Update the Site

Any changes you make and push to GitHub automatically deploy to Vercel:

```bash
git add .
git commit -m "Your change description"
git push
```

That's it. Vercel detects the push and deploys within ~1-2 minutes. ✓

---

## Folder Structure Overview

```
homefixups/
├── app/
│   ├── (store)/          ← Customer-facing pages
│   │   ├── page.tsx      ← Homepage
│   │   ├── shop/         ← Product listing + product detail
│   │   ├── cart/         ← Shopping cart
│   │   ├── checkout/     ← Checkout + M-Pesa payment
│   │   ├── login/        ← Auth (login / register / forgot)
│   │   ├── account/      ← Customer account & orders
│   │   ├── blog/         ← Blog listing + post
│   │   └── contact/      ← Contact page
│   ├── (admin)/admin/    ← Admin panel (protected)
│   │   ├── page.tsx      ← Dashboard
│   │   ├── products/     ← Products CRUD
│   │   ├── orders/       ← Orders management
│   │   ├── customers/    ← Customer list
│   │   ├── categories/   ← Categories CRUD
│   │   └── settings/     ← Admin settings
│   └── api/
│       └── mpesa/        ← M-Pesa STK Push + callback
├── components/
│   ├── layout/           ← Navbar, Footer
│   ├── store/            ← ProductCard, AddToCartButton, etc.
│   └── admin/            ← AdminSidebar, ProductModal, etc.
├── context/
│   └── CartContext.tsx   ← Cart state management
├── lib/
│   ├── supabase/         ← Supabase client + server helpers
│   └── utils.ts          ← formatPrice, slugify, etc.
├── supabase/
│   └── schema.sql        ← Full database schema
└── types/
    └── index.ts          ← TypeScript types
```

---

## Need Help?

- **Supabase docs**: https://supabase.com/docs
- **Next.js docs**: https://nextjs.org/docs
- **Vercel docs**: https://vercel.com/docs
- **Daraja API docs**: https://developer.safaricom.co.ke/Documentation

For issues, check the **Vercel function logs** (Deployments → your deploy → Functions tab) and the **Supabase logs** (Logs → API).
