import 'dotenv/config';
import express from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI } from '@google/genai';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT || 3000);

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '1mb' }));

  app.post('/api/genie/session', async (_req, res) => {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
      res.status(401).json({
        error:
          "GEMINI_API_KEY sozlanmagan. Interaktiv Genie 4 dunyosini ishga tushirish uchun AI Studio Secrets bo'limida to'lov yoqilgan (paid) API kalitini kiriting.",
      });
      return;
    }

    try {
      const serverAi = new GoogleGenAI({
        apiKey,
        apiVersion: 'v1beta',
        httpOptions: {
          headers: { 'User-Agent': 'aistudio-build' },
        },
      });

      const interaction = await serverAi.interactions.create({
        model: 'models/genie-4',
        api_version: 'v1beta',
      });

      const tokenResp = await serverAi.interactions.authTokens.create(
        interaction.id,
        { api_version: 'v1beta' },
      );

      res.json({
        interactionId: interaction.id,
        authToken: tokenResp.auth_token,
      });
    } catch (err: unknown) {
      const message =
        err instanceof Error
          ? err.message
          : 'Genie 4 sessiyasini yaratishda xatolik yuz berdi.';
      const statusCode =
        typeof (err as { status?: number })?.status === 'number'
          ? (err as { status: number }).status
          : 500;
      res.status(statusCode >= 400 && statusCode < 600 ? statusCode : 500).json({
        error: message,
      });
    }
  });

  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      const indexHtml = path.join(distDir, 'index.html');
      if (fs.existsSync(indexHtml)) {
        res.sendFile(indexHtml);
      } else {
        res.status(404).send('Build output not found.');
      }
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Portfolio server running at http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
