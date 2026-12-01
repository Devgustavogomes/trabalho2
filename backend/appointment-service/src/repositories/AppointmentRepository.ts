import { DatabaseConnection } from '../patterns/DatabaseConnection.ts';
import { AppointmentFactory } from '../patterns/AppointmentFactory.ts';
import { Appointment } from '../models/Appointment.ts';

export class AppointmentRepository {
  private readonly db: DatabaseConnection;

  constructor() {
    this.db = DatabaseConnection.getInstance();
  }

  public findAll(): Appointment[] {
    const data = this.db.readData();
    const items = data.appointments ?? [];
    return items.map((item) => AppointmentFactory.createAppointment(item));
  }

  public findById(id: string): Appointment | null {
    const items = this.findAll();
    return items.find((item) => item.id === id) ?? null;
  }

  public save(appointment: Appointment): Appointment {
    const data = this.db.readData();
    if (!data.appointments) {
      data.appointments = [];
    }
    const index = data.appointments.findIndex((item) => item.id === appointment.id);
    const record = appointment.toJSON();

    if (index >= 0) {
      data.appointments[index] = record;
    } else {
      data.appointments.push(record);
    }

    this.db.saveData(data);
    return appointment;
  }

  public delete(id: string): boolean {
    const data = this.db.readData();
    const list = data.appointments ?? [];
    const filtered = list.filter((item) => item.id !== id);

    if (filtered.length === list.length) {
      return false;
    }

    data.appointments = filtered;
    this.db.saveData(data);
    return true;
  }
}
