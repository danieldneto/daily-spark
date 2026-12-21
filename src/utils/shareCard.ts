import type { Quote } from '../types/quote';
import { getCategoryAccent } from '../data/quotes';

function wrapLines(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number
): string[] {
  const words = text.split(' ');
  const lines: string[] = [];
  let current = '';

  for (const word of words) {
    const test = current ? `${current} ${word}` : word;
    if (ctx.measureText(test).width > maxWidth && current) {
      lines.push(current);
      current = word;
    } else {
      current = test;
    }
  }
  if (current) lines.push(current);
  return lines;
}

export function downloadQuoteCard(quote: Quote): void {
  const size = 1080;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const accent = getCategoryAccent(quote.category);

  // Dark editorial gradient background
  const bg = ctx.createLinearGradient(0, 0, size, size);
  bg.addColorStop(0, '#0b0d14');
  bg.addColorStop(0.55, '#131726');
  bg.addColorStop(1, '#090b10');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, size, size);

  // Ambient glow orb 1
  const orb1 = ctx.createRadialGradient(220, 180, 10, 220, 180, 420);
  orb1.addColorStop(0, `${accent}36`);
  orb1.addColorStop(1, 'transparent');
  ctx.fillStyle = orb1;
  ctx.fillRect(0, 0, size, size);

  // Ambient glow orb 2
  const orb2 = ctx.createRadialGradient(880, 880, 10, 880, 880, 460);
  orb2.addColorStop(0, 'rgba(236, 72, 153, 0.16)');
  orb2.addColorStop(1, 'transparent');
  ctx.fillStyle = orb2;
  ctx.fillRect(0, 0, size, size);

  // Outer frame
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.12)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.roundRect(56, 56, size - 112, size - 112, 36);
  ctx.stroke();

  // Category pill
  ctx.font = '600 24px "Plus Jakarta Sans", system-ui, sans-serif';
  const catText = quote.category.toUpperCase();
  const catWidth = ctx.measureText(catText).width + 52;
  const catX = (size - catWidth) / 2;
  ctx.fillStyle = `${accent}24`;
  ctx.beginPath();
  ctx.roundRect(catX, 148, catWidth, 50, 999);
  ctx.fill();
  ctx.strokeStyle = `${accent}66`;
  ctx.lineWidth = 1.5;
  ctx.stroke();
  ctx.fillStyle = accent;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(catText, size / 2, 174);

  // Opening quotation mark
  ctx.font = 'italic 600 130px "Fraunces", Georgia, serif';
  ctx.fillStyle = `${accent}38`;
  ctx.fillText('“', size / 2, 305);

  // Quote text
  ctx.font = '600 54px "Fraunces", Georgia, serif';
  ctx.fillStyle = '#f8fafc';
  const lines = wrapLines(ctx, quote.text, size - 240);
  const lineHeight = 76;
  const startY = size / 2 - ((lines.length - 1) * lineHeight) / 2 + 12;

  lines.forEach((line, i) => {
    ctx.fillText(line, size / 2, startY + i * lineHeight);
  });

  // Author
  const authorY = startY + lines.length * lineHeight + 48;
  ctx.font = '500 30px "Plus Jakarta Sans", system-ui, sans-serif';
  ctx.fillStyle = '#cbd5e1';
  ctx.fillText(`— ${quote.author}`, size / 2, authorY);

  // Footer branding
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.1)';
  ctx.beginPath();
  ctx.moveTo(220, size - 150);
  ctx.lineTo(size - 220, size - 150);
  ctx.stroke();

  ctx.font = '700 24px "Plus Jakarta Sans", system-ui, sans-serif';
  ctx.fillStyle = '#fde68a';
  ctx.fillText('✦ DAILYSPARK', size / 2, size - 104);

  const link = document.createElement('a');
  link.download = `dailyspark-${quote.id}.png`;
  link.href = canvas.toDataURL('image/png');
  link.click();
}
