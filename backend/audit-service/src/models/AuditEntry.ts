import crypto from 'node:crypto';
import type { AuditEntryProps, AuditEntryRecord } from '../types/audit.ts';

export class AuditEntry {
  public readonly id: string;
  public readonly entity: string;
  public readonly action: string;
  public readonly description: string;
  public readonly timestamp: string;

  constructor(props: AuditEntryProps) {
    this.id = props.id || crypto.randomUUID().slice(0, 8);
    this.entity = (props.entity || '').trim();
    this.action = (props.action || '').trim();
    this.description = (props.description || '').trim();
    this.timestamp = props.timestamp || new Date().toISOString();
  }

  public validate(): string[] {
    const errors: string[] = [];
    if (!this.entity) errors.push('Entity is required.');
    if (!this.action) errors.push('Action is required.');
    if (!this.description) errors.push('Description is required.');
    return errors;
  }

  public toJSON(): AuditEntryRecord {
    return {
      id: this.id,
      entity: this.entity,
      action: this.action,
      description: this.description,
      timestamp: this.timestamp
    };
  }
}
