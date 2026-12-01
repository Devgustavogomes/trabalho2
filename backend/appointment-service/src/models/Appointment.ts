import { AppointmentPriceCalculator } from '../patterns/PricingStrategy.ts';
import type {
  AppointmentProps,
  AppointmentRecord,
  AppointmentStatus,
  AppointmentType
} from '../types/appointment.ts';

export class Appointment {
  public readonly id: string;
  public petName: string;
  public ownerName: string;
  public veterinarian: string;
  public dateTime: string;
  public type: AppointmentType;
  public status: AppointmentStatus;
  public basePrice: number;
  public finalPrice: number;
  public notes: string;
  public readonly createdAt: string;

  constructor(props: AppointmentProps & { id: string }) {
    this.id = props.id;
    this.petName = (props.petName || '').trim();
    this.ownerName = (props.ownerName || '').trim();
    this.veterinarian = (props.veterinarian || '').trim();
    this.dateTime = props.dateTime || '';
    this.type = props.type || 'Routine';
    this.status = props.status || 'Scheduled';
    this.basePrice = Number(props.basePrice) || 0;
    this.finalPrice =
      props.finalPrice !== undefined
        ? Number(props.finalPrice)
        : AppointmentPriceCalculator.calculate(this.type, this.basePrice);
    this.notes = (props.notes || '').trim();
    this.createdAt = props.createdAt || new Date().toISOString();
  }

  public recalculatePrice(): number {
    this.finalPrice = AppointmentPriceCalculator.calculate(this.type, this.basePrice);
    return this.finalPrice;
  }

  public validate(): string[] {
    const errors: string[] = [];
    if (!this.petName) errors.push('Pet name is required.');
    if (!this.ownerName) errors.push('Owner name is required.');
    if (!this.veterinarian) errors.push('Veterinarian name is required.');
    if (!this.dateTime) errors.push('Date and time are required.');
    if (this.basePrice < 0) errors.push('Base price cannot be negative.');
    return errors;
  }

  public toJSON(): AppointmentRecord {
    return {
      id: this.id,
      petName: this.petName,
      ownerName: this.ownerName,
      veterinarian: this.veterinarian,
      dateTime: this.dateTime,
      type: this.type,
      status: this.status,
      basePrice: this.basePrice,
      finalPrice: this.finalPrice,
      notes: this.notes,
      createdAt: this.createdAt
    };
  }
}
