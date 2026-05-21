# JNVST Prep App — Deployment Guide

Free AI-powered mock test app for Navodaya Vidyalaya Class 6 entrance exam.

## Project structure

```
jnvst-prep/
├── api/
│   └── generate.js      ← Serverless function (protects your API key)
├── public/
│   ├── index.html       ← Full app
│   ├── manifest.json    ← PWA (installable on phone)
│   └── sw.js            ← Service worker (offline support)
└── vercel.json          ← Vercel routing config
```

---

## Step-by-step deployment (15 minutes)

### Step 1 — Get your Anthropic API key
1. Go to https://console.anthropic.com
2. Sign up / log in
3. Click **API Keys** → **Create Key**
4. Copy the key (starts with `sk-ant-...`)
5. Add your card for billing — typical cost: ₹0.10–0.50 per test

### Step 2 — Put code on GitHub
1. Go to https://github.com → sign up free
2. Click **New repository** → name it `jnvst-prep` → Create
3. Upload all files from this folder (drag and drop works)

### Step 3 — Deploy on Vercel
1. Go to https://vercel.com → sign up with GitHub
2. Click **Add New Project** → import your `jnvst-prep` repo
3. Click **Deploy** (leave all settings as default)
4. Wait ~1 minute → your app is live!

### Step 4 — Add your API key (IMPORTANT)
1. In Vercel dashboard → your project → **Settings** → **Environment Variables**
2. Add:
   - Name: `ANTHROPIC_API_KEY`
   - Value: `sk-ant-...` (your key from Step 1)
3. Click **Save**
4. Go to **Deployments** → **Redeploy** (so it picks up the key)

### Step 5 — Share!
Your app URL will be: `https://jnvst-prep.vercel.app`
(or whatever Vercel assigns — you can set a custom name)

Send this link to Swara — works on any phone browser!

---

## Optional: Custom domain
1. Buy a domain on GoDaddy/Namecheap (e.g. `jnvstprep.in`) — ~₹500/year
2. In Vercel → Settings → Domains → add your domain
3. Follow DNS instructions

## Optional: Make it installable on Android (like an app)
When Swara opens the link in Chrome on her phone:
- Chrome will show **"Add to Home Screen"** banner automatically
- She taps it → app icon appears on her home screen
- It opens full-screen, looks exactly like an app — no Play Store needed!

---

## Cost estimate
- Vercel hosting: **FREE** (generous free tier)
- Anthropic API: ~$0.003 per test (~₹0.25)
- 100 students × 5 tests/day = ~₹125/day

## Rate limiting
The API is protected — each IP can generate max 10 tests per hour.
To increase limits, edit `api/generate.js` line: `if (global._rateLimit[ip].count > 10)`

---

Built with ❤️ for Swara and every student who dreams of Navodaya Vidyalaya.
