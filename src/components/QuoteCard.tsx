import React from 'react';
import {
  Bookmark,
  Copy,
  Download,
  Maximize2,
  Sparkles,
} from 'lucide-react';
import type { Quote } from '../types/quote';
import { getCategoryAccent } from '../data/quotes';

interface QuoteCardProps {
  quote: Quote;
  isFavorite: boolean;
  onToggleFavorite: (id: string) => void;
  onCopy: (quote: Quote) => void;
  onDownload: (quote: Quote) => void;
  onFocus: (quote: Quote) => void;
  index?: number;
}

export const QuoteCard: React.FC<QuoteCardProps> = ({
  quote,
  isFavorite,
  onToggleFavorite,
  onCopy,
  onDownload,
  onFocus,
  index = 0,
}) => {
  const accent = getCategoryAccent(quote.category);

  return (
    <article
      className="quote-card animate-rise"
      style={
        {
          '--card-accent': accent,
          animationDelay: `${Math.min(index * 45, 360)}ms`,
        } as React.CSSProperties
      }
    >
      <div className="quote-card-top">
        <span className="cat-chip" style={{ '--chip-accent': accent } as React.CSSProperties}>
          <span className="cat-dot" />
          {quote.category}
        </span>
        {quote.featured && (
          <span className="featured-tag" title="Frase em destaque">
            <Sparkles size={12} /> Destaque
          </span>
        )}
      </div>

      <blockquote className="quote-card-text">“{quote.text}”</blockquote>

      {quote.reflection && (
        <p className="quote-card-reflection">
          <strong>Reflexão:</strong> {quote.reflection}
        </p>
      )}

      <div className="quote-card-footer">
        <span className="quote-card-author">— {quote.author}</span>

        <div className="quote-card-actions">
          <button
            type="button"
            className={`card-icon-btn ${isFavorite ? 'is-favorited' : ''}`}
            onClick={() => onToggleFavorite(quote.id)}
            title={isFavorite ? 'Remover dos favoritos' : 'Salvar nos favoritos'}
            aria-label={isFavorite ? 'Remover dos favoritos' : 'Salvar nos favoritos'}
          >
            <Bookmark size={15} fill={isFavorite ? 'currentColor' : 'none'} />
          </button>
          <button
            type="button"
            className="card-icon-btn"
            onClick={() => onCopy(quote)}
            title="Copiar frase"
            aria-label="Copiar frase"
          >
            <Copy size={15} />
          </button>
          <button
            type="button"
            className="card-icon-btn"
            onClick={() => onDownload(quote)}
            title="Baixar imagem (PNG)"
            aria-label="Baixar imagem da frase"
          >
            <Download size={15} />
          </button>
          <button
            type="button"
            className="card-icon-btn"
            onClick={() => onFocus(quote)}
            title="Abrir em Modo Reflexão"
            aria-label="Abrir em Modo Reflexão"
          >
            <Maximize2 size={15} />
          </button>
        </div>
      </div>
    </article>
  );
};
