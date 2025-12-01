import React from 'react';
import { Link } from 'react-router-dom';
import './Page.css';


function HomePage() {
  return (
    <div className="page home-page" style={{ background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' }}>
      <header>
        <h1>Multi-PWA Test App</h1>
        <p className="subtitle">Select a page to view</p>
      </header>
      <main>
        <div className="content-card">
          <h2>Available Pages</h2>
          <p>Click on any page below to navigate:</p>
          <div className="page-links">
            <Link to="/forms" className="page-link forms-link">
              <h3>Forms</h3>
              <p>Form Management Application</p>
            </Link>
            <Link to="/digest" className="page-link digest-link">
              <h3>Digest</h3>
              <p>Content Digest Application</p>
            </Link>
            <Link to="/ghyr576768787" className="page-link ghyr-link">
              <h3>Ghyr576768787</h3>
              <p>Custom Application</p>
            </Link>
          </div>
          <div className="info-section">
            <h3>Access Pages Directly:</h3>
            <ul>
              <li><code>http://localhost:5173/forms</code></li>
              <li><code>http://localhost:5173/digest</code></li>
              <li><code>http://localhost:5173/ghyr576768787</code></li>
            </ul>
          </div>
        </div>
      </main>
    </div>
  );
}

export default HomePage;

