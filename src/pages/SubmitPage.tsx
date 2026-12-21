import React, { useMemo, useState } from 'react';
import {
  Check,
  Copy,
  HeartHandshake,
  Mail,
  Send,
  Sparkles,
} from 'lucide-react';
import { CATEGORIES, CONTACT_EMAIL, getCategoryAccent } from '../data/quotes';

interface SubmitPageProps {
  onNotify: (msg: string) => void;
}

export const SubmitPage: React.FC<SubmitPageProps> = ({ onNotify }) => {
  const [quoteText, setQuoteText] = useState('');
  const [author, setAuthor] = useState('');
  const [category, setCategory] = useState(CATEGORIES[0]?.name || 'Inspiração');
  const [reflection, setReflection] = useState('');
  const [copiedEmail, setCopiedEmail] = useState(false);

  const previewText =
    quoteText.trim() ||
    'Escreva aqui uma frase que faz diferença nos seus dias para ver a prévia ao vivo.';
  const previewAuthor = author.trim() || 'Seu nome ou autor';
  const accent = getCategoryAccent(category);

  const emailSubject = 'Sugestão de frase — DailySpark';

  const emailBody = useMemo(() => {
    const lines = [
      'Olá equipe OpenCaramelo!',
      '',
      'Gostaria de sugerir a seguinte frase para o DailySpark:',
      '',
      `## ${quoteText.trim() || '[Escreva sua frase aqui]'}`,
      `- **Autor:** ${author.trim() || 'Anônimo'}`,
      `- **Categoria:** ${category}`,
      `- **Data:** ${new Date().toISOString().slice(0, 10)}`,
      '- **Destaque:** não',
      reflection.trim() ? `- **Reflexão:** ${reflection.trim()}` : '',
      '',
      'Obrigado!',
    ].filter((l) => l !== '');
    return lines.join('\n');
  }, [quoteText, author, category, reflection]);

  const mailtoHref = useMemo(
    () =>
      `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(
        emailSubject
      )}&body=${encodeURIComponent(emailBody)}`,
    [emailBody]
  );

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL);
      setCopiedEmail(true);
      onNotify(`E-mail ${CONTACT_EMAIL} copiado!`);
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      onNotify('Não foi possível copiar o e-mail.');
    }
  };

  const handleCopyTemplate = async () => {
    try {
      await navigator.clipboard.writeText(emailBody);
      onNotify('Texto pronto copiado! Agora é só colar no seu e-mail.');
    } catch {
      onNotify('Não foi possível copiar o texto.');
    }
  };

  return (
    <div className="page-stack">
      <header className="page-hero animate-rise">
        <span className="hero-kicker">
          <Mail size={13} /> Curadoria por E-mail
        </span>
        <h1>Envie sua frase para o DailySpark</h1>
        <p>
          Para manter o projeto ultraleve e livre de spam, recebemos novas sugestões diretamente por
          e-mail em <strong>{CONTACT_EMAIL}</strong>. Depois da curadoria, ela entra no arquivo{' '}
          <code>content/frases.md</code> e no feed RSS.
        </p>
      </header>

      {/* Direct Email Highlight Banner */}
      <section className="email-banner animate-rise" style={{ animationDelay: '60ms' }}>
        <div className="email-banner-left">
          <div className="feature-icon rose">
            <Mail size={22} />
          </div>
          <div>
            <span className="email-banner-label">Canal oficial de envio</span>
            <strong className="email-address">{CONTACT_EMAIL}</strong>
          </div>
        </div>
        <div className="btn-inline-group">
          <button
            type="button"
            className="btn btn-secondary"
            onClick={handleCopyEmail}
          >
            {copiedEmail ? <Check size={15} /> : <Copy size={15} />}
            {copiedEmail ? 'E-mail copiado' : 'Copiar E-mail'}
          </button>
          <a href={mailtoHref} className="btn btn-primary">
            <Send size={15} /> Abrir no App de E-mail
          </a>
        </div>
      </section>

      <section className="two-col-layout">
        {/* Composer */}
        <div className="glass-panel animate-rise" style={{ animationDelay: '110ms' }}>
          <div className="panel-head">
            <div className="feature-icon amber">
              <Sparkles size={20} />
            </div>
            <div>
              <h2>Monte sua mensagem (opcional)</h2>
              <p>Preencha abaixo para gerar o e-mail já formatado em Markdown.</p>
            </div>
          </div>

          <div className="form-stack">
            <label className="field-group">
              <span>Sua frase</span>
              <textarea
                rows={3}
                maxLength={360}
                placeholder="Ex.: A constância silenciosa constrói o que a pressa nunca alcança."
                value={quoteText}
                onChange={(e) => setQuoteText(e.target.value)}
              />
            </label>

            <div className="form-row-2">
              <label className="field-group">
                <span>Autor ou seu nome</span>
                <input
                  type="text"
                  maxLength={60}
                  placeholder="Ex.: Seu nome ou autor original"
                  value={author}
                  onChange={(e) => setAuthor(e.target.value)}
                />
              </label>

              <label className="field-group">
                <span>Categoria sugerida</span>
                <select value={category} onChange={(e) => setCategory(e.target.value)}>
                  {CATEGORIES.map((c) => (
                    <option key={c.name} value={c.name}>
                      {c.name}
                    </option>
                  ))}
                </select>
              </label>
            </div>

            <label className="field-group">
              <span>Pergunta de reflexão (opcional)</span>
              <input
                type="text"
                maxLength={180}
                placeholder="Ex.: Qual pequeno gesto você pode fazer hoje?"
                value={reflection}
                onChange={(e) => setReflection(e.target.value)}
              />
            </label>

            <div className="btn-inline-group">
              <a href={mailtoHref} className="btn btn-primary">
                <Send size={15} /> Enviar para {CONTACT_EMAIL}
              </a>
              <button
                type="button"
                className="btn btn-secondary"
                onClick={handleCopyTemplate}
              >
                <Copy size={15} /> Copiar Texto Pronto
              </button>
            </div>
          </div>
        </div>

        {/* Live Preview + Guidelines */}
        <div className="stack-col animate-rise" style={{ animationDelay: '160ms' }}>
          <div
            className="live-preview-card"
            style={{ '--card-accent': accent } as React.CSSProperties}
          >
            <span className="preview-badge">Prévia ao vivo no site</span>
            <span
              className="cat-chip"
              style={{ '--chip-accent': accent } as React.CSSProperties}
            >
              <span className="cat-dot" />
              {category}
            </span>
            <blockquote>“{previewText}”</blockquote>
            <p className="live-preview-author">— {previewAuthor}</p>
            {reflection.trim() && (
              <p className="live-preview-reflection">
                <strong>Reflexão:</strong> {reflection.trim()}
              </p>
            )}
          </div>

          <div className="glass-panel">
            <div className="panel-head compact">
              <HeartHandshake size={18} className="stat-icon amber" />
              <h3>Boas práticas de curadoria</h3>
            </div>
            <ul className="guidelines-list">
              <li>Frases curtas, autênticas e com impacto positivo real.</li>
              <li>Sempre credite o autor original quando souber quem escreveu.</li>
              <li>Textos autorais da comunidade são super bem-vindos!</li>
              <li>
                Após revisão, adicionamos diretamente no <code>content/frases.md</code>.
              </li>
            </ul>
          </div>
        </div>
      </section>
    </div>
  );
};
