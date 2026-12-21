import React from 'react';
import {
  ArrowRight,
  Cpu,
  FileText,
  Info,
  Mail,
  Rss,
  ShieldCheck,
  Sparkles,
  Zap,
} from 'lucide-react';
import type { PageId } from '../types/quote';
import { ALL_QUOTES, CATEGORIES, CONTACT_EMAIL } from '../data/quotes';

interface AboutPageProps {
  onNavigate: (page: PageId) => void;
}

const MARKDOWN_SNIPPET = `## Sua nova frase inspiradora aqui.
- **Autor:** Nome do Autor
- **Categoria:** Disciplina
- **Data:** 2026-05-01
- **Destaque:** sim
- **Reflexão:** Uma pergunta curta para acompanhar a leitura.`;

export const AboutPage: React.FC<AboutPageProps> = ({ onNavigate }) => {
  return (
    <div className="page-stack">
      <header className="page-hero animate-rise">
        <span className="hero-kicker">
          <Info size={13} /> Sobre o Projeto
        </span>
        <h1>Inspiração diária, leve como deveria ser</h1>
        <p>
          O <strong>DailySpark</strong> nasceu com uma proposta simples: oferecer um momento calmo
          de clareza todos os dias, sem anúncios, sem login, sem banco de dados pesado e sem
          rastreadores.
        </p>
      </header>

      {/* Core Pillars */}
      <section className="pillars-grid animate-rise" style={{ animationDelay: '70ms' }}>
        <article className="pillar-card">
          <div className="feature-icon amber">
            <Zap size={20} />
          </div>
          <h3>100% Estático & Ultraleve</h3>
          <p>
            Removemos todo o backend e banco de dados. O site compila para arquivos estáticos
            minúsculos, carregando em milissegundos em qualquer dispositivo.
          </p>
        </article>

        <article className="pillar-card">
          <div className="feature-icon sky">
            <FileText size={20} />
          </div>
          <h3>Alimentado por Markdown</h3>
          <p>
            Todas as {ALL_QUOTES.length} frases em {CATEGORIES.length} categorias vivem em um único
            arquivo <code>content/frases.md</code>, fácil de ler, versionar no Git e atualizar.
          </p>
        </article>

        <article className="pillar-card">
          <div className="feature-icon rose">
            <Rss size={20} />
          </div>
          <h3>RSS Automático</h3>
          <p>
            A cada build ou edição local, o script gera automaticamente o <code>/rss.xml</code> no
            padrão RSS 2.0 para quem prefere acompanhar em leitores ou automações.
          </p>
        </article>

        <article className="pillar-card">
          <div className="feature-icon emerald">
            <ShieldCheck size={20} />
          </div>
          <h3>Privacidade Absoluta</h3>
          <p>
            Seus favoritos, tema e horário de notificação ficam apenas no seu navegador. Nenhum dado
            pessoal é enviado para servidores externos.
          </p>
        </article>
      </section>

      {/* Architecture Flow */}
      <section className="glass-panel animate-rise" style={{ animationDelay: '130ms' }}>
        <div className="panel-head">
          <div className="feature-icon amber">
            <Cpu size={20} />
          </div>
          <div>
            <h2>Como funciona por baixo dos panos</h2>
            <p>Uma arquitetura enxuta pensada para manutenção mínima e máxima velocidade.</p>
          </div>
        </div>

        <div className="arch-flow">
          <div className="arch-step">
            <span className="arch-num">01</span>
            <h4>content/frases.md</h4>
            <p>Você edita ou adiciona novas frases em Markdown puro.</p>
          </div>
          <div className="arch-arrow" aria-hidden="true">
            →
          </div>
          <div className="arch-step">
            <span className="arch-num">02</span>
            <h4>Build Vite + Script RSS</h4>
            <p>O Markdown vira catálogo tipado na interface e gera <code>/rss.xml</code>.</p>
          </div>
          <div className="arch-arrow" aria-hidden="true">
            →
          </div>
          <div className="arch-step">
            <span className="arch-num">03</span>
            <h4>Entrega Estática</h4>
            <p>Servido por Nginx, GitHub Pages, Cloudflare Pages ou Vercel sem backend.</p>
          </div>
        </div>
      </section>

      {/* Markdown Example */}
      <section className="two-col-layout animate-rise" style={{ animationDelay: '170ms' }}>
        <div className="glass-panel">
          <div className="panel-head compact">
            <FileText size={18} className="stat-icon amber" />
            <h3>Formato do arquivo Markdown</h3>
          </div>
          <p className="muted-copy">
            Para cadastrar manualmente novas frases, basta adicionar um bloco como este em{' '}
            <code>content/frases.md</code>:
          </p>
          <pre className="code-block">
            <code>{MARKDOWN_SNIPPET}</code>
          </pre>
        </div>

        <div className="glass-panel justify-between">
          <div>
            <div className="panel-head compact">
              <Sparkles size={18} className="stat-icon rose" />
              <h3>Contato & Comunidade</h3>
            </div>
            <p className="muted-copy">
              O DailySpark é mantido com carinho pela <strong>OpenCaramelo</strong>. Sugestões de
              novas frases, melhorias ou parcerias podem ser enviadas diretamente por e-mail.
            </p>
          </div>

          <div className="about-cta-box">
            <a
              href={`mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(
                'Contato — DailySpark'
              )}`}
              className="btn btn-primary"
            >
              <Mail size={15} /> {CONTACT_EMAIL}
            </a>
            <button
              type="button"
              className="btn btn-secondary"
              onClick={() => onNavigate('enviar')}
            >
              Ir para Enviar Frase <ArrowRight size={14} />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
