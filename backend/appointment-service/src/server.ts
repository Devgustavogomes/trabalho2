import express from 'express';
import type { NextFunction, Request, Response } from 'express';
import appointmentRoutes from './routes/appointmentRoutes.ts';
import { EventBus } from './patterns/EventBus.ts';
import type { AuditLog } from './types/appointment.ts';

const PORT = Number(process.env.APPOINTMENT_PORT || process.env.PORT) || 3001;
const AUDIT_SERVICE_URL = process.env.AUDIT_SERVICE_URL || 'http://localhost:3002';

const eventBus = EventBus.getInstance();

eventBus.subscribe('record:changed', async (event: AuditLog) => {
  try {
    await fetch(`${AUDIT_SERVICE_URL}/api/logs`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(event)
    });
  } catch {
  }
});

const app = express();

app.use((req: Request, res: Response, next: NextFunction) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, PATCH, DELETE, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  if (req.method === 'OPTIONS') {
    res.sendStatus(204);
    return;
  }
  next();
});

app.use(express.json());
app.use('/api/appointments', appointmentRoutes);

app.listen(PORT, () => {
  console.log(`Appointment microservice running at http://localhost:${PORT}`);
});
