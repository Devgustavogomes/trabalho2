export type AppointmentType = 'Routine' | 'Emergency' | 'Vaccination' | 'FollowUp';
export type AppointmentStatus = 'Scheduled' | 'InProgress' | 'Completed' | 'Cancelled';

export interface AppointmentProps {
  id?: string;
  petName: string;
  ownerName: string;
  veterinarian: string;
  dateTime: string;
  type?: AppointmentType;
  status?: AppointmentStatus;
  basePrice: number;
  finalPrice?: number;
  notes?: string;
  createdAt?: string;
}

export interface AppointmentRecord extends Required<AppointmentProps> {}

export interface AuditLog {
  entity: string;
  action: string;
  description: string;
  timestamp?: string;
}

export interface DatabaseSchema {
  appointments: AppointmentRecord[];
}
