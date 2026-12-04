import express from 'express';
import { projectRoutes } from './routes/projectRoutes.js';
import { notFound } from './middleware/notFound.js';
import { errorHandler } from './middleware/errorHandler.js';

export const app = express();

app.use(express.json());

app.get('/health', (req, res) => {
  res.json({ status: 'ok' });
});

app.use('/api/v1/projects', projectRoutes); // every project route starts with this prefix

app.use(notFound);
app.use(errorHandler);