import React, { useEffect } from 'react';
import {
  Bookmark,
  Copy,
  Download,
  Shuffle,
  Sparkles,
  X,
} from 'lucide-react';
import type { Quote } from '../types/quote';
import { getCategoryAccent } from '../data/quotes';

interface FocusModalProps {
  quote: Quote | null;
  isFavorite: boolean;
  onClose: () => void;
  onShuffle: () => void;
  onCopy: (quote: Quote) => void;
  onDownload: (quote: Quote) => void;
  onToggleFavorite: (id: string) => void;
}

export const FocusModal: React.FC<FocusModalProps> = ({
  quote,
  isFavorite,
  onClose,
  onShuffle,
  onCopy,
  onDownload,
  onToggleFavorite,
}) => {
  useEffect(() => {
    if (!quote) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight' || e.key === ' ') {
        e.preventDefault();
        onShuffle();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [quote, onClose, onShuffle]);

  if (!quote) return null;
  const accent = getCategoryAccent(quote.category);

  return (
    <div
      className="focus-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label="Modo Reflexão"
      onClick={onClose}
    >
      <div
        className="focus-modal"
        style={{ '--focus-accent': accent } as React.CSSProperties}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="focus-breathing-halo" aria-hidden="true" />

        <div className="focus-top">
          <span className="focus-label">
            <Sparkles size={14} /> Modo Reflexão
          </span>
          <button
            type="button"
            className="icon-btn"
            onClick={onClose}
            aria-label="Fechar modo reflexão"
          >
            <X size={18} />
          </button>
        </div>

        <div className="focus-body" key={quote.id}>
          <span className="cat-chip" style={{ '--chip-accent': accent } as React.CSSProperties}>
            <span className="cat-dot" />
            {quote.category}
          </span>

          <blockquote className="focus-quote">“{quote.text}”</blockquote>
          <p className="focus-author">— {quote.author}</p>

          {quote.reflection && (
            <div className="focus-reflection">
              <span>Pergunta para hoje</span>
              <p>{quote.reflection}</p>
            </div>
          )}
        </div>

        <div className="focus-actions">
          <button
            type="button"
            className={`btn btn-secondary ${isFavorite ? 'is-favorited' : ''}`}
            onClick={() => onToggleFavorite(quote.id)}
          >
            <Bookmark size={15} fill={isFavorite ? 'currentColor' : 'none'} />
            {isFavorite ? 'Salva' : 'Salvar'}
          </button>
          <button type="button" className="btn btn-secondary" onClick={() => onCopy(quote)}>
            <Copy size={15} /> Copiar
          </button>
          <button type="button" className="btn btn-secondary" onClick={() => onDownload(quote)}>
            <Download size={15} /> Baixar Card
          </button>
          <button type="button" className="btn btn-primary" onClick={onShuffle}>
            <Shuffle size={15} /> Próxima Frase
          </button>
        </div>

        <p className="focus-hint">
          Dica: pressione <kbd>Espaço</kbd> ou <kbd>→</kbd> para sortear • <kbd>Esc</kbd> para sair
        </p>
      </div>
    </div>
  );
};
