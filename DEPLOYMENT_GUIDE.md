# Deployment Guide for Portfolio + Fullstack Apps

## Architecture Overview

Your portfolio consists of:
1. **Portfolio Hub** (MAINPORTFOLIO) - Static React app that shows cards
2. **OneLytics** - Fullstack app (React frontend + Node.js backend)
3. **Dasher POS** - Fullstack app (React frontend + Node.js backend)

Since OneLytics and POS have backends, they need separate deployments.

## Deployment Strategy

### Option A: Subdomain Approach (Recommended)

Deploy each app on its own subdomain:
- `yourdomain.com` → Portfolio Hub
- `onelytics.yourdomain.com` → OneLytics app
- `pos.yourdomain.com` → Dasher POS app

**Pros:**
- ✅ Apps are isolated
- ✅ Each app can scale independently
- ✅ Easy to maintain
- ✅ Clean separation of concerns

### Option B: Path-based Approach

Deploy all apps under the same domain:
- `yourdomain.com/` → Portfolio Hub
- `yourdomain.com/onelytics` → OneLytics app
- `yourdomain.com/pos` → Dasher POS app

**Pros:**
- ✅ Single domain
- ✅ Unified navigation

**Cons:**
- ❌ Requires proxy configuration
- ❌ More complex routing

## Step-by-Step Deployment

### 1. Deploy Portfolio Hub (MAINPORTFOLIO)

```bash
cd c:\Users\dutch\OneDrive\Desktop\MAINPORTFOLIO
npm install
npm run build

# Deploy to Vercel
vercel --prod
```

**Set your domain:** Go to Vercel dashboard → Settings → Domains → Add `yourdomain.com`

---

### 2. Deploy OneLytics

#### A. Check if it has build scripts

OneLytics uses a monorepo structure with frontend and backend workspaces.

```bash
cd c:\Users\dutch\OneDrive\Desktop\OneLytics
npm run install-all
npm run build
```

#### B. Deploy Frontend

```bash
cd frontend
npm run build
vercel --prod
```

**Set subdomain:** In Vercel, set domain to `onelytics.yourdomain.com`

#### C. Deploy Backend

The backend needs a Node.js hosting platform:
- **Vercel** (recommended for Node.js)
- **Railway**
- **Render**
- **Heroku**

```bash
cd backend
vercel --prod
```

**Environment Variables:** Make sure to set:
- Database connection strings
- API keys
- OAuth credentials (Google OAuth mentioned in docs)
- Email service credentials

#### D. Connect Frontend to Backend

Update frontend API URL to point to deployed backend:
- Edit `frontend/src/lib/api.ts` or config file
- Change API base URL to your backend domain

---

### 3. Deploy Dasher POS

#### A. Build Frontend

```bash
cd c:\Users\dutch\OneDrive\Desktop\POS\web
npm install
npm run build
vercel --prod
```

**Set subdomain:** In Vercel, set domain to `pos.yourdomain.com`

#### B. Deploy Backend

```bash
cd c:\Users\dutch\OneDrive\Desktop\POS\backend
vercel --prod
```

**Environment Variables:** Set:
- Database credentials (schema.sql suggests MySQL/PostgreSQL)
- Stripe keys
- TaxJar API keys
- Google OAuth credentials
- Email service credentials
- QuickBooks credentials

#### C. Database Setup

POS requires a database. Use:
- **Vercel Postgres**
- **PlanetScale**
- **Supabase**
- **Railway Postgres**

Run migrations:
```bash
# Run the SQL files in database/ folder
# 1. schema.sql
# 2. All migration-*.sql files in order
```

---

### 4. Update Portfolio Hub with Real URLs

Once OneLytics and POS are deployed, update the portfolio:

Edit `MAINPORTFOLIO/src/data/apps.js`:

```javascript
export const apps = [
  {
    id: 1,
    name: 'OneLytics',
    description: 'Production-grade DFS Lineup Optimizer with advanced simulation and projection engines.',
    path: 'https://onelytics.yourdomain.com'  // ← Real URL
  },
  {
    id: 2,
    name: 'Dasher POS',
    description: 'Enterprise point-of-sale system with multi-tenancy and inventory management.',
    path: 'https://pos.yourdomain.com'  // ← Real URL
  }
]
```

Then redeploy:
```bash
cd MAINPORTFOLIO
git add .
git commit -m "Update app URLs to deployed domains"
git push
vercel --prod
```

---

## Quick Deploy Commands

### Portfolio Hub
```bash
cd MAINPORTFOLIO
npm install && npm run build
vercel --prod
```

### OneLytics
```bash
cd OneLytics
npm run install-all
npm run build:frontend
cd frontend && vercel --prod
cd ../backend && vercel --prod
```

### Dasher POS
```bash
cd POS/web
npm install && npm run build
vercel --prod

cd ../backend
vercel --prod
```

---

## Environment Variables Checklist

### OneLytics Backend
- [ ] `DATABASE_URL`
- [ ] `JWT_SECRET`
- [ ] `GOOGLE_CLIENT_ID`
- [ ] `GOOGLE_CLIENT_SECRET`
- [ ] `EMAIL_SERVICE_*` (for password reset)
- [ ] `FRONTEND_URL`

### POS Backend
- [ ] `DATABASE_URL`
- [ ] `JWT_SECRET`
- [ ] `STRIPE_SECRET_KEY`
- [ ] `TAXJAR_API_TOKEN`
- [ ] `GOOGLE_CLIENT_ID`
- [ ] `GOOGLE_CLIENT_SECRET`
- [ ] `QUICKBOOKS_*` (if using QuickBooks)
- [ ] `EMAIL_SERVICE_*`

---

## Testing After Deployment

1. Visit `yourdomain.com` → Should see portfolio with 2 cards
2. Click "OneLytics" card → Should redirect to OneLytics app
3. Click "Dasher POS" card → Should redirect to POS app
4. Test login/functionality on each app

---

## Alternative: Local Development Setup

If you want to test everything locally first:

```bash
# Terminal 1 - Portfolio Hub
cd MAINPORTFOLIO
npm run dev

# Terminal 2 - OneLytics
cd OneLytics
npm run dev

# Terminal 3 - POS
cd POS
npm run dev
```

Then update `apps.js` with local URLs:
- Portfolio: `http://localhost:5173`
- OneLytics: `http://localhost:5174` (or whatever port)
- POS: `http://localhost:5175`

---

## Troubleshooting

### CORS Errors
If you get CORS errors, update backend CORS config to allow your frontend domains:

```javascript
// backend server.js
app.use(cors({
  origin: [
    'https://yourdomain.com',
    'https://onelytics.yourdomain.com',
    'https://pos.yourdomain.com'
  ]
}))
```

### Database Connection Issues
- Verify connection strings
- Check firewall rules
- Ensure database accepts connections from hosting provider IPs

### Build Failures
- Check Node.js version compatibility
- Run `npm install` to ensure all dependencies are installed
- Check for missing environment variables

---

## Need Help?

- [Vercel Docs](https://vercel.com/docs)
- [Railway Docs](https://docs.railway.app)
- [Render Docs](https://render.com/docs)

Choose the approach that works best for your domain setup!
