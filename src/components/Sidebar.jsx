import React from 'react';
import { Link } from 'react-router-dom';

export default function Sidebar() {
  return (
    <div style={{ width: '220px', background: '#fafafa', height: '100vh', borderRight: '1px solid #eee', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', padding: '2rem 1rem', position: 'fixed', left: 0, top: 0 }}>
      <div>
        <div style={{ fontWeight: 'bold', fontSize: '1.3rem', marginBottom: '2rem', color: '#2e7d32' }}>
          <span style={{ marginRight: '8px' }}>C.</span>capitalmind<br />premium
        </div>
        <nav>
          <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
            <li style={{ marginBottom: '1.2rem' }}><Link to="/" style={{ color: '#222', textDecoration: 'none', fontWeight: 'bold' }}>Home</Link></li>
            <li style={{ marginBottom: '1.2rem' }}><Link to="/portfolio" style={{ color: '#222', textDecoration: 'none', fontWeight: 'bold' }}>Portfolios</Link></li>
            <li style={{ marginBottom: '1.2rem' }}><Link to="/experimentals" style={{ color: '#222', textDecoration: 'none', fontWeight: 'bold' }}>Experimentals</Link></li>
            <li style={{ marginBottom: '1.2rem' }}><Link to="/slack-archives" style={{ color: '#222', textDecoration: 'none', fontWeight: 'bold' }}>Slack Archives</Link></li>
            <li style={{ marginBottom: '1.2rem' }}><Link to="/refer-friend" style={{ color: '#222', textDecoration: 'none', fontWeight: 'bold' }}>Refer a friend</Link></li>
            <li style={{ marginBottom: '1.2rem' }}><Link to="/gift-subscription" style={{ color: '#222', textDecoration: 'none', fontWeight: 'bold' }}>Gift a subscription</Link></li>
            <li style={{ marginBottom: '1.2rem' }}><Link to="/account" style={{ color: '#222', textDecoration: 'none', fontWeight: 'bold' }}>Account</Link></li>
          </ul>
        </nav>
      </div>
      <div style={{ color: '#2e7d32', fontWeight: 'bold', fontSize: '0.9rem', marginBottom: '1rem' }}>
        RN<br />CMP1Y<br />Valid till Apr 19, 2025
      </div>
    </div>
  );
}
