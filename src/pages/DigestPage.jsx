import React from 'react';
import './Page.css';

function DigestPage() {
  return (
    <div className="page digest-page">
      <header>
        <h1>Digest PWA</h1>
        <p className="subtitle">Content Digest Application</p>
      </header>
      <main>
        <div className="content-card">
          <h2>Digest Application</h2>
          <p>This is the digest application running on <code>localhost:5173/digest</code></p>
          <div className="info-section">
            <h3>PWA Information</h3>
            <ul>
              <li>Subdomain: <strong>digest</strong></li>
              <li>Origin: <code>{window.location.origin}</code></li>
              <li>Installable: Yes (check manifest)</li>
            </ul>
          </div>
          <div className="digest-content">
            <h3>Recent Digests</h3>
            <div className="digest-item">
              <h4>Daily Summary - Today</h4>
              <p>Your daily digest of important updates and notifications.</p>
            </div>
            <div className="digest-item">
              <h4>Weekly Report</h4>
              <p>Weekly summary of activities and statistics.</p>
            </div>
            <div className="digest-item">
              <h4>Monthly Overview</h4>
              <p>Complete monthly digest with trends and insights.</p>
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

export default DigestPage;

