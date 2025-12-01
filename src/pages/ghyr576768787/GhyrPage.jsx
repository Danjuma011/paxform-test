import React from 'react';
import InstallButton from '../../components/InstallButton';
import './Page.css';

function GhyrPage() {
  return (
    <div className="page ghyr-page">
      <header>
        <h1>Form PWA</h1>
        <p className="subtitle">Custom Application</p>
      </header>
      <main>
        <div className="content-card">
          <h2>Form Application</h2>
          <p>This is the form application running on <code>{window.location.origin}</code></p>
          <div className="info-section">
            <h3>PWA Information</h3>
            <ul>
              <li>Subdomain: <strong>form</strong></li>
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
          <InstallButton appName="Form App" />
        </div>
      </main>
    </div>
  );
}

export default GhyrPage;

