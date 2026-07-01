/**
 * This is not a production server yet!
 * This is only a minimal backend to get started.
 */

import express from 'express';
import cors from 'cors';
import { connectDB } from './config/database';
import { AuthRoutes } from './api/auth.routes';
import { ContentRoutes } from './api/content.routes';
import { MediaRoutes } from './api/media.routes';
import { FormRoutes } from './api/form.routes';
import { PageRoutes } from './api/page.routes';
import { TemplateRoutes } from './api/template.routes';
import { RenderRoutes } from './api/render.routes';

const host = process.env.HOST ?? 'localhost';
const port = process.env.PORT ? Number(process.env.PORT) : 3000;

const app = express();

app.use(cors());
app.use(express.json({ limit: '10mb' })); 

import path from 'path';

// Initialize DB Connection
connectDB();

// Serve extracted static themes
app.use('/public', express.static(path.join(__dirname, '..', '..', 'public')));

app.get('/api/health', (req, res) => {
  res.send({ message: 'Welcome to backend!' });
});

app.use('/api/v1/auth', AuthRoutes);
app.use('/api/v1/content', ContentRoutes);
app.use('/api/v1/media', MediaRoutes);
app.use('/api/v1/forms', FormRoutes);
app.use('/api/v1/pages', PageRoutes);
app.use('/api/v1/templates', TemplateRoutes);

// Catch all other requests and run them through the public Template Engine
app.use('/', RenderRoutes);

app.listen(port, host, () => {
  console.log(`[ ready ] http://${host}:${port}`);
});
