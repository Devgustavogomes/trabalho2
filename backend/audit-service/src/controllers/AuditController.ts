import type { Request, Response } from 'express';
import { AuditService } from '../services/AuditService.ts';
import type { AuditEntryProps } from '../types/audit.ts';

export class AuditController {
  private readonly service: AuditService;

  constructor() {
    this.service = new AuditService();
  }

  public list = (_req: Request, res: Response): void => {
    const logs = this.service.list();
    res.status(200).json(logs);
  };

  public create = (req: Request, res: Response): void => {
    try {
      const created = this.service.register(req.body as AuditEntryProps);
      res.status(201).json(created);
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Failed to register audit log.';
      res.status(400).json({ error: message });
    }
  };
}
