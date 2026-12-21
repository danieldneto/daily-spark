import React, { useMemo, useState } from 'react';
import {
  Bell,
  Check,
  Copy,
  ExternalLink,
  Rss,
  Sparkles,
} from 'lucide-react';
import type { Quote } from '../types/quote';
import { ALL_QUOTES } from '../data/quotes';

interface RssAndRemindersPageProps {
  todayQuote: Quote;
  notifyEnabled: boolean;
  notifyTime: string;
  notifyStatus: string;
  onChangeNotifyTime: (time: string) => void;
  onSaveBrowserNotify: () => void;
  onDisableBrowserNotify: () => void;
  onTestNotification: () => void;
  onNotify: (msg: string) => void;
}

const RSS_READERS = [
  {
    name: 'Feedly / Inoreader / NetNewsWire',
    desc: 'Cole a URL do feed para receber cada nova frase adicionada ao Markdown direto na sua caixa de leitura.',
  },
  {
    name: 'Slack, Discord ou Telegram',
    desc: 'Conecte o /rss.xml a um bot RSS ou webhook para publicar inspiração diária no canal da sua equipe.',
  },
  {
    name: 'Apple Shortcuts / Automação',
    desc: 'Leia o XML automaticamente todas as manhãs e exiba uma notificação nativa no iPhone, iPad ou Mac.',
  },
];

export const RssAndRemindersPage: React.FC<RssAndRemindersPageProps> = ({
  todayQuote,
  notifyEnabled,
  notifyTime,
  notifyStatus,
  onChangeNotifyTime,
  onSaveBrowserNotify,
  onDisableBrowserNotify,
  onTestNotification,
  onNotify,
}) => {
  const [copiedUrl, setCopiedUrl] = useState(false);

  const rssUrl = useMemo(() => {
    if (typeof window === 'undefined') return '/rss.xml';
    return `${window.location.origin}/rss.xml`;
  }, []);

  const latestFeedItems = useMemo(
    () => [...ALL_QUOTES].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 5),
    []
  );

  const handleCopyRssUrl = async () => {
    try {
      await navigator.clipboard.writeText(rssUrl);
      setCopiedUrl(true);
      onNotify('URL do feed RSS copiada!');
      setTimeout(() => setCopiedUrl(false), 2000);
    } catch {
      onNotify('Não foi possível copiar automaticamente.');
    }
  };

  return (
    <div className="page-stack">
      <header className="page-hero animate-rise">
        <span className="hero-kicker">
          <Rss size={13} /> Feed RSS & Alertas Locais
        </span>
        <h1>Acompanhe do seu jeito, sem cadastro</h1>
        <p>
          O DailySpark gera automaticamente um feed <strong>RSS 2.0</strong> válido a partir do
          arquivo Markdown e oferece lembretes locais no navegador salvos em cookies.
        </p>
      </header>

      <section className="two-col-layout">
        {/* RSS Card */}
        <div className="glass-panel animate-rise" style={{ animationDelay: '70ms' }}>
          <div className="panel-head">
            <div className="feature-icon amber">
              <Rss size={20} />
            </div>
            <div>
              <h2>Feed RSS Nativo</h2>
              <p>Atualizado automaticamente a cada nova frase no Markdown.</p>
            </div>
          </div>

          <div className="rss-url-box">
            <code>{rssUrl}</code>
            <div className="rss-url-actions">
              <button
                type="button"
                className="btn btn-primary btn-sm"
                onClick={handleCopyRssUrl}
              >
                {copiedUrl ? <Check size={14} /> : <Copy size={14} />}
                {copiedUrl ? 'Copiado!' : 'Copiar URL'}
              </button>
              <a
                href="/rss.xml"
                target="_blank"
                rel="noreferrer"
                className="btn btn-secondary btn-sm"
              >
                <ExternalLink size={14} /> Abrir XML
              </a>
            </div>
          </div>

          <div className="guide-list">
            {RSS_READERS.map((r) => (
              <div className="guide-item" key={r.name}>
                <strong>{r.name}</strong>
                <p>{r.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Browser Notifications Card */}
        <div className="glass-panel animate-rise" style={{ animationDelay: '130ms' }}>
          <div className="panel-head">
            <div className="feature-icon sky">
              <Bell size={20} />
            </div>
            <div>
              <h2>Notificação no Navegador</h2>
              <p>Preferência salva em cookie local — zero servidor envolvido.</p>
            </div>
          </div>

          <div className="notify-status-banner">
            <span className={`status-dot ${notifyEnabled ? 'is-on' : ''}`} />
            <span>
              {notifyEnabled
                ? `Ativa diariamente às ${notifyTime}`
                : 'Lembretes do navegador desativados'}
            </span>
          </div>

          <label className="field-group">
            <span>Escolha o horário diário</span>
            <input
              type="time"
              value={notifyTime}
              onChange={(e) => onChangeNotifyTime(e.target.value)}
            />
          </label>

          <div className="btn-inline-group">
            <button
              type="button"
              className="btn btn-primary"
              onClick={onSaveBrowserNotify}
            >
              {notifyEnabled ? 'Atualizar Horário' : 'Ativar Notificação'}
            </button>
            <button
              type="button"
              className="btn btn-secondary"
              onClick={onTestNotification}
            >
              Testar Agora
            </button>
            {notifyEnabled && (
              <button
                type="button"
                className="btn btn-ghost"
                onClick={onDisableBrowserNotify}
              >
                Pausar
              </button>
            )}
          </div>

          {notifyStatus && <p className="inline-feedback">{notifyStatus}</p>}

          <div className="preview-notif">
            <span className="preview-notif-label">
              <Sparkles size={12} /> Prévia da notificação de hoje
            </span>
            <strong>✨ Frase do Dia — DailySpark</strong>
            <p>
              “{todayQuote.text}” — {todayQuote.author}
            </p>
          </div>
        </div>
      </section>

      {/* Live RSS Feed Preview */}
      <section className="glass-panel animate-rise" style={{ animationDelay: '170ms' }}>
        <div className="section-header">
          <div>
            <h2>Prévia dos itens mais recentes no RSS</h2>
            <p>Estes são os últimos itens publicados automaticamente em <code>/rss.xml</code>.</p>
          </div>
          <a href="/rss.xml" target="_blank" rel="noreferrer" className="text-link-btn">
            Ver XML completo <ExternalLink size={14} />
          </a>
        </div>

        <div className="rss-preview-list">
          {latestFeedItems.map((item) => (
            <div className="rss-preview-item" key={item.id}>
              <div className="rss-preview-meta">
                <span className="rss-cat">{item.category}</span>
                <span>{item.date}</span>
              </div>
              <p className="rss-preview-quote">“{item.text}”</p>
              <span className="rss-preview-author">— {item.author}</span>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
