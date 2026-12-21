# ✨ DailySpark — Frase Motivacional do Dia

![Java](https://img.shields.io/badge/Java-17%20%2B%20Spring%20Boot-ED8B00?style=for-the-badge&logo=openjdk&logoColor=white)
![React](https://img.shields.io/badge/React-18%20%2B%20Vite-61DAFB?style=for-the-badge&logo=react&logoColor=000)
![SQLite](https://img.shields.io/badge/SQLite-Embutido-003B57?style=for-the-badge&logo=sqlite&logoColor=white)
![Docker](https://img.shields.io/badge/Docker-Compose%20Ready-2496ED?style=for-the-badge&logo=docker&logoColor=white)

Um site simples e leve que exibe uma **frase motivacional diária**, permite receber lembretes no **horário escolhido via notificação do navegador (salva em cookies)** ou **por e-mail**, e ainda abre espaço para que qualquer pessoa **envie sua própria frase** para inspirar a comunidade.

---

## ✨ Funcionalidades

- 🌅 **Frase do Dia automática** — muda diariamente de forma determinística, com botões para copiar ou sortear outra frase.
- 🔔 **Notificação no Navegador + Cookies** — escolha o horário diário, salve nos cookies do navegador sem criar conta e teste a notificação na hora.
- 📧 **Envio Diário por E-mail (SMTP)** — cadastre seu e-mail e horário; o scheduler em Java (`@Scheduled`) dispara automaticamente no horário escolhido (funciona em modo demonstração se o SMTP não estiver configurado).
- 💛 **Frases da Comunidade** — qualquer visitante pode enviar sua própria frase com autor e categoria para entrar no site e na rotação diária.

---

## 🚀 Como Iniciar

### Opção 1: Docker Compose (1 comando)

```bash
git clone https://github.com/danieldneto/daily-spark.git
cd daily-spark
docker compose up --build
```
Acesse: **`http://localhost:8080`**

*(Opcional)* Para enviar e-mails reais, passe as variáveis `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS` e `SMTP_FROM` no `.env` ou no `docker-compose.yml`.

### Opção 2: Desenvolvimento Local

```bash
# Terminal 1 — Backend Java (porta 8080)
cd backend && mvn spring-boot:run

# Terminal 2 — Frontend React + Vite (porta 5173)
cd frontend && npm install && npm run dev
```
Acesse: **`http://localhost:5173`**
