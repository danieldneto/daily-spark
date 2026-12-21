import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const INPUT_MD = path.join(ROOT, 'content', 'frases.md');
const OUTPUT_XML = path.join(ROOT, 'public', 'rss.xml');
const SITE_URL = (process.env.SITE_URL || 'https://dailyspark.opencaramelo.com').replace(/\/+$/, '');

function escapeXml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function slugify(str) {
  return str
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '')
    .slice(0, 48);
}

function parseMarkdownQuotes(markdown) {
  const blocks = markdown.split(/^##\s+/m).slice(1);
  return blocks
    .map((block, index) => {
      const lines = block.split(/\r?\n/).map((l) => l.trim()).filter(Boolean);
      const text = (lines[0] || '').trim();
      if (!text) return null;

      let author = 'DailySpark';
      let category = 'Inspiração';
      let date = '2026-01-01';
      let featured = false;
      let reflection = '';

      for (const line of lines.slice(1)) {
        const clean = line.replace(/^[-*]\s*/, '');
        const match = clean.match(/^\*\*([^*]+?):\*\*\s*(.+)$/) || clean.match(/^([^:]+):\s*(.+)$/);
        if (!match) continue;
        const key = match[1].trim().toLowerCase();
        const val = match[2].trim();

        if (key === 'autor' || key === 'author') author = val;
        else if (key === 'categoria' || key === 'category') category = val;
        else if (key === 'data' || key === 'date') date = val;
        else if (key === 'destaque' || key === 'featured') featured = /^(sim|true|yes|1)$/i.test(val);
        else if (key === 'reflexão' || key === 'reflexao' || key === 'reflection') reflection = val;
      }

      const id = `${index + 1}-${slugify(text)}`;
      return { id, text, author, category, date, featured, reflection };
    })
    .filter(Boolean);
}

function toRfc822(dateStr) {
  const parsed = new Date(`${dateStr}T08:00:00-03:00`);
  if (Number.isNaN(parsed.getTime())) {
    return new Date().toUTCString();
  }
  return parsed.toUTCString();
}

function buildRss(quotes) {
  const sorted = [...quotes].sort((a, b) => b.date.localeCompare(a.date));
  const lastBuildDate = new Date().toUTCString();

  const itemsXml = sorted
    .map((q) => {
      const link = `${SITE_URL}/#explorar?q=${encodeURIComponent(q.id)}`;
      const title = `“${q.text}” — ${q.author}`;
      const descriptionParts = [
        `<p><strong>“${escapeXml(q.text)}”</strong></p>`,
        `<p>— ${escapeXml(q.author)} <em>(${escapeXml(q.category)})</em></p>`,
      ];
      if (q.reflection) {
        descriptionParts.push(`<p><strong>Reflexão do dia:</strong> ${escapeXml(q.reflection)}</p>`);
      }
      descriptionParts.push(
        `<p>Envie sua frase para a curadoria em <a href="mailto:contato@opencaramelo.com">contato@opencaramelo.com</a>.</p>`
      );

      return `    <item>
      <title>${escapeXml(title)}</title>
      <link>${escapeXml(link)}</link>
      <guid isPermaLink="false">dailyspark-${escapeXml(q.id)}</guid>
      <pubDate>${toRfc822(q.date)}</pubDate>
      <category>${escapeXml(q.category)}</category>
      <description><![CDATA[${descriptionParts.join('\n')}]]></description>
    </item>`;
    })
    .join('\n');

  return `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>DailySpark — Frase Motivacional do Dia</title>
    <link>${escapeXml(SITE_URL)}</link>
    <description>Uma dose diária de clareza, disciplina e inspiração. Alimentado manualmente via Markdown e mantido pela OpenCaramelo.</description>
    <language>pt-BR</language>
    <managingEditor>contato@opencaramelo.com (OpenCaramelo)</managingEditor>
    <webMaster>contato@opencaramelo.com (OpenCaramelo)</webMaster>
    <lastBuildDate>${lastBuildDate}</lastBuildDate>
    <atom:link href="${escapeXml(SITE_URL)}/rss.xml" rel="self" type="application/rss+xml" />
${itemsXml}
  </channel>
</rss>
`;
}

if (!fs.existsSync(INPUT_MD)) {
  console.error(`[daily-spark] Arquivo não encontrado: ${INPUT_MD}`);
  process.exit(1);
}

const raw = fs.readFileSync(INPUT_MD, 'utf8');
const quotes = parseMarkdownQuotes(raw);
const xml = buildRss(quotes);

fs.mkdirSync(path.dirname(OUTPUT_XML), { recursive: true });
fs.writeFileSync(OUTPUT_XML, xml, 'utf8');
console.log(`[daily-spark] RSS gerado com sucesso (${quotes.length} frases) -> public/rss.xml`);
