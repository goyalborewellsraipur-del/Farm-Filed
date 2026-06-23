# 🌾 Farm Field Website — Setup Guide

## STEP 1 — Supabase Setup
1. Open your Supabase project → SQL Editor → New Query
2. Paste entire `supabase_setup.sql` → Run
3. Storage → New Bucket → Name: `farmfield` → Public: ✅
4. Authentication → Users → Add User → your email + password

## STEP 2 — Environment Variables
Create `.env.local` in root folder:
```
NEXT_PUBLIC_SUPABASE_URL=https://xxxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
```
Get these from: Supabase → Settings → API

## STEP 3 — Push to GitHub
```bash
git init
git add .
git commit -m "Farm Field website"
git branch -M main
git remote add origin https://github.com/YOUR_USER/farmfield.git
git push -u origin main
```

## STEP 4 — Deploy on Vercel
1. vercel.com → New Project → Import GitHub repo
2. Add Environment Variables (same as .env.local)
3. Deploy ✅

## STEP 5 — Connect GoDaddy Domain
1. Vercel → Project → Settings → Domains → Add your domain
2. Copy the DNS records Vercel shows
3. GoDaddy → DNS Management → Add those records
4. Wait 15–30 mins

## Admin Panel
URL: `yourdomain.com/admin`
Login with the Supabase Auth user you created.

### Admin Features:
- ✅ Dashboard with live stats
- ✅ Categories — add/edit/delete
- ✅ Products — add with image upload
- ✅ Hero Slides — manage homepage banner
- ✅ Site Settings — phone, email, address, about, logo, **map embed URL**

All changes reflect on the website **instantly** via Supabase Realtime!

## Local Dev
```bash
npm install
npm run dev
```
→ http://localhost:3000
→ http://localhost:3000/admin
