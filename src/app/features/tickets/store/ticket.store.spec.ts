import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { TicketStore } from './ticket.store';
import { TicketService } from '../services/ticket.service';
import { Ticket, CreateTicketDto, TicketStatus } from '../../../shared/models';

describe('TicketStore', () => {
  let store: TicketStore;
  let ticketService: TicketService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [TicketStore, TicketService]
    });
    store = TestBed.inject(TicketStore);
    ticketService = TestBed.inject(TicketService);
  });

  it('debe inicializarse con el estado por defecto', () => {
    expect(store.tickets()).toEqual([]);
    expect(store.loading()).toBeFalse();
    expect(store.error()).toBeNull();
    expect(store.totalCount()).toBe(0);
  });

  describe('loadTickets', () => {
    it('debe cargar los tickets correctamente (Éxito)', async () => {
      const mockTickets: Ticket[] = [
        { id: '1', title: 'Ticket 1', description: 'Desc 1', status: 'OPEN', priority: 'LOW', user: { name: 'User' }, assignee: { name: 'User' } }
      ];
      
      spyOn(ticketService, 'getAll').and.resolveTo({ 
        statusCode: 200, 
        message: 'Success', 
        data: mockTickets 
      });

      await store.loadTickets();

      expect(store.tickets().length).toBe(1);
      expect(store.loading()).toBeFalse();
      expect(store.error()).toBeNull();
    });

    it('debe manejar error al cargar tickets (Error)', async () => {
      spyOn(ticketService, 'getAll').and.rejectWith(new Error('API Error'));

      await store.loadTickets();

      expect(store.error()).toBe('Error al cargar los tickets.');
      expect(store.loading()).toBeFalse();
    });
  });

  describe('createTicket', () => {
    it('debe añadir un ticket correctamente (Éxito)', async () => {
      const dto: CreateTicketDto = { title: 'New', description: 'Desc', priority: 'HIGH', user_id: '1' };
      const createdTicket: Ticket = { id: '2', ...dto, status: 'OPEN', user: { name: 'Me' } } as any;
      
      spyOn(ticketService, 'create').and.resolveTo({ statusCode: 201, message: 'Created', data: createdTicket });
      spyOn(store, 'loadTickets').and.resolveTo();

      await store.createTicket(dto);

      expect(store.tickets()).toContain(jasmine.objectContaining({ title: 'New' }));
      expect(store.loading()).toBeFalse();
    });

    it('debe manejar error al crear ticket (Error)', async () => {
      spyOn(ticketService, 'create').and.rejectWith(new Error('Create Error'));

      await store.createTicket({ title: 'Fail', description: '', priority: 'LOW', user_id: '1' });

      expect(store.error()).toBe('Error al crear el ticket.');
      expect(store.loading()).toBeFalse();
    });
  });

  describe('updateTicketStatus', () => {
    it('debe actualizar el estado del ticket (Éxito)', async () => {
      const ticketId = '1';
      const newStatus: TicketStatus = 'RESOLVED';
      
      spyOn(ticketService, 'updateStatus').and.resolveTo({ statusCode: 200, message: 'Updated', data: { id: ticketId, status: newStatus } as any });
      spyOn(store, 'loadTickets').and.resolveTo();

      await store.updateTicketStatus(ticketId, newStatus);

      expect(ticketService.updateStatus).toHaveBeenCalledWith(ticketId, { status: newStatus });
      expect(store.loadTickets).toHaveBeenCalled();
      expect(store.loading()).toBeFalse();
    });

    it('debe manejar error al actualizar el estado (Error)', async () => {
      spyOn(ticketService, 'updateStatus').and.rejectWith(new Error('Update Error'));

      await store.updateTicketStatus('1', 'CLOSED');

      expect(store.error()).toBe('Error al actualizar el estado.');
      expect(store.loading()).toBeFalse();
    });
  });

  describe('removeTicket', () => {
    it('debe eliminar un ticket localmente', async () => {
      const ticketId = '1';
      (store as any)._tickets.set([{ id: ticketId, title: 'Test' } as any]);

      await store.removeTicket(ticketId);

      expect(store.tickets().length).toBe(0);
      expect(store.loading()).toBeFalse();
    });
  });
});
