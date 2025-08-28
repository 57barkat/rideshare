import React, { useState } from 'react';
import Header from './Header';
import Sidebar from './Sidebar';
import Footer from './Footer';
import '../styles/Layout.css'; // Add a CSS file for layout styles

const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  // Pass collapse state and toggle to Sidebar
  return (
    <div className="layout">
      <Header />
      <div className="layout-body">
        <Sidebar collapsed={sidebarCollapsed} onToggle={() => setSidebarCollapsed(!sidebarCollapsed)} />
        <main
          className={`layout-main${sidebarCollapsed ? ' collapsed' : ''}`}
          style={{marginTop:"64px", height:"calc(100vh - 140px)", overflowY:"auto"}}
        >
          {children}
        </main>
      </div>
      <Footer />
    </div>
  );
};

export default Layout;
