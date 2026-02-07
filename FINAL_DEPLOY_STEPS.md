# Final Deploy Steps for aaronholland.dev

## ✅ What's Already Done

- Portfolio hub code is complete
- Apps are configured for your domain
- GitHub repo is set up: https://github.com/ahollandftw/Portfolio

## 🚀 Deployment Checklist

### Step 1: Deploy Portfolio Hub (Main Landing Page)

```bash
cd c:\Users\dutch\OneDrive\Desktop\MAINPORTFOLIO
npm install
npm run build
vercel --prod
```

**In Vercel Dashboard:**
1. Go to your project → Settings → Domains
2. Add: `aaronholland.dev`
3. Configure DNS (see below)

---

### Step 2: Prepare & Deploy OneLytics

#### A. Create Frontend Environment File

Create `OneLytics/frontend/.env.production`:

```bash
# Production API URL - update this after deploying backend
VITE_API_URL=https://onelytics-api.aaronholland.dev/api
```

#### B. Update API Calls (IMPORTANT)

OneLytics currently uses relative URLs like `/api/auth/login`. We need to update this.

**File**: `OneLytics/frontend/src/store/authStore.ts`

Find lines like:
```typescript
await axios.post('/api/auth/login', { email, password });
```

Change to:
```typescript
await axios.post(`${import.meta.env.VITE_API_URL}/auth/login`, { email, password });
```

Do this for all API calls in:
- `src/store/authStore.ts`
- `src/store/optimizerStore.ts`
- Any other files making API calls

**OR** create an axios instance (cleaner approach):

Create `OneLytics/frontend/src/lib/api.ts`:
```typescript
import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:3001/api',
});

// Add auth interceptor
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default api;
```

Then use `api.post('/auth/login')` instead of `axios.post('/api/auth/login')`.

#### C. Deploy OneLytics Backend

```bash
cd c:\Users\dutch\OneDrive\Desktop\OneLytics\backend
vercel --prod
```

**Environment Variables to Set in Vercel:**
```
DATABASE_URL=your_existing_database_url
JWT_SECRET=your_jwt_secret_key
GOOGLE_CLIENT_ID=your_google_client_id
GOOGLE_CLIENT_SECRET=your_google_client_secret
EMAIL_USER=your_email@gmail.com
EMAIL_PASS=your_app_password
FRONTEND_URL=https://onelytics.aaronholland.dev
NODE_ENV=production
PORT=3001
```

**Get the deployed backend URL** (e.g., `onelytics-api-xxxxx.vercel.app`)

For custom domain:
- In Vercel → Settings → Domains
- Add: `onelytics-api.aaronholland.dev`

#### D. Update Frontend .env and Deploy

Update `OneLytics/frontend/.env.production` with real backend URL:
```
VITE_API_URL=https://onelytics-api.aaronholland.dev/api
```

```bash
cd c:\Users\dutch\OneDrive\Desktop\OneLytics\frontend
npm install
npm run build
vercel --prod
```

**In Vercel:**
- Add domain: `onelytics.aaronholland.dev`
- Set environment variable: `VITE_API_URL=https://onelytics-api.aaronholland.dev/api`

---

### Step 3: Deploy Dasher POS

#### A. Create Frontend Environment File

Create `POS/web/.env.production`:

```bash
VITE_API_URL=https://pos-api.aaronholland.dev/api
```

#### B. Deploy POS Backend

```bash
cd c:\Users\dutch\OneDrive\Desktop\POS\backend
vercel --prod
```

**Environment Variables to Set in Vercel:**
```
DATABASE_URL=your_existing_database_url
JWT_SECRET=your_jwt_secret_key
STRIPE_SECRET_KEY=your_stripe_secret
TAXJAR_API_TOKEN=your_taxjar_token
GOOGLE_CLIENT_ID=your_google_client_id
GOOGLE_CLIENT_SECRET=your_google_client_secret
QUICKBOOKS_CLIENT_ID=your_quickbooks_id (optional)
QUICKBOOKS_CLIENT_SECRET=your_quickbooks_secret (optional)
EMAIL_USER=your_email@gmail.com
EMAIL_PASS=your_app_password
FRONTEND_URL=https://pos.aaronholland.dev
NODE_ENV=production
PORT=3000
```

**In Vercel:**
- Add domain: `pos-api.aaronholland.dev`

#### C. Deploy POS Frontend

```bash
cd c:\Users\dutch\OneDrive\Desktop\POS\web
npm install
npm run build
vercel --prod
```

**In Vercel:**
- Add domain: `pos.aaronholland.dev`
- Set environment variable: `VITE_API_URL=https://pos-api.aaronholland.dev/api`

---

### Step 4: Configure DNS

