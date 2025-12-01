import React from 'react';
import './Page.css';

function FormsPage() {
  return (
    <div className="page forms-page">
      <header>
        <h1>Forms PWA</h1>
        <p className="subtitle">Form Management Application</p>
      </header>
      <main>
        <div className="content-card">
          <h2>Forms Application</h2>
          <p>This is the forms application running on <code>localhost:5173/forms</code></p>
          <div className="info-section">
            <h3>PWA Information</h3>
            <ul>
              <li>Subdomain: <strong>forms</strong></li>
              <li>Origin: <code>{window.location.origin}</code></li>
              <li>Installable: Yes (check manifest)</li>
            </ul>
          </div>
          <div className="form-demo">
            <h3>Sample Form</h3>
            <form>
              <div className="form-group">
                <label htmlFor="form-name">Form Name:</label>
                <input type="text" id="form-name" placeholder="Enter form name" />
              </div>
              <div className="form-group">
                <label htmlFor="form-type">Form Type:</label>
                <select id="form-type">
                  <option>Survey</option>
                  <option>Registration</option>
                  <option>Contact</option>
                </select>
              </div>
              <button type="submit" className="submit-button">Submit Form</button>
            </form>
          </div>
          <button className="install-button" id="installButton" style={{ display: 'none' }}>
            Install App
          </button>
        </div>
      </main>
    </div>
  );
}

export default FormsPage;

