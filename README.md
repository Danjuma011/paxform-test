# Multi-PWA Test Application

This React application demonstrates hosting multiple Progressive Web Apps (PWAs) on different subdomains of the same domain, as described in the [web.dev article about building multiple PWAs on the same domain](https://web.dev/articles/building-multiple-pwas-on-the-same-domain).

## Architecture

The app serves 4 different PWAs, each on its own subdomain:

1. **boscooo.local/** - Main application
2. **forms.boscooo.local/** - Forms management application
3. **digest.boscooo.local/** - Content digest application
4. **ghyr576768787.boscooo.local/** - Custom application

Each PWA has:
- Its own manifest file with unique name, colors, and ID
- Shared service worker (scoped per origin)
- Independent installability
- Separate storage and permissions (due to different origins)

## Setup Instructions

### 1. Install Dependencies

```bash
npm install
```

### 2. Configure Local DNS

You need to map the subdomains to localhost. Edit your `/etc/hosts` file:

**On macOS/Linux:**
```bash
sudo nano /etc/hosts
```

Add these lines:
```
127.0.0.1 boscooo.local
127.0.0.1 forms.boscooo.local
127.0.0.1 digest.boscooo.local
127.0.0.1 ghyr576768787.boscooo.local
```

**On Windows:**
Edit `C:\Windows\System32\drivers\etc\hosts` as Administrator and add the same lines.

### 3. Start Development Server

```bash
npm run dev
```

The server will start on port 5173 (or another available port).

### 4. Access the Applications

Open your browser and visit each subdomain:

- http://boscooo.local:5173
- http://forms.boscooo.local:5173
- http://digest.boscooo.local:5173
- http://ghyr576768787.boscooo.local:5173

### 5. Test PWA Features

1. **Install each app**: Open DevTools → Application → Manifest to verify each has its own manifest
2. **Check Service Workers**: Each origin will register its own service worker
3. **Test Installability**: Each app can be installed independently
4. **Verify Isolation**: Storage, permissions, and caches are separate per origin

## Project Structure

```
.
├── public/
│   ├── manifests/          # PWA manifest files (one per subdomain)
│   │   ├── boscooo.webmanifest
│   │   ├── forms.webmanifest
│   │   ├── digest.webmanifest
│   │   └── ghyr576768787.webmanifest
│   └── icon-192.png        # PWA icons (you'll need to add these)
│   └── icon-512.png
├── src/
│   ├── pages/              # Page components for each subdomain
│   │   ├── BoscoooPage.jsx
│   │   ├── FormsPage.jsx
│   │   ├── DigestPage.jsx
│   │   ├── GhyrPage.jsx
│   │   └── Page.css
│   ├── App.jsx             # Main app with subdomain detection
│   ├── App.css
│   ├── main.jsx            # Entry point
│   ├── index.css
│   └── sw.js               # Service worker
├── index.html
├── vite.config.js
└── package.json
```

## How It Works

1. **Subdomain Detection**: The app detects the subdomain from `window.location.hostname`
2. **Dynamic Manifest Loading**: Based on the detected subdomain, it loads the appropriate manifest file
3. **Component Routing**: Each subdomain renders a different React component
4. **Origin Isolation**: Since each subdomain is a different origin, they get:
   - Separate service workers
   - Independent storage (localStorage, IndexedDB, Cache API)
   - Separate permissions (notifications, geolocation, etc.)
   - Independent installation states

## Adding PWA Icons

You'll need to add icon files for the PWAs to work properly:

1. Create 192x192 and 512x512 PNG icons
2. Place them in the `public/` directory as `icon-192.png` and `icon-512.png`
3. Or use an online tool to generate them and update the manifest files

## Building for Production

```bash
npm run build
```

The built files will be in the `dist/` directory. Deploy this to a server that can serve all subdomains.

## Testing Multiple PWAs

This setup allows you to test:

- ✅ Multiple installable PWAs on the same domain
- ✅ Independent storage and permissions per origin
- ✅ Separate service workers per origin
- ✅ Unique manifest per PWA
- ✅ Origin isolation as recommended by web.dev

## Notes

- Each subdomain is a different origin, so they can't directly share JavaScript variables or storage
- If you need to share data between apps, use cookies (with appropriate domain settings) or server-side synchronization
- This approach follows the **recommended** pattern from the web.dev article for multiple PWAs

## Troubleshooting

**Subdomain not working?**
- Verify `/etc/hosts` entries are correct
- Clear browser cache
- Try accessing with `http://` explicitly

**Manifest not loading?**
- Check browser console for errors
- Verify manifest files are in `public/manifests/`
- Ensure manifest JSON is valid

**Service worker not registering?**
- Check browser console
- Ensure you're using HTTPS or localhost (HTTP works for localhost)
- Clear service workers in DevTools → Application → Service Workers

