import React, { useMemo } from 'react';
import {
  Bookmark,
  Compass,
  Download,
  Flame,
  Sparkles,
  Trash2,
} from 'lucide-react';
import type { PageId, Quote } from '../types/quote';
import { ALL_QUOTES } from '../data/quotes';
import { QuoteCard } from '../components/QuoteCard';

interface FavoritesPageProps {
  favorites: string[];
  streak: number;
  totalVisits: number;
  onToggleFavorite: (id: string) => void;
  onClearFavorites: () => void;
  onCopy: (quote: Quote) => void;
  onDownload: (quote: Quote) => void;
  onFocus: (quote: Quote) => void;
  onNavigate: (page: PageId) => void;
  onNotify: (msg: string) => void;
}

export const FavoritesPage: React.FC<FavoritesPageProps> = ({
  favorites,
  streak,
  totalVisits,
  onToggleFavorite,
  onClearFavorites,
  onCopy,
  onDownload,
  onFocus,
  onNavigate,
  onNotify,
}) => {
  const favoriteQuotes = useMemo(
    () => ALL_QUOTES.filter((q) => favorites.includes(q.id)),
    [favorites]
  );

  const handleExportMarkdown = () => {
    if (favoriteQuotes.length === 0) return;
    const md = [
      '# Minhas Frases Favoritas — DailySpark',
      '',
      ...favoriteQuotes.flatMap((q) => [
        `## ${q.text}`,
        `- **Autor:** ${q.author}`,
        `- **Categoria:** ${q.category}`,
        q.reflection ? `- **Reflexão:** ${q.reflection}` : '',
        '',
      ]),
    ]
      .filter((line, idx, arr) => !(line === '' && arr[idx - 1] === ''))
      .join('\n');

    const blob = new Blob([md], { type: 'text/markdown;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'meus-favoritos-dailyspark.md';
    a.click();
    URL.revokeObjectURL(url);
    onNotify('Arquivo Markdown com seus favoritos baixado!');
  };

  return (
    <div className="page-stack">
      <header className="page-hero animate-rise">
        <span className="hero-kicker">
          <Bookmark size={13} /> Coleção Pessoal
        </span>
        <h1>Suas frases favoritas</h1>
        <p>
          Tudo fica salvo localmente no seu navegador com total privacidade. Exporte sua coleção em
          Markdown quando quiser.
        </p>
      </header>

      <section className="stats-row animate-rise" style={{ animationDelay: '70ms' }}>
        <div className="stat-card">
          <Bookmark size={18} className="stat-icon amber" />
          <div>
            <strong>{favoriteQuotes.length}</strong>
            <span>Frases salvas</span>
          </div>
        </div>
        <div className="stat-card">
          <Flame size={18} className="stat-icon rose" />
          <div>
            <strong>{streak}</strong>
            <span>{streak === 1 ? 'Dia de sequência' : 'Dias de sequência'}</span>
          </div>
        </div>
        <div className="stat-card">
          <Sparkles size={18} className="stat-icon sky" />
          <div>
            <strong>{totalVisits}</strong>
            <span>{totalVisits === 1 ? 'Dia visitado' : 'Dias visitados'}</span>
          </div>
        </div>
      </section>

      {favoriteQuotes.length > 0 && (
        <div className="results-bar">
          <span>
            <strong>{favoriteQuotes.length}</strong>{' '}
            {favoriteQuotes.length === 1 ? 'frase guardada' : 'frases guardadas'}
          </span>
          <div className="btn-inline-group">
            <button
              type="button"
              className="btn btn-secondary btn-sm"
              onClick={handleExportMarkdown}
            >
              <Download size={14} /> Exportar .md
            </button>
            <button
              type="button"
              className="btn btn-ghost btn-sm"
              onClick={onClearFavorites}
            >
              <Trash2 size={14} /> Limpar tudo
            </button>
          </div>
        </div>
      )}

      {favoriteQuotes.length === 0 ? (
        <div className="empty-state animate-rise">
          <Bookmark size={30} />
          <h3>Sua coleção ainda está vazia</h3>
          <p>
            Clique no ícone de marcador em qualquer frase para guardá-la aqui e revisitar nos dias
            em que precisar de um empurrão.
          </p>
          <button
            type="button"
            className="btn btn-primary"
            onClick={() => onNavigate('explorar')}
          >
            <Compass size={15} /> Explorar o Acervo
          </button>
        </div>
      ) : (
        <div className="quotes-grid">
          {favoriteQuotes.map((q, idx) => (
            <QuoteCard
              key={q.id}
              quote={q}
              index={idx}
              isFavorite
              onToggleFavorite={onToggleFavorite}
              onCopy={onCopy}
              onDownload={onDownload}
              onFocus={onFocus}
            />
          ))}
        </div>
      )}
    </div>
  );
};
