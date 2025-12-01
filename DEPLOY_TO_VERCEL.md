# Deploy to Vercel

## Quick Deploy

1. **Install Vercel CLI** (if not already installed):
   ```bash
   npm install -g vercel
   ```

2. **Deploy to Vercel**:
   ```bash
   vercel
   ```
   - Follow the prompts
   - It will give you a URL like `https://your-app.vercel.app`

## Multiple Apps Setup Options

### Option 1: Single Deployment (Path-based - Limited)
- Deploy once: `vercel`
- Access: `https://your-app.vercel.app`, `/forms`, `/digest`, `/form`
- **Limitation**: Can only install ONE app (same origin issue)

### Option 2: Multiple Deployments (Subdomains - Recommended)
For each app, deploy separately with different project names:
- Main: `vercel --name multi-pwa-main`
- Forms: `vercel --name multi-pwa-forms`  
- Digest: `vercel --name multi-pwa-digest`
- Form: `vercel --name multi-pwa-form`

Then configure subdomains in Vercel dashboard for your custom domain.

### Option 3: Custom Domain with Subdomains (Best for Production)
1. Deploy: `vercel`
2. Add custom domain in Vercel dashboard
3. Configure subdomains:
   - `forms.yourdomain.com` → Same Vercel project
   - `digest.yourdomain.com` → Same Vercel project
   - `form.yourdomain.com` → Same Vercel project
4. Vercel will route all subdomains to your app
5. Your code already detects subdomains!

## Current Setup

Your app is already configured to detect subdomains, so Option 3 works best:
- Deploy once to Vercel
- Add your custom domain
- Configure subdomains in Vercel
- Each subdomain will show the correct app!

