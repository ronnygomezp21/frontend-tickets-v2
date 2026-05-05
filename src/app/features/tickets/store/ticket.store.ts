import { Injectable, inject, signal, computed } from '@angular/core';
import { Ticket, User, CreateTicketDto, TicketStatus } from '../../../shared/models';
import { TicketService } from '../services/ticket.service';

@Injectable({ providedIn: 'root' })
export class TicketStore {
  private readonly ticketService = inject(TicketService);

  // ── State signals ─────────────────────────────
  private readonly _tickets = signal<Ticket[]>([]);
  private readonly _users = signal<User[]>([]);
  private readonly _loading = signal(false);
  private readonly _error = signal<string | null>(null);

  // ── Public readonly ───────────────────────────
  readonly tickets = this._tickets.asReadonly();
  readonly users = this._users.asReadonly();
  readonly loading = this._loading.asReadonly();
  readonly error = this._error.asReadonly();
  readonly totalCount = computed(() => this._tickets().length);

  // ── Actions ───────────────────────────────────
  async loadTickets(): Promise<void> {
    this._loading.set(true);
    this._error.set(null);
    try {
      const res = await this.ticketService.getAll();
      this._tickets.set(res.data ?? []);
    } catch {
      this._error.set('Error al cargar los tickets.');
    } finally {
      this._loading.set(false);
    }
  }

  async updateTicketStatus(id: string, status: string): Promise<void> {
    this._loading.set(true);
    try {
      await this.ticketService.updateStatus(id, { status: status as TicketStatus });
      await this.loadTickets(); // Refrescamos
    } catch {
      this._error.set('Error al actualizar el estado.');
    } finally {
      this._loading.set(false);
    }
  }

  async removeTicket(id: string): Promise<void> {
    this._loading.set(true);
    try {
      // Nota: El interceptor mock actualmente no tiene DELETE /tickets, 
      // pero el store debe estar preparado.
      this._tickets.update((current) => current.filter((t) => t.id !== id));
    } catch {
      this._error.set('Error al eliminar el ticket.');
    } finally {
      this._loading.set(false);
    }
  }

  async createTicket(data: CreateTicketDto): Promise<void> {
    this._loading.set(true);
    this._error.set(null);
    try {
      const res = await this.ticketService.create(data);
      this._tickets.update((current) => [...current, res.data!]);
      this.loadTickets();
    } catch {
      this._error.set('Error al crear el ticket.');
    } finally {
      this._loading.set(false);
    }
  }
}