Add these CNAME records in your DNS provider (where you bought aaronholland.dev):

```
Type    Name                          Value
─────────────────────────────────────────────────────────────
CNAME   @                             cname.vercel-dns.com
CNAME   onelytics                     cname.vercel-dns.com
CNAME   onelytics-api                 cname.vercel-dns.com
CNAME   pos                           cname.vercel-dns.com
CNAME   pos-api                       cname.vercel-dns.com
```

**OR** use Vercel's specific instructions when you add each domain (they'll give you exact DNS records).

---

### Step 5: Update CORS in Backends

#### OneLytics Backend

**File**: `OneLytics/backend/src/server.ts`

Find the CORS configuration and update:
```typescript
app.use(cors({
  origin: [
    'https://aaronholland.dev',
    'https://onelytics.aaronholland.dev',
    'http://localhost:5173' // for local dev
  ],
  credentials: true
}));
```

#### POS Backend

**File**: `POS/backend/src/server.js`

Find the CORS configuration and update:
```javascript
app.use(cors({
  origin: [
    'https://aaronholland.dev',
    'https://pos.aaronholland.dev',
    'http://localhost:5173' // for local dev
  ],
  credentials: true
}));
```

Redeploy both backends after updating CORS.

---

## 🧪 Testing Checklist

After deployment:

### Portfolio
- [ ] Visit `https://aaronholland.dev`
- [ ] See 2 cards: OneLytics and Dasher POS
- [ ] Cards have proper descriptions
- [ ] Hover effects work

### OneLytics
- [ ] Click "OneLytics" card → redirects to `https://onelytics.aaronholland.dev`
- [ ] Can register a new account
- [ ] Can login
- [ ] API calls work (check browser console for errors)
- [ ] Can upload CSV data
- [ ] Optimizer generates lineups

### Dasher POS
- [ ] Click "Dasher POS" card → redirects to `https://pos.aaronholland.dev`
- [ ] Can register/login
- [ ] API calls work
- [ ] Can view products
- [ ] Can make a sale
- [ ] Database is connected properly

---

## 🔧 Troubleshooting

### CORS Errors
- Update CORS config in backend
- Redeploy backend
- Clear browser cache

### API Not Found (404)
- Check `VITE_API_URL` is set correctly
- Verify backend is deployed and running
- Check Vercel function logs

### Database Connection Failed
- Verify `DATABASE_URL` in Vercel environment variables
- Check database allows connections from Vercel IPs
- Test connection with provided credentials

### Build Failures
- Check Node.js version (use 18.x or 20.x)
- Clear `node_modules` and reinstall: `rm -rf node_modules && npm install`
- Check for missing dependencies

---

## 📦 Environment Variables Reference

### OneLytics Backend (Vercel)
```
DATABASE_URL=
JWT_SECRET=
GOOGLE_CLIENT_ID=
GOOGLE_CLIENT_SECRET=
EMAIL_USER=
EMAIL_PASS=
FRONTEND_URL=https://onelytics.aaronholland.dev
NODE_ENV=production
```

### OneLytics Frontend (Vercel)
```
VITE_API_URL=https://onelytics-api.aaronholland.dev/api
```

### POS Backend (Vercel)
```
DATABASE_URL=
JWT_SECRET=
STRIPE_SECRET_KEY=
TAXJAR_API_TOKEN=
GOOGLE_CLIENT_ID=
GOOGLE_CLIENT_SECRET=
EMAIL_USER=
EMAIL_PASS=
FRONTEND_URL=https://pos.aaronholland.dev
NODE_ENV=production
```

### POS Frontend (Vercel)
```
VITE_API_URL=https://pos-api.aaronholland.dev/api
```

---

## 🎯 Quick Deploy Commands

```bash
# 1. Portfolio
cd MAINPORTFOLIO && npm install && npm run build && vercel --prod

# 2. OneLytics Backend
cd OneLytics/backend && vercel --prod

# 3. OneLytics Frontend
cd OneLytics/frontend && npm install && npm run build && vercel --prod

# 4. POS Backend
cd POS/backend && vercel --prod

# 5. POS Frontend
cd POS/web && npm install && npm run build && vercel --prod
```

---

## 🎉 You're Done!

Once everything is deployed:
1. Visit `aaronholland.dev`
2. Click on OneLytics or Dasher POS
3. Start using your apps!

Your portfolio structure:
```
aaronholland.dev                    → Portfolio Hub (landing page)
onelytics.aaronholland.dev          → OneLytics Frontend
onelytics-api.aaronholland.dev      → OneLytics Backend
pos.aaronholland.dev                → Dasher POS Frontend
pos-api.aaronholland.dev            → Dasher POS Backend
```
