import express from 'express';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';
import { createServer as createViteServer } from 'vite';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const PORT = 3000;

  // Health endpoint first
  app.get('/api/health', (req, res) => {
    res.json({ status: 'ok', live_time: new Date().toISOString() });
  });

  if (process.env.NODE_ENV !== 'production') {
    // In development mode, Vite handles assets and we run custom HTML transformer routes
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'custom',
    });

    // Use Vite middleware
    app.use(vite.middlewares);

    // Route controllers for each page of the B1+ lesson plan
    app.get('/', async (req, res, next) => {
      try {
        const url = req.originalUrl;
        let template = fs.readFileSync(path.resolve(__dirname, 'index.html'), 'utf-8');
        template = await vite.transformIndexHtml(url, template);
        res.status(200).set({ 'Content-Type': 'text/html' }).end(template);
      } catch (e) {
        next(e);
      }
    });

    app.get('/listening-1', async (req, res, next) => {
      try {
        const url = req.originalUrl;
        let template = fs.readFileSync(path.resolve(__dirname, 'listening-1.html'), 'utf-8');
        template = await vite.transformIndexHtml(url, template);
        res.status(200).set({ 'Content-Type': 'text/html' }).end(template);
      } catch (e) {
        next(e);
      }
    });

    app.get('/vocabulary', async (req, res, next) => {
      try {
        const url = req.originalUrl;
        let template = fs.readFileSync(path.resolve(__dirname, 'vocabulary.html'), 'utf-8');
        template = await vite.transformIndexHtml(url, template);
        res.status(200).set({ 'Content-Type': 'text/html' }).end(template);
      } catch (e) {
        next(e);
      }
    });

    app.get('/listening-2', async (req, res, next) => {
      try {
        const url = req.originalUrl;
        let template = fs.readFileSync(path.resolve(__dirname, 'listening-2.html'), 'utf-8');
        template = await vite.transformIndexHtml(url, template);
        res.status(200).set({ 'Content-Type': 'text/html' }).end(template);
      } catch (e) {
        next(e);
      }
    });

    app.get('/welcome-plan', async (req, res, next) => {
      try {
        const url = req.originalUrl;
        let template = fs.readFileSync(path.resolve(__dirname, 'welcome-plan.html'), 'utf-8');
        template = await vite.transformIndexHtml(url, template);
        res.status(200).set({ 'Content-Type': 'text/html' }).end(template);
      } catch (e) {
        next(e);
      }
    });

    app.get('/reflection', async (req, res, next) => {
      try {
        const url = req.originalUrl;
        let template = fs.readFileSync(path.resolve(__dirname, 'reflection.html'), 'utf-8');
        template = await vite.transformIndexHtml(url, template);
        res.status(200).set({ 'Content-Type': 'text/html' }).end(template);
      } catch (e) {
        next(e);
      }
    });

  } else {
    // In production, we serve pre-built HTML files inside deep dist folder
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));

    app.get('/', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });

    app.get('/listening-1', (req, res) => {
      res.sendFile(path.join(distPath, 'listening-1.html'));
    });

    app.get('/vocabulary', (req, res) => {
      res.sendFile(path.join(distPath, 'vocabulary.html'));
    });

    app.get('/listening-2', (req, res) => {
      res.sendFile(path.join(distPath, 'listening-2.html'));
    });

    app.get('/welcome-plan', (req, res) => {
      res.sendFile(path.join(distPath, 'welcome-plan.html'));
    });

    app.get('/reflection', (req, res) => {
      res.sendFile(path.join(distPath, 'reflection.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`B1+ Courseware server running in ${process.env.NODE_ENV || 'development'} mode on http://0.0.0.0:${PORT}`);
  });
}

startServer();
