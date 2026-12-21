import React from 'react';
import {
  Bookmark,
  Compass,
  Info,
  Mail,
  Moon,
  Rss,
  Sparkles,
  Sun,
} from 'lucide-react';
import type { PageId, ThemeMode } from '../types/quote';

interface NavbarProps {
  currentPage: PageId;
  onNavigate: (page: PageId) => void;
  favoritesCount: number;
  theme: ThemeMode;
  onToggleTheme: () => void;
}

const NAV_ITEMS: { id: PageId; label: string; shortLabel: string; icon: React.ReactNode }[] = [
  { id: 'inicio', label: 'Hoje', shortLabel: 'Hoje', icon: <Sparkles size={16} /> },
  { id: 'explorar', label: 'Explorar', shortLabel: 'Explorar', icon: <Compass size={16} /> },
  { id: 'favoritos', label: 'Favoritos', shortLabel: 'Salvos', icon: <Bookmark size={16} /> },
  { id: 'rss', label: 'RSS & Alertas', shortLabel: 'RSS', icon: <Rss size={16} /> },
  { id: 'enviar', label: 'Enviar Frase', shortLabel: 'Enviar', icon: <Mail size={16} /> },
  { id: 'sobre', label: 'Sobre', shortLabel: 'Sobre', icon: <Info size={16} /> },
];

export const Navbar: React.FC<NavbarProps> = ({
  currentPage,
  onNavigate,
  favoritesCount,
  theme,
  onToggleTheme,
}) => {
  return (
    <>
      <header className="navbar-wrap">
        <div className="navbar">
          <button
            type="button"
            className="brand-btn"
            onClick={() => onNavigate('inicio')}
            aria-label="Ir para o início"
          >
            <span className="brand-mark">
              <Sparkles size={17} />
            </span>
            <span className="brand-text">
              Daily<strong>Spark</strong>
            </span>
          </button>

          <nav className="nav-links" aria-label="Navegação principal">
            {NAV_ITEMS.map((item) => {
              const active = currentPage === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  className={`nav-pill ${active ? 'is-active' : ''}`}
                  onClick={() => onNavigate(item.id)}
                >
                  {item.icon}
                  <span>{item.label}</span>
                  {item.id === 'favoritos' && favoritesCount > 0 && (
                    <span className="nav-badge">{favoritesCount}</span>
                  )}
                </button>
              );
            })}
          </nav>

          <div className="nav-actions">
            <a
              href="/rss.xml"
              target="_blank"
              rel="noreferrer"
              className="icon-btn rss-icon-btn"
              title="Abrir Feed RSS (/rss.xml)"
              aria-label="Abrir Feed RSS"
            >
              <Rss size={16} />
            </a>
            <button
              type="button"
              className="icon-btn"
              onClick={onToggleTheme}
              title={theme === 'dark' ? 'Mudar para tema claro' : 'Mudar para tema escuro'}
              aria-label="Alternar tema"
            >
              {theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
            </button>
          </div>
        </div>
      </header>

      <nav className="mobile-bottom-nav" aria-label="Navegação mobile">
        {NAV_ITEMS.map((item) => {
          const active = currentPage === item.id;
          return (
            <button
              key={item.id}
              type="button"
              className={`mobile-nav-item ${active ? 'is-active' : ''}`}
              onClick={() => onNavigate(item.id)}
            >
              <span className="mobile-nav-icon">
                {item.icon}
                {item.id === 'favoritos' && favoritesCount > 0 && (
                  <span className="mobile-dot">{favoritesCount}</span>
                )}
              </span>
              <span>{item.shortLabel}</span>
            </button>
          );
        })}
      </nav>
    </>
  );
};
