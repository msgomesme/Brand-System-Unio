"use client";

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

interface SidebarItem {
  slug: string;
  title: string;
  order?: number;
}

interface SidebarProps {
  items: SidebarItem[]; // Kept for interface compatibility but we use the exact layout from print
  isOpen?: boolean;
  toggleSidebar?: () => void;
}

// Estutura exata do menu conforme a imagem sidebar.png
const MENU_STRUCTURE = [
  {
    id: 'estrategia',
    name: 'ESTRATÉGIA',
    items: [
      { slug: '06-Golden-Circle', title: 'Propósito', iconType: 'proposito' },
      { slug: '05-Posicionamento', title: 'Posicionamento', iconType: 'posicionamento' }
    ]
  },
  {
    id: 'identidade_visual',
    name: 'IDENTIDADE VISUAL',
    items: [
      { slug: '22-Paleta-de-Cores', title: 'Cores', iconType: 'cores' },
      { slug: '23-Conjunto-Tipografico', title: 'Tipografia', iconType: 'tipografia' },
      { slug: '21-Simbolos-e-Logotipo', title: 'Logotipo', iconType: 'logotipo' }
    ]
  },
  {
    id: 'inicio',
    name: 'INÍCIO',
    items: [
      { slug: 'index', title: 'Introdução', iconType: 'inicio' }
    ]
  },
  {
    id: 'tom_de_voz',
    name: 'TOM DE VOZ',
    items: [
      { slug: '14-Tom-e-Voz', title: 'Princípios', iconType: 'principios' }
    ]
  }
];

const getIcon = (type: string) => {
  switch (type) {
    case 'inicio':
      return (
        <svg className="menu-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
          <path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z" />
          <path d="M9 22V12h6v10" />
        </svg>
      );
    case 'proposito':
      return (
        <svg className="menu-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
          <circle cx="12" cy="12" r="10" />
          <polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76" />
        </svg>
      );
    case 'posicionamento':
      return (
        <svg className="menu-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
          <circle cx="12" cy="12" r="10" />
          <circle cx="12" cy="12" r="6" />
          <circle cx="12" cy="12" r="2" />
        </svg>
      );
    case 'cores':
      return (
        <svg className="menu-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
          <path d="M12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 14.7255 3.09032 17.1962 4.85857 19C5.34794 19.5 5.23432 20.0612 4.90868 20.5739C4.46914 21.2659 4.88764 22 5.7083 22H12Z" />
          <circle cx="7.5" cy="10.5" r="1.5" />
          <circle cx="11.5" cy="7.5" r="1.5" />
          <circle cx="16.5" cy="9.5" r="1.5" />
        </svg>
      );
    case 'tipografia':
      return (
        <svg className="menu-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
          <path d="M4 7V4h16v3M9 20h6M12 4v16" />
        </svg>
      );
    case 'logotipo':
      return (
        <svg className="menu-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
          <path d="M12 2l9 4.9v9.8L12 22l-9-5.3V6.9L12 2z" />
        </svg>
      );
    case 'principios':
      return (
        <svg className="menu-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
          <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
        </svg>
      );
    default:
      return (
        <svg className="menu-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
          <circle cx="12" cy="12" r="10" />
          <path d="M12 16V12M12 8H12.01" />
        </svg>
      );
  }
};

export const Sidebar: React.FC<SidebarProps> = ({ isOpen = true, toggleSidebar }) => {
  const pathname = usePathname();

  return (
    <aside className="sidebar no-scrollbar">
      <div className="sidebar-inner">
        <div className="sidebar-header">
          <div className="sidebar-logo">
            <Link href="/">O</Link>
          </div>
          {toggleSidebar && (
            <button 
              onClick={toggleSidebar} 
              className="sidebar-close-btn"
              title="Fechar Menu"
              aria-label="Fechar barra lateral"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5}>
                <rect x="3" y="3" width="18" height="18" rx="2" />
                <path d="M9 3v18M16 15l-3-3 3-3" />
              </svg>
            </button>
          )}
        </div>
        
        <nav className="sidebar-nav">
          {MENU_STRUCTURE.map((category) => (
            <div key={category.id} className="sidebar-category">
              <div className="sidebar-label">{category.name}</div>
              <ul className="sidebar-menu">
                {category.items.map((item) => {
                  const href = item.slug === 'index' ? '/' : `/diretrizes/${item.slug}`;
                  const isActive = pathname === href || (pathname === '/' && item.slug === 'index');
                  
                  return (
                    <li key={item.slug} className="sidebar-menu-item">
                      <Link 
                        href={href} 
                        className={`sidebar-link ${isActive ? 'active' : ''}`}
                      >
                        {getIcon(item.iconType)}
                        <span className="item-name">{item.title}</span>
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </nav>
        
        <div className="sidebar-profile">
          <Link href="/perfil" className={`sidebar-link ${pathname === '/perfil' ? 'active' : ''}`}>
            <svg className="menu-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
              <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
              <circle cx="12" cy="7" r="4" />
            </svg>
            <span className="item-name">Perfil</span>
          </Link>
        </div>
      </div>
    </aside>
  );
};
