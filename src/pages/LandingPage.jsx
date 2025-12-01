import React from 'react';
import InstallButton from '../components/InstallButton';
import './Page.css';

function LandingPage() {
  return (
    <div className="page home-page" style={{ background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' }}>
      <header>
        <h1>Multi-PWA Test App</h1>
        <p className="subtitle">Access each app on its own subdomain for independent installation</p>
      </header>
      <main>
        <div className="content-card">
          <h2>Available Apps</h2>
          <p>Each app must be accessed on its own subdomain (separate origin) to install independently:</p>
          <div className="page-links">
            <a href="http://forms.localhost:5174" className="page-link forms-link" target="_blank" rel="noopener noreferrer">
              <h3>Forms App</h3>
              <p>Form Management Application</p>
              <p style={{ fontSize: '0.9em', marginTop: '10px', color: '#7f8c8d' }}>
                forms.localhost:5174
              </p>
            </a>
            <a href="http://digest.localhost:5174" className="page-link digest-link" target="_blank" rel="noopener noreferrer">
              <h3>Digest App</h3>
              <p>Content Digest Application</p>
              <p style={{ fontSize: '0.9em', marginTop: '10px', color: '#7f8c8d' }}>
                digest.localhost:5174
              </p>
            </a>
            <a href="http://form.localhost:5174" className="page-link ghyr-link" target="_blank" rel="noopener noreferrer">
              <h3>Form App</h3>
              <p>Custom Application</p>
              <p style={{ fontSize: '0.9em', marginTop: '10px', color: '#7f8c8d' }}>
                form.localhost:5174
              </p>
            </a>
          </div>
        
          <InstallButton appName="Home App" />
        </div>
      </main>
    </div>
  );
}

export default LandingPage;

