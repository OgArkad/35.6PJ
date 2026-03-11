import express from 'express';
import cors from 'cors';
import path from 'path';
import dotenv from 'dotenv';

import productsRouter from './routes/products.routes';
import adminApp from '../../Shop.Admin/src/app';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

// ─── Middleware ───────────────────────────────────────────────────────────────
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// ─── API Routes ──────────────────────────────────────────────────────────────
app.use('/api/products', productsRouter);

// ─── Admin App ───────────────────────────────────────────────────────────────
app.use('/admin', adminApp);

// ─── Serve React Client Build ────────────────────────────────────────────────
const clientDistPath = path.join(__dirname, '../../Shop.Client/dist');
app.use(express.static(clientDistPath));

// SPA fallback — serve index.html for all non-API, non-admin routes
app.get('*', (req, res) => {
  res.sendFile(path.join(clientDistPath, 'index.html'));
});

// ─── Start Server ────────────────────────────────────────────────────────────
app.listen(PORT, () => {
  console.log(`✅ Shop.Project server running at http://localhost:${PORT}`);
  console.log(`   API:    http://localhost:${PORT}/api/products`);
  console.log(`   Admin:  http://localhost:${PORT}/admin`);
  console.log(`   Client: http://localhost:${PORT}/`);
});

export default app;
