import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import type { DatabaseSchema } from '../types/appointment.ts';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DEFAULT_DB_PATH = path.resolve(__dirname, '../../data/appointments.json');

export class DatabaseConnection {
  private static instance: DatabaseConnection | null = null;
  private readonly dbPath: string;

  private constructor(dbPath: string = DEFAULT_DB_PATH) {
    this.dbPath = dbPath;
    this.ensureFile();
  }

  public static getInstance(dbPath?: string): DatabaseConnection {
    if (!DatabaseConnection.instance) {
      DatabaseConnection.instance = new DatabaseConnection(dbPath);
    }
    return DatabaseConnection.instance;
  }

  private ensureFile(): void {
    const dir = path.dirname(this.dbPath);
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
    if (!fs.existsSync(this.dbPath)) {
      const initialData: DatabaseSchema = {
        appointments: []
      };
      fs.writeFileSync(this.dbPath, JSON.stringify(initialData, null, 2), 'utf-8');
    }
  }

  public readData(): DatabaseSchema {
    this.ensureFile();
    const content = fs.readFileSync(this.dbPath, 'utf-8');
    return JSON.parse(content) as DatabaseSchema;
  }

  public saveData(data: DatabaseSchema): void {
    this.ensureFile();
    fs.writeFileSync(this.dbPath, JSON.stringify(data, null, 2), 'utf-8');
  }
}
