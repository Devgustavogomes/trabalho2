export interface AuditEntryProps {
  id?: string;
  entity: string;
  action: string;
  description: string;
  timestamp?: string;
}

export interface AuditEntryRecord extends Required<AuditEntryProps> {}

export interface AuditDatabaseSchema {
  logs: AuditEntryRecord[];
}
