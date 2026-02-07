# Quick Deploy Guide - aaronholland.dev

## Your Setup

- **Main Portfolio**: `aaronholland.dev` 
- **OneLytics**: `onelytics.aaronholland.dev`
- **Dasher POS**: `pos.aaronholland.dev`

## Deploy Steps

### 1. Deploy Portfolio Hub (Main Site)

```bash
cd c:\Users\dutch\OneDrive\Desktop\MAINPORTFOLIO
npm install
npm run build
vercel --prod
```

**In Vercel Dashboard:**
- Go to Settings → Domains
- Add domain: `aaronholland.dev`
- Follow DNS instructions

---

### 2. Deploy OneLytics

#### Frontend
```bash
cd c:\Users\dutch\OneDrive\Desktop\OneLytics\frontend
npm install
npm run build
vercel --prod
```

**In Vercel Dashboard:**
- Settings → Domains
- Add: `onelytics.aaronholland.dev`

#### Backend
```bash
cd c:\Users\dutch\OneDrive\Desktop\OneLytics\backend
vercel --prod
```

**Environment Variables to Add in Vercel:**
```
DATABASE_URL=your_existing_database_url
JWT_SECRET=your_jwt_secret
GOOGLE_CLIENT_ID=your_google_client_id
GOOGLE_CLIENT_SECRET=your_google_client_secret
EMAIL_SERVICE_USER=your_email
EMAIL_SERVICE_PASS=your_email_password
FRONTEND_URL=https://onelytics.aaronholland.dev
NODE_ENV=production
```

#### Update Frontend API URL

Before building frontend, update the API endpoint:

**File**: `OneLytics/frontend/src/[config or api file]`

Change API base URL to your deployed backend URL.

---

### 3. Deploy Dasher POS

#### Frontend
```bash
cd c:\Users\dutch\OneDrive\Desktop\POS\web
npm install
npm run build
vercel --prod
```

**In Vercel Dashboard:**
- Settings → Domains
- Add: `pos.aaronholland.dev`

#### Backend
```bash
cd c:\Users\dutch\OneDrive\Desktop\POS\backend
vercel --prod
```

**Environment Variables to Add in Vercel:**
```
DATABASE_URL=your_existing_database_url
JWT_SECRET=your_jwt_secret
STRIPE_SECRET_KEY=your_stripe_key
TAXJAR_API_TOKEN=your_taxjar_token
GOOGLE_CLIENT_ID=your_google_client_id
GOOGLE_CLIENT_SECRET=your_google_client_secret
QUICKBOOKS_CLIENT_ID=your_quickbooks_id (if using)
QUICKBOOKS_CLIENT_SECRET=your_quickbooks_secret (if using)
EMAIL_SERVICE_USER=your_email
EMAIL_SERVICE_PASS=your_email_password
FRONTEND_URL=https://pos.aaronholland.dev
NODE_ENV=production
```

#### Update Frontend API URL

Before building frontend, update the API endpoint:

**File**: `POS/web/src/lib/api.js`

Change API base URL to your deployed backend URL.

---

## DNS Configuration

Add these CNAME records in your DNS provider:

```
aaronholland.dev           → cname.vercel-dns.com
onelytics.aaronholland.dev → cname.vercel-dns.com
pos.aaronholland.dev       → cname.vercel-dns.com
```

Or follow the specific DNS instructions Vercel provides in the dashboard.

---

## Verification Checklist

After deployment:

- [ ] Visit `aaronholland.dev` - See portfolio with 2 cards
- [ ] Click "OneLytics" card - Opens OneLytics app
- [ ] Click "Dasher POS" card - Opens POS app
- [ ] Test login on OneLytics
- [ ] Test login on Dasher POS
- [ ] Check all backend API calls work
- [ ] Verify database connections

---

## Important: Update Frontend API URLs

Before deploying, you need to update the API base URLs in both apps:

### OneLytics
Look for API configuration in:
- `frontend/src/config.ts` or
- `frontend/src/lib/api.ts` or
- Environment variable `VITE_API_URL`

### Dasher POS
Look for API configuration in:
- `web/src/lib/api.js`

Update to point to your deployed backend URLs.

---

## CORS Configuration

Make sure your backends allow requests from your frontend domains:

### OneLytics Backend
```javascript
// backend/src/server.ts
cors({
  origin: [
    'https://aaronholland.dev',
    'https://onelytics.aaronholland.dev'
  ]
})
```

### POS Backend
```javascript
// backend/src/server.js
cors({
  origin: [
    'https://aaronholland.dev',
    'https://pos.aaronholland.dev'
  ]
})
```

---

## Quick Commands Summary

```bash
# Deploy Portfolio
cd MAINPORTFOLIO && npm install && npm run build && vercel --prod

# Deploy OneLytics Frontend
cd OneLytics/frontend && npm install && npm run build && vercel --prod

# Deploy OneLytics Backend
cd OneLytics/backend && vercel --prod

# Deploy POS Frontend
cd POS/web && npm install && npm run build && vercel --prod

# Deploy POS Backend
cd POS/backend && vercel --prod
```

---

## Troubleshooting

### 404 Errors on Sub-apps
- Check DNS records are set correctly
- Verify domain settings in Vercel dashboard
- Wait 5-10 minutes for DNS propagation

### CORS Errors
- Update CORS configuration in both backends
- Add all frontend domains to allowed origins

### Database Connection Failed
- Verify `DATABASE_URL` environment variable
- Check database allows connections from Vercel IPs
- Test connection with provided credentials

### API Calls Failing
- Verify frontend is pointing to correct backend URL
- Check backend environment variables are set
- Review Vercel function logs

---

## Support

If you run into issues:
1. Check Vercel deployment logs
2. Check browser console for errors
3. Verify all environment variables are set
4. Test API endpoints directly (use Postman/curl)

You're all set! 🚀
