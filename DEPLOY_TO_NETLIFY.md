# Deploy to Netlify

## ✅ Everything Works the Same!

Your app's subdomain detection is **pure JavaScript** - it works on any hosting platform:
- ✅ Netlify
- ✅ Vercel  
- ✅ GitHub Pages
- ✅ Any static host

The code reads `window.location.hostname` in the browser, so it doesn't matter where it's hosted!

---

## 🚀 Quick Deploy to Netlify

### Option 1: Using Netlify CLI (Recommended)

1. **Install Netlify CLI**:
   ```bash
   npm install -g netlify-cli
   ```

2. **Login to Netlify**:
   ```bash
   netlify login
   ```

3. **Deploy**:
   ```bash
   netlify deploy --prod
   ```
   - Follow the prompts
   - It will give you a URL like `https://your-app-name.netlify.app`

### Option 2: Using Netlify Dashboard (Easiest)

1. **Push to GitHub** (if not already):
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin YOUR_GITHUB_REPO_URL
   git push -u origin main
   ```

2. **Go to Netlify Dashboard**:
   - Visit: https://app.netlify.com
   - Click "Add new site" → "Import an existing project"
   - Connect to your GitHub repository
   - Build settings:
     - Build command: `npm run build`
     - Publish directory: `dist`
   - Click "Deploy site"

---

## 🌐 Setting Up Subdomains on Netlify

After deployment:

1. **Go to Site Settings** → **Domain management**

2. **Add Custom Domain**:
   - Click "Add custom domain"
   - Enter your domain (e.g., `yourdomain.com`)
   - Follow DNS setup instructions

3. **Add Subdomains**:
   - Click "Add domain alias"
   - Add each subdomain:
     - `forms.yourdomain.com`
     - `digest.yourdomain.com`
     - `form.yourdomain.com`

4. **Configure DNS** (at your domain registrar):
   - Add CNAME records pointing to your Netlify site:
     ```
     forms.yourdomain.com → your-site-name.netlify.app
     digest.yourdomain.com → your-site-name.netlify.app
     form.yourdomain.com → your-site-name.netlify.app
     ```

5. **Netlify automatically routes** all subdomains → your app
6. **Your JavaScript detects** which subdomain → shows correct page!

---

## 📝 Configuration Files

- ✅ `netlify.toml` - Already created for you!
  - Handles routing (all paths → index.html)
  - Sets proper headers for PWA support
  - Configures caching for assets

- ✅ `package.json` - Already has build script
- ✅ Service Worker - Works on Netlify
- ✅ Manifests - Works on Netlify

**Everything is ready to go!** 🎉

---

## 🔍 Testing Without Custom Domain

You can test with Netlify's default URL:
- Main app: `https://your-app-name.netlify.app`
- For subdomains, you'll need a custom domain (Netlify doesn't support wildcard subdomains on `netlify.app`)

**But once you add a custom domain, all subdomains work perfectly!**

---

## ✨ Summary

**Will everything work? YES!**
- ✅ Subdomain detection - Pure JavaScript, works anywhere
- ✅ PWA installation - Works on Netlify
- ✅ Service Worker - Works on Netlify
- ✅ Multiple apps - Works with subdomains on Netlify
- ✅ All manifests - Load correctly on Netlify

Just deploy and add your custom domain + subdomains in Netlify dashboard!

