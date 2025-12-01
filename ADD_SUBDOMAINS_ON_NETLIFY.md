# How to Add Subdomains on Netlify

## ⚠️ Important: Subdomains are added AFTER deployment!

You don't add subdomains during the initial setup. First, complete the deployment, then add domains and subdomains.

---

## 📍 Where to Add Subdomains

**After your site is deployed:**

1. **Go to your site in Netlify Dashboard**
   - Click on your deployed site

2. **Navigate to Domain Settings:**
   - Click **"Site settings"** (or gear icon)
   - Click **"Domain management"** in the left sidebar
   - OR click the **"Domains"** tab at the top

3. **Add Your Custom Domain:**
   - Click **"Add custom domain"**
   - Enter your domain: `yourdomain.com`
   - Follow DNS setup instructions

4. **Add Subdomains:**
   - Click **"Add domain alias"** or **"Add domain"**
   - Add each subdomain:
     - `forms.yourdomain.com`
     - `digest.yourdomain.com`
     - `form.yourdomain.com`
   - Netlify will verify each one

5. **Configure DNS** (at your domain registrar):
   - Add DNS records pointing to Netlify:
     ```
     Type: CNAME
     Name: forms
     Value: your-site-name.netlify.app
     
     Type: CNAME
     Name: digest
     Value: your-site-name.netlify.app
     
     Type: CNAME
     Name: form
     Value: your-site-name.netlify.app
     ```

---

## 🎯 Step-by-Step After Deployment

### Step 1: Complete Current Setup
- Finish the deployment process first
- Wait for "Site is live" message

### Step 2: Access Domain Settings
1. Click on your site name
2. Look for **"Domain settings"** or **"Domains"** section
3. It's usually in the site's main navigation or settings

### Step 3: Add Domains
- First add the main domain
- Then add each subdomain as an "alias" or "domain"

---

## 💡 Quick Reference

**Location:** Site → Site Settings → Domain Management
**When:** After deployment is complete
**What:** Add custom domain first, then subdomains

Your app's JavaScript will automatically detect which subdomain is being accessed and show the correct page!

