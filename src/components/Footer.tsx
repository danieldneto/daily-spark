import React from 'react';
import { Mail, Rss, Sparkles } from 'lucide-react';
import type { PageId } from '../types/quote';
import { ALL_QUOTES, CONTACT_EMAIL } from '../data/quotes';

interface FooterProps {
  onNavigate: (page: PageId) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <div className="footer-brand">
          <div className="footer-logo">
            <Sparkles size={16} />
            <span>
              Daily<strong>Spark</strong>
            </span>
          </div>
          <p>
            Inspiração diária 100% estática, ultraleve e livre de rastreadores. Alimentada
            manualmente via Markdown ({ALL_QUOTES.length} frases) com feed RSS nativo.
          </p>
        </div>

        <div className="footer-cols">
          <div className="footer-col">
            <h4>Navegação</h4>
            <button type="button" onClick={() => onNavigate('inicio')}>
              Frase do Dia
            </button>
            <button type="button" onClick={() => onNavigate('explorar')}>
              Explorar Acervo
            </button>
            <button type="button" onClick={() => onNavigate('favoritos')}>
              Meus Favoritos
            </button>
            <button type="button" onClick={() => onNavigate('sobre')}>
              Sobre o Projeto
            </button>
          </div>

          <div className="footer-col">
            <h4>Canais & Curadoria</h4>
            <button type="button" onClick={() => onNavigate('rss')}>
              <Rss size={13} /> RSS & Lembretes
            </button>
            <a href="/rss.xml" target="_blank" rel="noreferrer">
              <Rss size={13} /> Abrir /rss.xml
            </a>
            <button type="button" onClick={() => onNavigate('enviar')}>
              <Mail size={13} /> Enviar uma Frase
            </button>
            <a href={`mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent('Sugestão de frase — DailySpark')}`}>
              <Mail size={13} /> {CONTACT_EMAIL}
            </a>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} DailySpark • Um projeto OpenCaramelo</span>
        <span>Sem backend • 100% Markdown + RSS</span>
      </div>
    </footer>
  );
};
