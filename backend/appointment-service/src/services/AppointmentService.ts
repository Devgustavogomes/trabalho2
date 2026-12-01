import { AppointmentRepository } from '../repositories/AppointmentRepository.ts';
import { AppointmentFactory } from '../patterns/AppointmentFactory.ts';
import { EventBus } from '../patterns/EventBus.ts';
import { Appointment } from '../models/Appointment.ts';
import type { AppointmentProps } from '../types/appointment.ts';

export class AppointmentService {
  private readonly repository: AppointmentRepository;
  private readonly eventBus: EventBus;

  constructor() {
    this.repository = new AppointmentRepository();
    this.eventBus = EventBus.getInstance();
  }

  public list(filter: string = ''): Appointment[] {
    const appointments = this.repository.findAll();
    if (!filter) {
      return appointments;
    }

    const term = filter.toLowerCase();
    return appointments.filter(
      (item) =>
        item.petName.toLowerCase().includes(term) ||
        item.ownerName.toLowerCase().includes(term) ||
        item.veterinarian.toLowerCase().includes(term) ||
        item.type.toLowerCase().includes(term) ||
        item.status.toLowerCase().includes(term)
    );
  }

  public getById(id: string): Appointment | null {
    return this.repository.findById(id);
  }

  public create(data: AppointmentProps): Appointment {
    const { finalPrice: _, ...cleanData } = data;
    const appointment = AppointmentFactory.createAppointment(cleanData);
    appointment.recalculatePrice();

    const errors = appointment.validate();
    if (errors.length > 0) {
      throw new Error(errors.join(' '));
    }

    this.repository.save(appointment);
    this.eventBus.notify('record:changed', {
      entity: 'Appointment',
      action: 'created',
      description: `Appointment (${appointment.type}) for ${appointment.petName} with ${appointment.veterinarian}`
    });
    return appointment;
  }

  public update(id: string, data: Partial<AppointmentProps>): Appointment {
    const existing = this.repository.findById(id);
    if (!existing) {
      throw new Error('Appointment not found.');
    }

    const { finalPrice: _, ...cleanData } = data;
    const updated = AppointmentFactory.createAppointment({
      ...existing.toJSON(),
      ...cleanData,
      id: existing.id,
      createdAt: existing.createdAt
    });
    updated.recalculatePrice();

    const errors = updated.validate();
    if (errors.length > 0) {
      throw new Error(errors.join(' '));
    }

    this.repository.save(updated);
    this.eventBus.notify('record:changed', {
      entity: 'Appointment',
      action: 'updated',
      description: `Appointment for ${updated.petName} updated to ${updated.status}`
    });
    return updated;
  }

  public delete(id: string): boolean {
    const existing = this.repository.findById(id);
    if (!existing) {
      throw new Error('Appointment not found.');
    }

    this.repository.delete(id);
    this.eventBus.notify('record:changed', {
      entity: 'Appointment',
      action: 'deleted',
      description: `Appointment for ${existing.petName} removed`
    });
    return true;
  }
}
