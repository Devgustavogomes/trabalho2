import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { AuditEntry } from '../models/AuditEntry.ts';
import type { AuditDatabaseSchema } from '../types/audit.ts';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DB_PATH = path.resolve(__dirname, '../../data/logs.json');

export class AuditRepository {
  private ensureFile(): void {
    const dir = path.dirname(DB_PATH);
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
    if (!fs.existsSync(DB_PATH)) {
      const initial: AuditDatabaseSchema = { logs: [] };
      fs.writeFileSync(DB_PATH, JSON.stringify(initial, null, 2), 'utf-8');
    }
  }

  private readData(): AuditDatabaseSchema {
    this.ensureFile();
    return JSON.parse(fs.readFileSync(DB_PATH, 'utf-8')) as AuditDatabaseSchema;
  }

  private saveData(data: AuditDatabaseSchema): void {
    this.ensureFile();
    fs.writeFileSync(DB_PATH, JSON.stringify(data, null, 2), 'utf-8');
  }

  public findAll(): AuditEntry[] {
    const data = this.readData();
    return (data.logs ?? []).map((item) => new AuditEntry(item));
  }

  public save(entry: AuditEntry): AuditEntry {
    const data = this.readData();
    const logs = data.logs ?? [];
    logs.unshift(entry.toJSON());
    data.logs = logs.slice(0, 50);
    this.saveData(data);
    return entry;
  }
}
