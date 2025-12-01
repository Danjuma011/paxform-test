import React from 'react';
import './Page.css';

function GhyrPage() {
  return (
    <div className="page ghyr-page">
      <header>
        <h1>Ghyr576768787 PWA</h1>
        <p className="subtitle">Custom Application</p>
      </header>
      <main>
        <div className="content-card">
          <h2>Ghyr576768787 Application</h2>
          <p>This is a custom application running on <code>localhost:5173/ghyr576768787</code></p>
          <div className="info-section">
            <h3>PWA Information</h3>
            <ul>
              <li>Subdomain: <strong>ghyr576768787</strong></li>
              <li>Origin: <code>{window.location.origin}</code></li>
              <li>Installable: Yes (check manifest)</li>
            </ul>
          </div>
          <div className="custom-content">
            <h3>Custom Features</h3>
            <div className="feature-grid">
              <div className="feature-card">
                <h4>Feature 1</h4>
                <p>Custom feature description</p>
              </div>
              <div className="feature-card">
                <h4>Feature 2</h4>
                <p>Another custom feature</p>
              </div>
              <div className="feature-card">
                <h4>Feature 3</h4>
                <p>Additional functionality</p>
              </div>
            </div>
          </div>
          <button className="install-button" id="installButton" style={{ display: 'none' }}>
            Install App
          </button>
        </div>
      </main>
    </div>
  );
}

export default GhyrPage;

