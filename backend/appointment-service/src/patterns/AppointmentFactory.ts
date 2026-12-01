import crypto from 'node:crypto';
import { Appointment } from '../models/Appointment.ts';
import type { AppointmentProps } from '../types/appointment.ts';

export class AppointmentFactory {
  public static createAppointment(data: AppointmentProps): Appointment {
    const id = data.id || crypto.randomUUID().slice(0, 8);
    return new Appointment({ ...data, id });
  }
}
