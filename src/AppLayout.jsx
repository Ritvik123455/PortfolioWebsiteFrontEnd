
import React from 'react';
import Sidebar from './components/Sidebar';
import AppHeader from './components/AppHeader';

export default function AppLayout({ children }) {
  return (
    <div style={{ display: 'flex', background: '#f8f9fa', minHeight: '100vh' }}>
      <Sidebar />
  <div style={{ flex: 1, minHeight: '100vh', overflowY: 'auto', background: '#f8f9fa', marginLeft: '220px' }}>
        <AppHeader />
        <div style={{ marginTop: '1rem' }}>
          {children}
        </div>
      </div>
    </div>
  );
}
