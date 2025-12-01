import React, { useEffect, useState } from 'react';
import './App.css';

// Import page components
import FormsPage from './pages/forms/FormsPage';
import DigestPage from './pages/digest/DigestPage';
import GhyrPage from './pages/ghyr576768787/GhyrPage';
import LandingPage from './pages/LandingPage';

function App() {
  const [subdomain, setSubdomain] = useState('');
  const [manifestLoaded, setManifestLoaded] = useState(false);

  useEffect(() => {
    // Get subdomain from hostname
    // Works with ANY domain: localhost, mydomain.local, example.com, etc.
    const hostname = window.location.hostname;
    const parts = hostname.split('.');
    
    // Extract subdomain
    // Examples:
    // - "forms.localhost" → parts = ["forms", "localhost"] → subdomain = "forms"
    // - "digest.mydomain.local" → parts = ["digest", "mydomain", "local"] → subdomain = "digest"
    // - "localhost" → parts = ["localhost"] → no subdomain (main app)
    // - "mydomain.local" → parts = ["mydomain", "local"] → no subdomain (main app)
    let detectedSubdomain = '';
    
    // Known subdomains for our apps
    const knownSubdomains = ['forms', 'digest', 'form'];
    
    // If hostname has 2+ parts, check if first part is a known subdomain
    // e.g., "forms.localhost" → first part is "forms" (known) → subdomain = "forms"
    // e.g., "mydomain.local" → first part is "mydomain" (not known) → no subdomain
    if (parts.length >= 2 && knownSubdomains.includes(parts[0])) {
      detectedSubdomain = parts[0];
    }
    // Otherwise it's the main domain (localhost, mydomain.local, etc.) → show main app
    
    setSubdomain(detectedSubdomain);
    loadManifest(detectedSubdomain);
    
    // Register service worker
    if ('serviceWorker' in navigator) {
      window.addEventListener('load', () => {
        navigator.serviceWorker.register('/sw.js')
          .then(registration => {
            console.log('Service Worker registered:', registration);
          })
          .catch(error => {
            console.log('Service Worker registration failed:', error);
          });
      });
    }
  }, []);

  const loadManifest = (subdomain) => {
    // Remove existing manifest link if any
    const existingManifest = document.querySelector('link[rel="manifest"]');
    if (existingManifest) {
      existingManifest.remove();
    }

    // Determine manifest file based on subdomain
    let manifestFile = '/manifests/home.webmanifest'; // Default to home manifest
    
    switch (subdomain) {
      case 'forms':
        manifestFile = '/manifests/forms.webmanifest';
        break;
      case 'digest':
        manifestFile = '/manifests/digest.webmanifest';
        break;
      case 'form':
        manifestFile = '/manifests/form.webmanifest';
        break;
      case '':
      default:
        // No subdomain = localhost = home/main app
        manifestFile = '/manifests/home.webmanifest';
        break;
    }

    // Create and add manifest link
    const manifestLink = document.createElement('link');
    manifestLink.rel = 'manifest';
    manifestLink.href = manifestFile;
    document.head.appendChild(manifestLink);
    
    console.log('Manifest loaded:', manifestFile, 'for subdomain:', subdomain || 'home');
    setManifestLoaded(true);
  };

  const renderPage = () => {
    switch (subdomain) {
      case 'forms':
        return <FormsPage />;
      case 'digest':
        return <DigestPage />;
      case 'form':
        return <GhyrPage />;
      default:
        // Show landing page for localhost or unrecognized subdomains
        return <LandingPage />;
    }
  };

  if (!manifestLoaded) {
    return <div className="loading">Loading...</div>;
  }

  return (
    <div className="app">
      {renderPage()}
    </div>
  );
}

export default App;
