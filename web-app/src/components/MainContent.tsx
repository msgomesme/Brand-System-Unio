"use client";

import React from 'react';
import { usePathname } from 'next/navigation';

interface MainContentProps {
  children: React.ReactNode;
  isSidebarOpen: boolean;
  toggleSidebar: () => void;
}

export const MainContent: React.FC<MainContentProps> = ({ 
  children, 
  isSidebarOpen, 
  toggleSidebar 
}) => {
  const pathname = usePathname();
  const pathParts = pathname.split('/').filter(Boolean);
  
  return (
    <main className="main-content no-scrollbar">
      <div className="top-bar">
        <div style={{ display: 'flex', alignItems: 'center' }}>
          <button 
            onClick={toggleSidebar} 
            className="sidebar-toggle-btn"
            aria-label={isSidebarOpen ? "Fechar barra lateral" : "Abrir barra lateral"}
            title={isSidebarOpen ? "Fechar Menu" : "Abrir Menu"}
          >
            {isSidebarOpen ? (
              // Icon: Collapse Left
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M11 19l-7-7 7-7m8 14l-7-7 7-7" />
              </svg>
            ) : (
              // Icon: Menu / Hamburger
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            )}
          </button>
          
          <div className="breadcrumbs">
            <span>Unio</span>
            {pathParts.map((part, index) => (
              <React.Fragment key={index}>
                <span className="breadcrumb-separator">/</span>
                <span>{part.replace(/-/g, ' ')}</span>
              </React.Fragment>
            ))}
          </div>
        </div>
      </div>
      <div className="content-wrapper">
        {children}
      </div>
    </main>
  );
};
