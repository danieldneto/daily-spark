import React, { useMemo } from 'react';
import {
  ArrowRight,
  Bookmark,
  Calendar,
  Compass,
  Copy,
  Download,
  Flame,
  Mail,
  Maximize2,
  Rss,
  Shuffle,
  Sparkles,
} from 'lucide-react';
import type { PageId, Quote } from '../types/quote';
import {
  ALL_QUOTES,
  CATEGORIES,
  CONTACT_EMAIL,
  getCategoryAccent,
} from '../data/quotes';
import { QuoteCard } from '../components/QuoteCard';

interface HomePageProps {
  currentQuote: Quote;
  isTodayQuote: boolean;
  quoteKey: number;
  favorites: string[];
  streak: number;
  onShuffle: () => void;
  onResetToday: () => void;
  onToggleFavorite: (id: string) => void;
  onCopy: (quote: Quote) => void;
  onDownload: (quote: Quote) => void;
  onFocus: (quote: Quote) => void;
  onNavigate: (page: PageId, category?: string) => void;
}

export const HomePage: React.FC<HomePageProps> = ({
  currentQuote,
  isTodayQuote,
  quoteKey,
  favorites,
  streak,
  onShuffle,
  onResetToday,
  onToggleFavorite,
  onCopy,
  onDownload,
  onFocus,
  onNavigate,
}) => {
  const accent = getCategoryAccent(currentQuote.category);
  const isFav = favorites.includes(currentQuote.id);

  const todayFormatted = useMemo(
    () =>
      new Date().toLocaleDateString('pt-BR', {
        weekday: 'long',
        day: '2-digit',
        month: 'long',
        year: 'numeric',
      }),
    []
  );

  const highlighted = useMemo(
    () =>
      ALL_QUOTES.filter((q) => q.featured && q.id !== currentQuote.id).slice(0, 3),
    [currentQuote.id]
  );

  return (
    <div className="page-stack">
      {/* Top Meta Strip */}
      <div className="hero-meta-strip animate-rise">
        <span className="meta-pill">
          <Calendar size={14} />
          <span className="capitalize">{todayFormatted}</span>
        </span>
        <div className="meta-right">
          <span className="meta-pill streak-pill" title="Dias seguidos visitando o DailySpark">
            <Flame size={14} />
            <strong>{streak}</strong> {streak === 1 ? 'dia seguido' : 'dias seguidos'}
          </span>
          <span className="meta-pill">
            <Sparkles size={14} /> {ALL_QUOTES.length} frases no acervo
          </span>
        </div>
      </div>

      {/* Main Hero Quote Stage */}
      <section
        className="hero-stage animate-rise"
        style={{ '--hero-accent': accent } as React.CSSProperties}
      >
        <div className="hero-glow" aria-hidden="true" />

        <div className="hero-top-row">
          <span className="hero-kicker">
            <Sparkles size={13} />
            {isTodayQuote ? 'Frase do Dia' : 'Frase Sorteada'}
          </span>

          <div className="hero-top-right">
            {!isTodayQuote && (
              <button
                type="button"
                className="text-link-btn"
                onClick={onResetToday}
              >
                Voltar à frase de hoje
              </button>
            )}
            <span
              className="cat-chip"
              style={{ '--chip-accent': accent } as React.CSSProperties}
            >
              <span className="cat-dot" />
              {currentQuote.category}
            </span>
          </div>
        </div>

        <div className="hero-quote-wrap" key={`${currentQuote.id}-${quoteKey}`}>
          <div className="hero-quote-mark" aria-hidden="true">
            “
          </div>
          <blockquote className="hero-quote">{currentQuote.text}</blockquote>
          <p className="hero-author">— {currentQuote.author}</p>

          {currentQuote.reflection && (
            <div className="hero-reflection">
              <span className="reflection-label">Reflexão do dia</span>
              <p>{currentQuote.reflection}</p>
            </div>
          )}
        </div>

        <div className="hero-actions">
          <button
            type="button"
            className="btn btn-primary"
            onClick={onShuffle}
          >
            <Shuffle size={16} /> Outra Frase
          </button>
          <button
            type="button"
            className={`btn btn-secondary ${isFav ? 'is-favorited' : ''}`}
            onClick={() => onToggleFavorite(currentQuote.id)}
          >
            <Bookmark size={16} fill={isFav ? 'currentColor' : 'none'} />
            {isFav ? 'Favoritada' : 'Favoritar'}
          </button>
          <button
            type="button"
            className="btn btn-secondary"
            onClick={() => onCopy(currentQuote)}
          >
            <Copy size={16} /> Copiar
          </button>
          <button
            type="button"
            className="btn btn-secondary"
            onClick={() => onDownload(currentQuote)}
          >
            <Download size={16} /> Baixar Card
          </button>
          <button
            type="button"
            className="btn btn-ghost"
            onClick={() => onFocus(currentQuote)}
          >
            <Maximize2 size={15} /> Modo Reflexão
          </button>
        </div>
      </section>

      {/* Dual Feature Cards: RSS & Email Submission */}
      <section className="bento-two">
        <div className="feature-panel animate-rise" style={{ animationDelay: '90ms' }}>
          <div className="feature-icon amber">
            <Rss size={20} />
          </div>
          <div className="feature-content">
            <h3>Assine via RSS ou Alerta Local</h3>
            <p>
              Receba as frases no seu leitor RSS favorito (<code>/rss.xml</code>) ou ative um
              lembrete diário direto no navegador — sem conta e sem backend.
            </p>
            <div className="feature-links">
              <button
                type="button"
                className="btn btn-secondary btn-sm"
                onClick={() => onNavigate('rss')}
              >
                Configurar RSS & Alertas <ArrowRight size={14} />
              </button>
              <a
                href="/rss.xml"
                target="_blank"
                rel="noreferrer"
                className="btn btn-ghost btn-sm"
              >
                Abrir XML
              </a>
            </div>
          </div>
        </div>

        <div className="feature-panel animate-rise" style={{ animationDelay: '150ms' }}>
          <div className="feature-icon rose">
            <Mail size={20} />
          </div>
          <div className="feature-content">
            <h3>Envie sua Frase por E-mail</h3>
            <p>
              Tem uma frase marcante para compartilhar? Envie diretamente para nossa curadoria em{' '}
              <strong>{CONTACT_EMAIL}</strong> e ela pode entrar no arquivo Markdown do projeto.
            </p>
            <div className="feature-links">
              <button
                type="button"
                className="btn btn-secondary btn-sm"
                onClick={() => onNavigate('enviar')}
              >
                Preparar E-mail <ArrowRight size={14} />
              </button>
              <a
                href={`mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(
                  'Sugestão de frase — DailySpark'
                )}`}
                className="btn btn-ghost btn-sm"
              >
                Abrir E-mail
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Categories Strip */}
      <section className="section-block animate-rise" style={{ animationDelay: '180ms' }}>
        <div className="section-header">
          <div>
            <h2>Explore por Tema</h2>
            <p>Escolha o estado de espírito que você precisa fortalecer hoje.</p>
          </div>
          <button
            type="button"
            className="text-link-btn"
            onClick={() => onNavigate('explorar')}
          >
            Ver acervo completo <ArrowRight size={14} />
          </button>
        </div>

        <div className="categories-grid">
          {CATEGORIES.map((cat) => (
            <button
              key={cat.name}
              type="button"
              className="category-tile"
              style={{ '--tile-accent': cat.accent } as React.CSSProperties}
              onClick={() => onNavigate('explorar', cat.name)}
            >
              <div className="category-tile-top">
                <span className="cat-dot-lg" />
                <span className="category-count">{cat.count}</span>
              </div>
              <strong>{cat.name}</strong>
              <p>{cat.description}</p>
            </button>
          ))}
        </div>
      </section>

      {/* Curated Highlights */}
      <section className="section-block animate-rise" style={{ animationDelay: '220ms' }}>
        <div className="section-header">
          <div>
            <h2>Destaques da Curadoria</h2>
            <p>Frases selecionadas do nosso arquivo Markdown para salvar ou compartilhar.</p>
          </div>
          <button
            type="button"
            className="btn btn-secondary btn-sm"
            onClick={() => onNavigate('explorar')}
          >
            <Compass size={14} /> Explorar todas
          </button>
        </div>

        <div className="quotes-grid">
          {highlighted.map((q, idx) => (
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
      </section>
    </div>
  );
};
