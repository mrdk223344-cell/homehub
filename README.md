# HomeHub — Premium Home Services Marketplace

## Deploy to Netlify

### Option 1: Drag & Drop (Easiest)
1. Run `npm install && npm run build` locally
2. Go to app.netlify.com → Sites → drag the `.next` folder

### Option 2: Git Deploy (Recommended)
1. Push to GitHub: `git init && git add . && git commit -m "init" && git push`
2. Go to app.netlify.com → Add new site → Import from Git
3. Select your repo → Netlify auto-detects Next.js
4. Add environment variables (Settings → Environment Variables):
   - NEXT_PUBLIC_SUPABASE_URL
   - NEXT_PUBLIC_SUPABASE_ANON_KEY
   - SUPABASE_SERVICE_KEY
   - STRIPE_SECRET_KEY
   - NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY
   - STRIPE_WEBHOOK_SECRET
   - NEXT_PUBLIC_APP_URL (your Netlify URL)
5. Click Deploy

### Local Development
```bash
npm install
npm run dev
# Open http://localhost:3000
```

### Tech Stack
- Next.js 14 + TypeScript + Tailwind CSS
- Supabase (Auth + Database + Realtime)
- Stripe (Payments + Subscriptions)
- Netlify (Hosting + Serverless Functions)
