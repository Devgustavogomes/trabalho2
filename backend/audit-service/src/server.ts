import express from 'express';
import type { NextFunction, Request, Response } from 'express';
import auditRoutes from './routes/auditRoutes.ts';

const PORT = Number(process.env.AUDIT_PORT || process.env.PORT) || 3002;
const app = express();

app.use((req: Request, res: Response, next: NextFunction) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  if (req.method === 'OPTIONS') {
    res.sendStatus(204);
    return;
  }
  next();
});

app.use(express.json());
app.use('/api/logs', auditRoutes);

app.listen(PORT, () => {
  console.log(`Audit microservice running at http://localhost:${PORT}`);
});
