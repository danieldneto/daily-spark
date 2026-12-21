import React, { useEffect, useState } from 'react';
import {
  Bell,
  Check,
  Copy,
  Heart,
  Mail,
  Send,
  Shuffle,
  Sparkles,
} from 'lucide-react';
import { getCookie, setCookie } from './utils/cookies';

interface Quote {
  id: number;
  text: string;
  author: string;
  category: string;
  fromCommunity: boolean;
  createdAt: string;
}

const CATEGORIES = ['Inspiração', 'Disciplina', 'Coragem', 'Foco', 'Superação', 'Gratidão'];

export const App: React.FC = () => {
  const [quote, setQuote] = useState<Quote | null>(null);
  const [communityQuotes, setCommunityQuotes] = useState<Quote[]>([]);
  const [copied, setCopied] = useState(false);

  // Preferências de Notificação via Cookies
  const [notifyEnabled, setNotifyEnabled] = useState(
    () => getCookie('dailyspark_notify_enabled') === '1'
  );
  const [notifyTime, setNotifyTime] = useState(
    () => getCookie('dailyspark_notify_time') || '08:00'
  );
  const [notifyStatus, setNotifyStatus] = useState('');

  // Assinatura de E-mail
  const [email, setEmail] = useState(() => getCookie('dailyspark_email') || '');
  const [emailTime, setEmailTime] = useState('08:00');
  const [emailMsg, setEmailMsg] = useState('');
  const [emailBusy, setEmailBusy] = useState(false);

  // Envio de frase pela comunidade
  const [newText, setNewText] = useState('');
  const [newAuthor, setNewAuthor] = useState('');
  const [newCategory, setNewCategory] = useState('Inspiração');
  const [submitMsg, setSubmitMsg] = useState('');

  const loadInitial = async () => {
    try {
      const [todayRes, commRes] = await Promise.all([
        fetch('/api/quotes/today'),
        fetch('/api/quotes?community=true'),
      ]);
      if (todayRes.ok) setQuote(await todayRes.json());
      if (commRes.ok) setCommunityQuotes(await commRes.json());
    } catch {
      setQuote({
        id: 0,
        text: 'Pequenos passos consistentes todos os dias constroem resultados extraordinários.',
        author: 'DailySpark',
        category: 'Disciplina',
        fromCommunity: false,
        createdAt: new Date().toISOString(),
      });
    }
  };

  useEffect(() => {
    loadInitial();
  }, []);

  // Verifica periodicamente o horário salvo no cookie para disparar a notificação do navegador
  useEffect(() => {
    if (!notifyEnabled || !quote) return;
    const check = () => {
      const now = new Date();
      const hhmm = `${String(now.getHours()).padStart(2, '0')}:${String(
        now.getMinutes()
      ).padStart(2, '0')}`;
      const today = now.toISOString().slice(0, 10);
      const lastSent = getCookie('dailyspark_last_notified');

      if (hhmm === notifyTime && lastSent !== today && Notification.permission === 'granted') {
        new Notification('✨ Frase do Dia — DailySpark', {
          body: `"${quote.text}" — ${quote.author}`,
        });
        setCookie('dailyspark_last_notified', today);
      }
    };
    const id = window.setInterval(check, 25_000);
    return () => window.clearInterval(id);
  }, [notifyEnabled, notifyTime, quote]);

  const handleRandomQuote = async () => {
    try {
      const res = await fetch('/api/quotes/random');
      if (res.ok) setQuote(await res.json());
    } catch {
      // ignore
    }
  };

  const handleCopy = async () => {
    if (!quote) return;
    try {
      await navigator.clipboard.writeText(`"${quote.text}" — ${quote.author}`);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // ignore
    }
  };

  const handleSaveBrowserNotify = async () => {
    if (!('Notification' in window)) {
      setNotifyStatus('Seu navegador não suporta notificações.');
      return;
    }
    let perm = Notification.permission;
    if (perm === 'default') {
      perm = await Notification.requestPermission();
    }
    if (perm !== 'granted') {
      setNotifyStatus('Permissão negada no navegador. Libere nas configurações do site.');
      return;
    }

    setCookie('dailyspark_notify_time', notifyTime);
    setCookie('dailyspark_notify_enabled', '1');
    setNotifyEnabled(true);
    setNotifyStatus(`Notificação salva nos cookies para todos os dias às ${notifyTime}!`);
  };

  const handleDisableBrowserNotify = () => {
    setCookie('dailyspark_notify_enabled', '0');
    setNotifyEnabled(false);
    setNotifyStatus('Notificações do navegador pausadas.');
  };

  const handleTestNotification = async () => {
    if (!quote || !('Notification' in window)) return;
    let perm = Notification.permission;
    if (perm === 'default') perm = await Notification.requestPermission();
    if (perm === 'granted') {
      new Notification('✨ DailySpark — Teste de Notificação', {
        body: `"${quote.text}" — ${quote.author}`,
      });
    } else {
      setNotifyStatus('Autorize as notificações no navegador para testar.');
    }
  };

  const handleSubscribeEmail = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setEmailBusy(true);
    setEmailMsg('');
    try {
      const res = await fetch('/api/subscriptions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: email.trim(), notifyTime: emailTime }),
      });
      if (!res.ok) throw new Error('Verifique o e-mail informado.');
      setCookie('dailyspark_email', email.trim());
      setEmailMsg(`Agendado! Você receberá a frase todos os dias às ${emailTime}.`);
    } catch (err) {
      setEmailMsg((err as Error).message || 'Erro ao agendar e-mail.');
    } finally {
      setEmailBusy(false);
    }
  };

  const handleTestEmail = async () => {
    if (!email.trim()) {
      setEmailMsg('Digite seu e-mail antes de testar.');
      return;
    }
    setEmailBusy(true);
    setEmailMsg('');
    try {
      const res = await fetch('/api/subscriptions/test', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: email.trim() }),
      });
      const data = await res.json();
      setEmailMsg(data.message || 'Teste disparado!');
    } catch {
      setEmailMsg('Erro ao disparar teste de e-mail.');
    } finally {
      setEmailBusy(false);
    }
  };

  const handleSubmitQuote = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newText.trim()) return;
    setSubmitMsg('');
    try {
      const res = await fetch('/api/quotes', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          text: newText.trim(),
          author: newAuthor.trim() || 'Anônimo',
          category: newCategory,
        }),
      });
      if (!res.ok) throw new Error('Escreva uma frase com pelo menos 8 caracteres.');
      const created = (await res.json()) as Quote;
      setCommunityQuotes((prev) => [created, ...prev]);
      setQuote(created);
      setNewText('');
      setNewAuthor('');
      setSubmitMsg('Obrigado! Sua frase já está no site e na rotação diária.');
    } catch (err) {
      setSubmitMsg((err as Error).message || 'Não foi possível enviar a frase.');
    }
  };

  return (
    <div className="page">
      <header className="header">
        <div className="logo">
          <Sparkles size={18} /> DailySpark
        </div>
        <span className="date-pill">
          {new Date().toLocaleDateString('pt-BR', {
            weekday: 'long',
            day: '2-digit',
            month: 'long',
          })}
        </span>
      </header>

      <section className="quote-hero">
        <span className="cat-pill">{quote?.category || 'Inspiração'}</span>
        <blockquote>“{quote?.text || 'Carregando sua frase do dia...'}”</blockquote>
        <div className="quote-author">— {quote?.author || 'DailySpark'}</div>

        <div className="hero-actions">
          <button type="button" className="btn-secondary" onClick={handleCopy}>
            {copied ? <Check size={15} /> : <Copy size={15} />}
            {copied ? 'Copiado!' : 'Copiar frase'}
          </button>
          <button type="button" className="btn-primary" onClick={handleRandomQuote}>
            <Shuffle size={15} /> Outra frase
          </button>
        </div>
      </section>

      <section className="cards-grid">
        <div className="card">
          <div className="card-title">
            <Bell size={18} />
            <h2>Notificação no Navegador (Cookies)</h2>
          </div>
          <p className="card-desc">
            Salve o horário preferido nos cookies do seu navegador para receber a frase do dia como
            notificação sem precisar criar conta.
          </p>

          <label className="field">
            <span>Horário diário</span>
            <input
              type="time"
              value={notifyTime}
              onChange={(e) => setNotifyTime(e.target.value)}
            />
          </label>

          <div className="btn-row">
            <button type="button" className="btn-primary" onClick={handleSaveBrowserNotify}>
              {notifyEnabled ? 'Atualizar Horário' : 'Ativar Notificação'}
            </button>
            <button type="button" className="btn-secondary" onClick={handleTestNotification}>
              Testar Agora
            </button>
            {notifyEnabled && (
              <button
                type="button"
                className="btn-ghost"
                onClick={handleDisableBrowserNotify}
              >
                Pausar
              </button>
            )}
          </div>
          {notifyStatus && <p className="feedback">{notifyStatus}</p>}
        </div>

        <form className="card" onSubmit={handleSubscribeEmail}>
          <div className="card-title">
            <Mail size={18} />
            <h2>Receber Todo Dia por E-mail</h2>
          </div>
          <p className="card-desc">
            Escolha seu melhor horário e receba uma dose diária de motivação direto na sua caixa de
            entrada.
          </p>

          <div className="row-2">
            <label className="field">
              <span>Seu e-mail</span>
              <input
                type="email"
                placeholder="voce@exemplo.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </label>
            <label className="field">
              <span>Horário</span>
              <input
                type="time"
                value={emailTime}
                onChange={(e) => setEmailTime(e.target.value)}
              />
            </label>
          </div>

          <div className="btn-row">
            <button type="submit" className="btn-primary" disabled={emailBusy}>
              Agendar E-mail Diário
            </button>
            <button
              type="button"
              className="btn-secondary"
              disabled={emailBusy}
              onClick={handleTestEmail}
            >
              Enviar Teste
            </button>
          </div>
          {emailMsg && <p className="feedback">{emailMsg}</p>}
        </form>
      </section>

      <section className="card community-card">
        <div className="card-title">
          <Heart size={18} />
          <h2>Envie Sua Própria Frase para o Site</h2>
        </div>
        <p className="card-desc">
          Tem uma frase que te ajuda nos dias difíceis? Compartilhe para inspirar outras pessoas!
        </p>

        <form className="submit-form" onSubmit={handleSubmitQuote}>
          <textarea
            rows={3}
            maxLength={400}
            placeholder="Escreva aqui sua frase motivacional..."
            value={newText}
            onChange={(e) => setNewText(e.target.value)}
            required
          />
          <div className="submit-row">
            <input
              type="text"
              placeholder="Seu nome ou autor (opcional)"
              value={newAuthor}
              onChange={(e) => setNewAuthor(e.target.value)}
            />
            <select value={newCategory} onChange={(e) => setNewCategory(e.target.value)}>
              {CATEGORIES.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
            <button type="submit" className="btn-primary">
              <Send size={14} /> Publicar Frase
            </button>
          </div>
          {submitMsg && <p className="feedback">{submitMsg}</p>}
        </form>

        {communityQuotes.length > 0 && (
          <div className="community-list">
            <h3>Enviadas pela comunidade ({communityQuotes.length})</h3>
            <div className="mini-quotes">
              {communityQuotes.slice(0, 6).map((q) => (
                <div className="mini-quote" key={q.id}>
                  <p>“{q.text}”</p>
                  <span>
                    — {q.author} • {q.category}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}
      </section>
    </div>
  );
};
