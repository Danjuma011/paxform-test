import React, { useState, useEffect } from 'react';

function InstallButton({ appName = 'App' }) {
  const [deferredPrompt, setDeferredPrompt] = useState(null);
  const [isInstalled, setIsInstalled] = useState(false);

  useEffect(() => {
    // Check if already installed
    if (window.matchMedia('(display-mode: standalone)').matches) {
      setIsInstalled(true);
      return;
    }

    // Listen for beforeinstallprompt event
    const handleBeforeInstallPrompt = (e) => {
      e.preventDefault();
      setDeferredPrompt(e);
      console.log('Install prompt available for', appName);
    };

    // Listen for app installed event
    const handleAppInstalled = () => {
      console.log(`${appName} was installed`);
      setIsInstalled(true);
      setDeferredPrompt(null);
    };

    window.addEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
    window.addEventListener('appinstalled', handleAppInstalled);

    return () => {
      window.removeEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
      window.removeEventListener('appinstalled', handleAppInstalled);
    };
  }, [appName]);

  const handleInstallClick = async () => {
    if (!deferredPrompt) {
      console.log('No install prompt available yet. The browser will show the install prompt when the PWA criteria are met.');
      return;
    }

    try {
      deferredPrompt.prompt();
      const { outcome } = await deferredPrompt.userChoice;
      console.log(`User response to install prompt: ${outcome}`);
      
      if (outcome === 'accepted') {
        console.log(`${appName} installation accepted`);
      }
      
      setDeferredPrompt(null);
    } catch (error) {
      console.error('Error showing install prompt:', error);
    }
  };

  // Always show the button, hide only if already installed
  if (isInstalled) {
    return (
      <div style={{ marginTop: '20px', padding: '10px', background: '#e8f5e9', borderRadius: '8px', color: '#2e7d32' }}>
        ✓ {appName} is already installed
      </div>
    );
  }

  return (
    <button 
      className="install-button" 
      onClick={handleInstallClick}
      style={{ 
        display: 'block',
        marginTop: '20px',
        cursor: deferredPrompt ? 'pointer' : 'pointer',
        opacity: deferredPrompt ? 1 : 0.8
      }}
    >
      {deferredPrompt ? `Install ${appName}` : `Install ${appName}`}
    </button>
  );
}

export default InstallButton;

