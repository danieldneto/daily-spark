import React, { useMemo, useState } from 'react';
import {
  Compass,
  Search,
  Shuffle,
  Sparkles,
  X,
} from 'lucide-react';
import type { Quote } from '../types/quote';
import { ALL_QUOTES, CATEGORIES } from '../data/quotes';
import { QuoteCard } from '../components/QuoteCard';

interface ExplorePageProps {
  initialCategory?: string;
  favorites: string[];
  onToggleFavorite: (id: string) => void;
  onCopy: (quote: Quote) => void;
  onDownload: (quote: Quote) => void;
  onFocus: (quote: Quote) => void;
}

type SortMode = 'recent' | 'alpha' | 'random';

export const ExplorePage: React.FC<ExplorePageProps> = ({
  initialCategory = 'Todas',
  favorites,
  onToggleFavorite,
  onCopy,
  onDownload,
  onFocus,
}) => {
  const [query, setQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState(initialCategory || 'Todas');
  const [onlyFeatured, setOnlyFeatured] = useState(false);
  const [sortMode, setSortMode] = useState<SortMode>('recent');
  const [shuffleSeed, setShuffleSeed] = useState(0);

  const filteredQuotes = useMemo(() => {
    const qLower = query.trim().toLowerCase();

    const list = ALL_QUOTES.filter((item) => {
      if (selectedCategory !== 'Todas' && item.category !== selectedCategory) {
        return false;
      }
      if (onlyFeatured && !item.featured) {
        return false;
      }
      if (!qLower) return true;
      return (
        item.text.toLowerCase().includes(qLower) ||
        item.author.toLowerCase().includes(qLower) ||
        item.category.toLowerCase().includes(qLower) ||
        item.reflection.toLowerCase().includes(qLower)
      );
    });

    if (sortMode === 'alpha') {
      return [...list].sort((a, b) => a.text.localeCompare(b.text, 'pt-BR'));
    }
    if (sortMode === 'random') {
      const copy = [...list];
      let seed = shuffleSeed + 1;
      for (let i = copy.length - 1; i > 0; i--) {
        seed = (seed * 9301 + 49297) % 233280;
        const j = Math.floor((seed / 233280) * (i + 1));
        [copy[i], copy[j]] = [copy[j], copy[i]];
      }
      return copy;
    }
    return [...list].sort((a, b) => b.date.localeCompare(a.date));
  }, [query, selectedCategory, onlyFeatured, sortMode, shuffleSeed]);

  return (
    <div className="page-stack">
      <header className="page-hero animate-rise">
        <span className="hero-kicker">
          <Compass size={13} /> Acervo Completo
        </span>
        <h1>Explore todas as frases</h1>
        <p>
          Pesquise por palavra-chave, autor ou categoria. Todo o acervo é carregado diretamente do
          arquivo <code>content/frases.md</code> com zero latência.
        </p>
      </header>

      <section className="filter-panel animate-rise" style={{ animationDelay: '70ms' }}>
        <div className="search-row">
          <div className="search-input-wrap">
            <Search size={17} className="search-icon" />
            <input
              type="text"
              placeholder="Buscar por frase, autor, tema ou reflexão..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
            {query && (
              <button
                type="button"
                className="clear-search-btn"
                onClick={() => setQuery('')}
                aria-label="Limpar busca"
              >
                <X size={15} />
              </button>
            )}
          </div>

          <div className="sort-controls">
            <button
              type="button"
              className={`chip-toggle ${onlyFeatured ? 'is-active' : ''}`}
              onClick={() => setOnlyFeatured((v) => !v)}
            >
              <Sparkles size={14} /> Só destaques
            </button>

            <select
              aria-label="Ordenação"
              value={sortMode}
              onChange={(e) => {
                const next = e.target.value as SortMode;
                setSortMode(next);
                if (next === 'random') setShuffleSeed((s) => s + 1);
              }}
            >
              <option value="recent">Mais recentes</option>
              <option value="alpha">Ordem alfabética</option>
              <option value="random">Ordem aleatória</option>
            </select>

            <button
              type="button"
              className="btn btn-secondary btn-sm"
              onClick={() => {
                setSortMode('random');
                setShuffleSeed((s) => s + 1);
              }}
              title="Embaralhar acervo"
            >
              <Shuffle size={14} /> Embaralhar
            </button>
          </div>
        </div>

        <div className="category-pills-row">
          <button
            type="button"
            className={`filter-pill ${selectedCategory === 'Todas' ? 'is-active' : ''}`}
            onClick={() => setSelectedCategory('Todas')}
          >
            Todas <span>{ALL_QUOTES.length}</span>
          </button>
          {CATEGORIES.map((cat) => (
            <button
              key={cat.name}
              type="button"
              className={`filter-pill ${selectedCategory === cat.name ? 'is-active' : ''}`}
              style={{ '--pill-accent': cat.accent } as React.CSSProperties}
              onClick={() => setSelectedCategory(cat.name)}
            >
              <span className="pill-dot" />
              {cat.name} <span>{cat.count}</span>
            </button>
          ))}
        </div>
      </section>

      <div className="results-bar">
        <span>
          Exibindo <strong>{filteredQuotes.length}</strong> de {ALL_QUOTES.length} frases
        </span>
        {(query || selectedCategory !== 'Todas' || onlyFeatured) && (
          <button
            type="button"
            className="text-link-btn"
            onClick={() => {
              setQuery('');
              setSelectedCategory('Todas');
              setOnlyFeatured(false);
            }}
          >
            Limpar filtros
          </button>
        )}
      </div>

      {filteredQuotes.length === 0 ? (
        <div className="empty-state animate-rise">
          <Search size={28} />
          <h3>Nenhuma frase encontrada</h3>
          <p>Tente outro termo de busca ou remova os filtros selecionados.</p>
          <button
            type="button"
            className="btn btn-primary"
            onClick={() => {
              setQuery('');
              setSelectedCategory('Todas');
              setOnlyFeatured(false);
            }}
          >
            Mostrar todas as frases
          </button>
        </div>
      ) : (
        <div className="quotes-grid">
          {filteredQuotes.map((q, idx) => (
            <QuoteCard
              key={q.id}
              quote={q}
              index={idx}
              isFavorite={favorites.includes(q.id)}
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
