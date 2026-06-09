const express = require('express');
const cors = require('cors');

const { assistantRouter } = require('./routes/assistant.routes');

const app = express();

const parseCorsOrigins = () => {
  const raw = process.env.CORS_ORIGIN || '*';

  if (raw === '*') {
    return '*';
  }

  return raw
    .split(',')
    .map((origin) => origin.trim())
    .filter(Boolean);
};

const corsOrigins = parseCorsOrigins();

app.use(
  cors({
    origin: corsOrigins === '*' ? true : corsOrigins,
    methods: ['GET', 'POST', 'OPTIONS'],
  }),
);
app.use(express.json({ limit: '16kb' }));

app.get('/health', (_req, res) => {
  res.status(200).json({ ok: true, service: 'portafolio-assistant-api' });
});

app.use('/api/assistant', assistantRouter);

app.use((_req, res) => {
  res.status(404).json({ message: 'Ruta no encontrada.' });
});

module.exports = { app };
