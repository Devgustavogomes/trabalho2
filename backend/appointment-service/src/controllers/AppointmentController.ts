import type { Request, Response } from 'express';
import { AppointmentService } from '../services/AppointmentService.ts';
import type { AppointmentProps } from '../types/appointment.ts';

export class AppointmentController {
  private readonly service: AppointmentService;

  constructor() {
    this.service = new AppointmentService();
  }

  public list = (req: Request, res: Response): void => {
    const filter = typeof req.query.q === 'string' ? req.query.q : '';
    const items = this.service.list(filter);
    res.status(200).json(items);
  };

  public getById = (req: Request, res: Response): void => {
    const id = String(req.params.id);
    const item = this.service.getById(id);
    if (!item) {
      res.status(404).json({ error: 'Appointment not found.' });
      return;
    }
    res.status(200).json(item);
  };

  public create = (req: Request, res: Response): void => {
    try {
      const created = this.service.create(req.body as AppointmentProps);
      res.status(201).json(created);
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Failed to create appointment.';
      res.status(400).json({ error: message });
    }
  };

  public update = (req: Request, res: Response): void => {
    try {
      const id = String(req.params.id);
      const updated = this.service.update(id, req.body as Partial<AppointmentProps>);
      res.status(200).json(updated);
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Failed to update appointment.';
      const status = message.includes('not found') ? 404 : 400;
      res.status(status).json({ error: message });
    }
  };

  public remove = (req: Request, res: Response): void => {
    try {
      const id = String(req.params.id);
      this.service.delete(id);
      res.status(200).json({ message: 'Appointment deleted successfully.' });
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Failed to delete appointment.';
      const status = message.includes('not found') ? 404 : 400;
      res.status(status).json({ error: message });
    }
  };
}
