import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import { execFileSync } from 'node:child_process';
import path from 'node:path';

function rssGeneratorPlugin(): Plugin {
  const scriptPath = path.resolve(process.cwd(), 'scripts/generate-rss.mjs');
  const quotesPath = path.resolve(process.cwd(), 'content/frases.md');

  const regenerate = () => {
    try {
      execFileSync(process.execPath, [scriptPath], { stdio: 'inherit' });
    } catch (err) {
      console.error('[daily-spark] Falha ao gerar rss.xml:', err);
    }
  };

  return {
    name: 'dailyspark-rss-generator',
    configureServer(server) {
      regenerate();
      server.watcher.add(quotesPath);
      server.watcher.on('change', (file) => {
        if (path.resolve(file) === quotesPath) {
          regenerate();
          server.ws.send({ type: 'full-reload' });
        }
      });
    },
  };
}

export default defineConfig({
  plugins: [react(), rssGeneratorPlugin()],
  server: {
    port: 5173,
  },
  preview: {
    port: 4173,
  },
});
