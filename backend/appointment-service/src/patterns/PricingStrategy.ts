import type { AppointmentType } from '../types/appointment.ts';

interface PricingStrategy {
  calculate(basePrice: number): number;
}

class RoutineStrategy implements PricingStrategy {
  calculate(basePrice: number): number {
    return Number(basePrice);
  }
}

class EmergencyStrategy implements PricingStrategy {
  calculate(basePrice: number): number {
    return Number((basePrice * 1.5).toFixed(2));
  }
}

class VaccinationStrategy implements PricingStrategy {
  calculate(basePrice: number): number {
    return Number((basePrice * 0.8).toFixed(2));
  }
}

class FollowUpStrategy implements PricingStrategy {
  calculate(): number {
    return 0;
  }
}

export class AppointmentPriceCalculator {
  private static readonly strategies: Record<AppointmentType, PricingStrategy> = {
    Routine: new RoutineStrategy(),
    Emergency: new EmergencyStrategy(),
    Vaccination: new VaccinationStrategy(),
    FollowUp: new FollowUpStrategy()
  };

  public static calculate(type: AppointmentType, basePrice: number): number {
    const strategy = this.strategies[type] ?? this.strategies.Routine;
    return strategy.calculate(Number(basePrice) || 0);
  }
}
