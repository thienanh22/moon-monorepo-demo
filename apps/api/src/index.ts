import express from 'express';
import type { ButtonProps } from '@moon-demo/ui';

const app = express();
const PORT = process.env.PORT ?? 4000;

app.use(express.json());

app.get('/health', (_req, res) => {
  res.json({ status: 'ok', service: 'api' });
});

app.get('/components', (_req, res) => {
  const components: ButtonProps[] = [
    { label: 'Primary Button', variant: 'primary' },
    { label: 'Secondary Button', variant: 'secondary' },
  ];
  res.json(components);
});

app.listen(PORT, () => {
  console.log(`API server running at http://localhost:${PORT}`);
});
