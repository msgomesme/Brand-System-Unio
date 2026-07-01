"use client";

import React, { useState } from 'react';
import { Sidebar } from './Sidebar';
import { MainContent } from './MainContent';
import '../styles/layout.css';

interface SidebarItem {
  slug: string;
  title: string;
  order?: number;
}

interface LayoutProps {
  children: React.ReactNode;
  sidebarItems: SidebarItem[];
}

export const Layout: React.FC<LayoutProps> = ({ children, sidebarItems }) => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  const toggleSidebar = () => {
    setIsSidebarOpen(prev => !prev);
  };

  return (
    <div className={`layout-container ${isSidebarOpen ? 'sidebar-open' : 'sidebar-closed'}`}>
      <Sidebar items={sidebarItems} isOpen={isSidebarOpen} toggleSidebar={toggleSidebar} />
      <MainContent isSidebarOpen={isSidebarOpen} toggleSidebar={toggleSidebar}>
        {children}
      </MainContent>
    </div>
  );
};
