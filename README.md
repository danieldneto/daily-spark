# ✨ DailySpark — Inspiração Diária em Markdown & RSS

![React](https://img.shields.io/badge/React-18%20%2B%20Vite-61DAFB?style=for-the-badge&logo=react&logoColor=000)
![TypeScript](https://img.shields.io/badge/TypeScript-Strict-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![Markdown](https://img.shields.io/badge/Content-Markdown-000000?style=for-the-badge&logo=markdown&logoColor=white)
![RSS](https://img.shields.io/badge/Feed-RSS%202.0-FFA500?style=for-the-badge&logo=rss&logoColor=white)
![Static](https://img.shields.io/badge/Zero%20Backend-100%25%20Est%C3%A1tico-10B981?style=for-the-badge)

O **DailySpark** é uma experiência web ultraleve e 100% estática que entrega uma **dose diária de clareza, disciplina e inspiração**. Sem backend, sem banco de dados e sem rastreadores: todas as frases vivem em um único arquivo **Markdown** (`content/frases.md`) que alimenta automaticamente a interface e o **feed RSS (`/rss.xml`)**.

---

## ✨ O que há de novo

- 📝 **Alimentado por Markdown (`content/frases.md`)** — adicione, edite ou destaque frases em segundos, com autor, categoria, data e pergunta de reflexão.
- 📡 **Feed RSS 2.0 automático (`/rss.xml`)** — gerado automaticamente no `dev` e no `build` para leitores RSS (Feedly, Inoreader, NetNewsWire), Slack, Discord ou automações.
- ✉️ **Envio de frases por e-mail** — página dedicada com prévia ao vivo e gerador de mensagem pronta para **`contato@opencaramelo.com`**.
- 🎨 **Frontend completamente refeito (6 telas)**:
  - **Hoje** — Frase do Dia determinística, sequência de visitas (streak), troca animada, download de **Card PNG** pronto para redes sociais e **Modo Reflexão** em tela cheia.
  - **Explorar** — busca instantânea por texto/autor/tema, filtros por categoria, destaques e embaralhamento.
  - **Favoritos** — coleção salva localmente no navegador com exportação em `.md`.
  - **RSS & Alertas** — link do feed, prévia dos itens e lembrete opcional via notificação do navegador salva em cookies.
  - **Enviar Frase** — compositor de e-mail para `contato@opencaramelo.com`.
  - **Sobre** — detalhes do projeto, arquitetura sem backend e guia do formato Markdown.
- 🌗 **Tema Escuro & Claro** — alternância suave entre *Obsidian Gold* e *Warm Paper*.

---

## 📝 Como adicionar novas frases manualmente

Abra o arquivo [`content/frases.md`](./content/frases.md) e adicione um novo bloco no final:

```markdown
## Sua nova frase inspiradora aqui.
- **Autor:** Nome do Autor
- **Categoria:** Disciplina
- **Data:** 2026-05-01
- **Destaque:** sim
- **Reflexão:** Uma pergunta curta para acompanhar a leitura.
```

Ao rodar `npm run dev` ou `npm run build`, a nova frase aparece imediatamente no site e no arquivo `public/rss.xml` (e `dist/rss.xml`).

---

## 🚀 Como Iniciar

### Desenvolvimento Local

```bash
npm install
npm run dev
```

Acesse: **`http://localhost:5173`** (e o feed RSS em **`http://localhost:5173/rss.xml`**).

### Build de Produção (Estático)

```bash
SITE_URL=https://seudominio.com npm run build
```

Os arquivos prontos para deploy (Vercel, Netlify, Cloudflare Pages, GitHub Pages ou Nginx) ficam em `dist/`.

### Docker Compose (Nginx Ultraleve)

```bash
docker compose up --build
```

Acesse: **`http://localhost:8080`**

---

## 📬 Contato & Curadoria

Quer sugerir uma frase para entrar no acervo? Envie um e-mail para:

**`contato@opencaramelo.com`**
