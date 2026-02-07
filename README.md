# Portfolio Hub

A React-based portfolio hub that displays cards for your applications.

## 📁 Folder Structure

```
MAINPORTFOLIO/
├── src/
│   ├── components/
│   │   └── AppCard.jsx          # Reusable card component
│   ├── pages/
│   │   ├── LandingPage.jsx      # Main landing page
│   │   └── NotFound.jsx         # 404 page
│   ├── data/
│   │   └── apps.js              # App configuration data
│   ├── App.jsx                  # Main app with routing
│   ├── App.css                  # Component styles
│   ├── main.jsx                 # React entry point
│   └── index.css                # Global styles
├── index.html                   # HTML template
├── package.json                 # Dependencies
├── vite.config.js               # Vite configuration
├── vercel.json                  # Vercel deployment config
├── netlify.toml                 # Netlify deployment config
└── README.md                    # This file
```

## 🚀 Quick Start

### 1. Install Dependencies

```bash
npm install
```

### 2. Run Development Server

```bash
npm run dev
```

Visit `http://localhost:5173` to see your portfolio.

### 3. Build for Production

```bash
npm run build
```

The `dist/` folder contains your production build.

## 📦 Deployment

### Option A: Deploy to Vercel

1. **Install Vercel CLI** (first time only):
   ```bash
   npm install -g vercel
   ```

2. **Deploy**:
   ```bash
   npm run build
   vercel
   ```

3. **Follow prompts**:
   - Set up and deploy? `Y`
   - Which scope? (select your account)
   - Link to existing project? `N`
   - Project name? (press enter for default)
   - Directory? `./` (press enter)
   - Override settings? `N`

4. **Deploy your sub-apps**:
   - Place each app in its own folder: `app-1/`, `app-2/`, `app-3/`
   - Each app should have its own build output (e.g., `app-1/dist` or `app-1/build`)
   - Deploy each app separately or use monorepo structure
   - Update `vercel.json` if needed for custom routing

### Option B: Deploy to Netlify

1. **Install Netlify CLI** (first time only):
   ```bash
   npm install -g netlify-cli
   ```

2. **Build the project**:
   ```bash
   npm run build
   ```

3. **Deploy**:
   ```bash
   netlify deploy --prod
   ```

4. **Follow prompts**:
   - Create & configure a new site? `Y`
   - Team? (select your team)
   - Site name? (choose a name or leave blank)
   - Publish directory? `dist`

5. **Deploy your sub-apps**:
   - Place each app in `dist/app-1/`, `dist/app-2/`, `dist/app-3/`
   - Or deploy as separate sites and proxy them

## 🎯 How It Works

### The Mental Model

Your React portfolio is **just a router + UI**. It doesn't contain the sub-apps—it provides:

1. A beautiful landing page at `/`
2. Navigation cards that link to `/app-1`, `/app-2`, `/app-3`
3. The sub-apps are served independently from those paths

**You are not merging codebases—you're merging navigation.**

### Adding Sub-Apps

The sub-apps can be:
- ✅ React apps
- ✅ Vue apps
- ✅ Static HTML
- ✅ Any framework

They just need to be built and placed at the correct paths.

## ➕ Adding a 4th App (or More)

### Step 1: Update the App Data

Edit `src/data/apps.js`:

```javascript
export const apps = [
  {
    id: 1,
    name: 'App One',
    description: 'A powerful analytics dashboard for tracking metrics and performance.',
    path: '/app-1'
  },
  {
    id: 2,
    name: 'App Two',
    description: 'An intuitive project management tool to organize your workflow.',
    path: '/app-2'
  },
  {
    id: 3,
    name: 'App Three',
    description: 'A creative design platform for building beautiful interfaces.',
    path: '/app-3'
  },
  // 👇 ADD YOUR NEW APP HERE
  {
    id: 4,
    name: 'App Four',
    description: 'Your new amazing application.',
    path: '/app-4'
  }
]
```

### Step 2: Update Hosting Config

**For Vercel**, edit `vercel.json`:

```json
{
  "rewrites": [
    {
      "source": "/app-1/:path*",
      "destination": "/app-1/:path*"
    },
    {
      "source": "/app-2/:path*",
      "destination": "/app-2/:path*"
    },
    {
      "source": "/app-3/:path*",
      "destination": "/app-3/:path*"
    },
    {
      "source": "/app-4/:path*",
      "destination": "/app-4/:path*"
    },
    {
      "source": "/(.*)",
      "destination": "/index.html"
    }
  ]
}
```

**For Netlify**, edit `netlify.toml`:

```toml
[[redirects]]
  from = "/app-1/*"
  to = "/app-1/:splat"
  status = 200

[[redirects]]
  from = "/app-2/*"
  to = "/app-2/:splat"
  status = 200

[[redirects]]
  from = "/app-3/*"
  to = "/app-3/:splat"
  status = 200

[[redirects]]
  from = "/app-4/*"
  to = "/app-4/:splat"
  status = 200

[[redirects]]
  from = "/*"
  to = "/index.html"
  status = 200
```

### Step 3: Deploy

```bash
npm run build
vercel    # or: netlify deploy --prod
```

**That's it!** The card will automatically appear on the landing page.

## 🔧 Customization

### Change Colors

Edit CSS variables in `src/index.css`:

```css
:root {
  --primary: #6366f1;        /* Main color */
  --primary-dark: #4f46e5;   /* Hover color */
  --background: #0f172a;     /* Page background */
  --surface: #1e293b;        /* Card background */
  --text: #f1f5f9;           /* Main text */
  --text-secondary: #cbd5e1; /* Secondary text */
}
```

### Update App Details

Edit `src/data/apps.js` to change names, descriptions, or paths.

### Modify Layout

Edit `src/App.css` to adjust card grid, spacing, or responsive breakpoints.

## 📱 Mobile Responsive

The portfolio is fully responsive with breakpoints at:
- **768px**: Tablet layout
- **480px**: Mobile layout

Cards stack vertically on mobile for optimal viewing.

## 🏗️ Tech Stack

- **React 18** - UI framework
- **React Router 6** - Client-side routing
- **Vite** - Build tool (fast, modern)
- **CSS3** - Styling with CSS variables

## 📝 Notes

- The portfolio uses `window.location.href` to navigate to sub-apps, ensuring proper routing even if sub-apps have their own routing
- Sub-apps are isolated—changes to them won't break the portfolio
- The grid layout automatically adjusts based on the number of apps
- All interactions include smooth hover effects and transitions

## 🤝 Support

For issues or questions, refer to the deployment platform docs:
- [Vercel Docs](https://vercel.com/docs)
- [Netlify Docs](https://docs.netlify.com)
