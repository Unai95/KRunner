import express from 'express';
import cors from 'cors';
import { runKotlin } from './runner.js';
import { validatePayload } from './validation.js';

const app = express();

app.use(cors({
  origin: process.env.NODE_ENV === 'production' ? true : '*',
}));
app.use(express.json({ limit: '512kb' }));

app.post('/run', async (req, res) => {
  const validationError = validatePayload(req.body);
  if (validationError) {
    return res.status(400).json({ error: validationError });
  }

  try {
    const result = await runKotlin(req.body);
    res.json(result);
  } catch (err) {
    const message = err instanceof Error ? err.message : String(err);
    const status = message.startsWith('ENVIRONMENT') ? 503 : 500;
    res.status(status).json({ error: message });
  }
});

app.get('/health', (_req, res) => {
  res.json({ status: 'ok', version: '0.1.0' });
});

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
  console.log(`KRunner server listening on port ${PORT}`);
});
