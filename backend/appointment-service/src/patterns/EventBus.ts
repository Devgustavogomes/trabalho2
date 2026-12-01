import type { AuditLog } from '../types/appointment.ts';

type EventListener = (payload: AuditLog) => void;

export class EventBus {
  private static instance: EventBus | null = null;
  private readonly listeners: Map<string, EventListener[]>;

  private constructor() {
    this.listeners = new Map();
  }

  public static getInstance(): EventBus {
    if (!EventBus.instance) {
      EventBus.instance = new EventBus();
    }
    return EventBus.instance;
  }

  public subscribe(event: string, callback: EventListener): void {
    const list = this.listeners.get(event) ?? [];
    list.push(callback);
    this.listeners.set(event, list);
  }

  public notify(event: string, payload: AuditLog): void {
    const list = this.listeners.get(event) ?? [];
    for (const callback of list) {
      callback(payload);
    }
  }
}
