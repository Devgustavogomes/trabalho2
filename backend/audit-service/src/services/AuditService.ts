import { AuditEntry } from '../models/AuditEntry.ts';
import { AuditRepository } from '../repositories/AuditRepository.ts';
import type { AuditEntryProps } from '../types/audit.ts';

export class AuditService {
  private readonly repository: AuditRepository;

  constructor() {
    this.repository = new AuditRepository();
  }

  public list(): AuditEntry[] {
    return this.repository.findAll();
  }

  public register(data: AuditEntryProps): AuditEntry {
    const entry = new AuditEntry(data);
    const errors = entry.validate();
    if (errors.length > 0) {
      throw new Error(errors.join(' '));
    }
    return this.repository.save(entry);
  }
}
