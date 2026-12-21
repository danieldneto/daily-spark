import rawMarkdown from '../../content/frases.md?raw';
import type { CategoryInfo, Quote } from '../types/quote';

export const CONTACT_EMAIL = 'contato@opencaramelo.com';

const CATEGORY_META: Record<string, { accent: string; description: string }> = {
  Disciplina: {
    accent: '#f59e0b',
    description: 'Constância silenciosa que constrói grandes resultados.',
  },
  Coragem: {
    accent: '#f43f5e',
    description: 'Avançar com verdade mesmo quando existe incerteza.',
  },
  Foco: {
    accent: '#38bdf8',
    description: 'Proteger sua atenção e investir no que realmente importa.',
  },
  Superação: {
    accent: '#a855f7',
    description: 'Resiliência e calma para atravessar os dias difíceis.',
  },
  Gratidão: {
    accent: '#10b981',
    description: 'Reconhecer a beleza e o valor do que já existe hoje.',
  },
  Ação: {
    accent: '#fb923c',
    description: 'Tirar ideias do papel com passos concretos e imediatos.',
  },
  Recomeço: {
    accent: '#ec4899',
    description: 'Cada amanhecer como uma nova página em branco.',
  },
  Clareza: {
    accent: '#14b8a6',
    description: 'Mente serena para discernir o essencial do ruído.',
  },
  Inspiração: {
    accent: '#eab308',
    description: 'Faíscas criativas para olhar a vida com novos olhos.',
  },
};

function slugify(str: string): string {
  return str
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '')
    .slice(0, 48);
}

export function parseQuotesMarkdown(markdown: string): Quote[] {
  const blocks = markdown.split(/^##\s+/m).slice(1);
  const parsed: Quote[] = [];

  blocks.forEach((block, idx) => {
    const lines = block
      .split(/\r?\n/)
      .map((l) => l.trim())
      .filter(Boolean);
    const text = (lines[0] || '').trim();
    if (!text) return;

    let author = 'DailySpark';
    let category = 'Inspiração';
    let date = '2026-01-01';
    let featured = false;
    let reflection = '';

    for (const line of lines.slice(1)) {
      const clean = line.replace(/^[-*]\s*/, '');
      const match =
        clean.match(/^\*\*([^*]+?):\*\*\s*(.+)$/) ||
        clean.match(/^([^:]+):\s*(.+)$/);
      if (!match) continue;
      const key = match[1].trim().toLowerCase();
      const val = match[2].trim();

      if (key === 'autor' || key === 'author') author = val;
      else if (key === 'categoria' || key === 'category') category = val;
      else if (key === 'data' || key === 'date') date = val;
      else if (key === 'destaque' || key === 'featured') {
        featured = /^(sim|true|yes|1)$/i.test(val);
      } else if (
        key === 'reflexão' ||
        key === 'reflexao' ||
        key === 'reflection'
      ) {
        reflection = val;
      }
    }

    parsed.push({
      id: `${idx + 1}-${slugify(text)}`,
      index: idx + 1,
      text,
      author,
      category,
      date,
      featured,
      reflection,
    });
  });

  return parsed;
}

export const ALL_QUOTES: Quote[] = parseQuotesMarkdown(rawMarkdown);

export const CATEGORIES: CategoryInfo[] = (() => {
  const counts = new Map<string, number>();
  for (const q of ALL_QUOTES) {
    counts.set(q.category, (counts.get(q.category) || 0) + 1);
  }
  return Array.from(counts.entries())
    .map(([name, count]) => ({
      name,
      count,
      accent: CATEGORY_META[name]?.accent || '#f59e0b',
      description:
        CATEGORY_META[name]?.description ||
        'Pensamentos curados para iluminar o seu dia.',
    }))
    .sort((a, b) => b.count - a.count);
})();

export function getCategoryAccent(category: string): string {
  return CATEGORY_META[category]?.accent || '#f59e0b';
}

export function getQuoteOfTheDay(date = new Date()): Quote {
  if (ALL_QUOTES.length === 0) {
    return {
      id: 'fallback',
      index: 1,
      text: 'Comece hoje com calma, clareza e propósito.',
      author: 'DailySpark',
      category: 'Inspiração',
      date: date.toISOString().slice(0, 10),
      featured: true,
      reflection: 'Qual intenção você quer carregar consigo hoje?',
    };
  }
  const utcDays = Math.floor(
    Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()) / 86_400_000
  );
  const idx = ((utcDays % ALL_QUOTES.length) + ALL_QUOTES.length) % ALL_QUOTES.length;
  return ALL_QUOTES[idx];
}

export function getRandomQuote(excludeId?: string): Quote {
  if (ALL_QUOTES.length <= 1) return getQuoteOfTheDay();
  const pool = excludeId
    ? ALL_QUOTES.filter((q) => q.id !== excludeId)
    : ALL_QUOTES;
  return pool[Math.floor(Math.random() * pool.length)];
}

export function getQuoteById(id: string): Quote | undefined {
  return ALL_QUOTES.find((q) => q.id === id);
}

export const RAW_MARKDOWN_SOURCE = rawMarkdown;
