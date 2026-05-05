import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TicketList } from './ticket-list';
import { ReactiveFormsModule } from '@angular/forms';
import { TicketStore } from '../store/ticket.store';
import { AuthService } from '../../../core/services/auth.service';
import { CommentService } from '../services/comment.service';
import { signal } from '@angular/core';
import { By } from '@angular/platform-browser';

describe('TicketList Component', () => {
  let component: TicketList;
  let fixture: ComponentFixture<TicketList>;
  let storeSpy: any;
  let authServiceSpy: any;

  beforeEach(async () => {
    storeSpy = jasmine.createSpyObj('TicketStore', ['loadTickets', 'createTicket', 'updateTicketStatus'], {
      tickets: signal([]),
      loading: signal(false),
      error: signal(null),
      totalCount: signal(0)
    });

    authServiceSpy = jasmine.createSpyObj('AuthService', [], {
      currentUser: signal({ id: '1', name: 'Test' }),
      userRole: signal('ADMIN')
    });

    const commentServiceSpy = jasmine.createSpyObj('CommentService', ['getByTicketId']);

    await TestBed.configureTestingModule({
      imports: [TicketList, ReactiveFormsModule],
      providers: [
        { provide: TicketStore, useValue: storeSpy },
        { provide: AuthService, useValue: authServiceSpy },
        { provide: CommentService, useValue: commentServiceSpy }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(TicketList);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('1) Renderizado inicial: debe cargar los tickets al iniciar', () => {
    expect(component).toBeTruthy();
    expect(storeSpy.loadTickets).toHaveBeenCalled();
  });

  it('2) onSubmit Éxito: debe llamar al store y cerrar el modal', async () => {
    component.openCreateModal();
    component.ticketForm.patchValue({
      title: 'Nuevo Ticket',
      description: 'Descripción del ticket',
      priority: 'HIGH'
    });

    storeSpy.createTicket.and.resolveTo();
    
    await component.onSubmit();

    expect(storeSpy.createTicket).toHaveBeenCalled();
    expect(component.showModal()).toBeFalse();
  });

  it('3) onSubmit Error: debe capturar el error y mostrarlo en el HTML', async () => {
    component.openCreateModal();
    component.ticketForm.patchValue({
      title: 'Ticket Fallido',
      description: 'Desc',
      priority: 'LOW'
    });

    // Simulamos un error en el store
    storeSpy.createTicket.and.callFake(() => { throw new Error('Error de servidor'); });
    
    await component.onSubmit();
    fixture.detectChanges();

    const errorMessage = fixture.debugElement.query(By.css('[id="modal-error"]'));
    expect(errorMessage).toBeTruthy();
    expect(errorMessage.nativeElement.textContent).toContain('Error');
  });

  describe('UI Helpers (Branches Coverage)', () => {
    it('debe retornar las clases correctas para cada estado', () => {
      expect(component.getStatusClass('OPEN')).toContain('emerald');
      expect(component.getStatusClass('IN_PROGRESS')).toContain('amber');
      expect(component.getStatusClass('RESOLVED')).toContain('blue');
      expect(component.getStatusClass('CLOSED')).toContain('red');
      expect(component.getStatusClass('REJECTED')).toContain('slate');
      expect(component.getStatusClass('UNKNOWN')).toContain('slate-50');
    });

    it('debe retornar las clases correctas para cada prioridad', () => {
      expect(component.getPriorityClass('LOW')).toContain('emerald');
      expect(component.getPriorityClass('MEDIUM')).toContain('amber');
      expect(component.getPriorityClass('HIGH')).toContain('red');
      expect(component.getPriorityClass('OTHER')).toContain('slate');
    });
  });

  describe('Branch Coverage (Modals & Roles)', () => {
    it('debe abrir el modal de comentarios y cargar comentarios', () => {
      const mockTicket = { id: '1', title: 'Test' } as any;
      component.openCommentsModal(mockTicket);
      expect(component.modalType()).toBe('COMMENTS');
      expect(component.showModal()).toBeTrue();
    });

    it('debe abrir el modal de edición y cargar el estado actual', () => {
      const mockTicket = { id: '1', status: 'OPEN' } as any;
      component.openEditModal(mockTicket);
      expect(component.modalType()).toBe('EDIT');
      expect(component.ticketForm.value.status).toBe('OPEN');
    });

    it('debe cerrar el modal y limpiar el estado', () => {
      component.openCreateModal();
      component.closeModal();
      expect(component.showModal()).toBeFalse();
      expect(component.modalType()).toBeNull();
    });

    it('debe permitir añadir comentarios a cualquier usuario autenticado', () => {
      // Caso ADMIN
      authServiceSpy.userRole.set('ADMIN');
      expect(component.canAddComment()).toBeTrue();

      // Caso CLIENTE
      authServiceSpy.userRole.set('CLIENTE');
      expect(component.canAddComment()).toBeTrue();

      // Caso SOPORTE
      authServiceSpy.userRole.set('SOPORTE');
      expect(component.canAddComment()).toBeTrue();
    });

    it('debe manejar onSubmit en modo EDIT', async () => {
      const mockTicket = { id: '1', status: 'OPEN' } as any;
      component.openEditModal(mockTicket);
      component.ticketForm.patchValue({ status: 'RESOLVED' });
      storeSpy.updateTicketStatus.and.resolveTo();

      await component.onSubmit();

      expect(storeSpy.updateTicketStatus).toHaveBeenCalledWith('1', 'RESOLVED');
    });
  });

  describe('UI State Branches', () => {
    it('debe mostrar el spinner de carga inicial', () => {
      storeSpy.loading.set(true);
      fixture.detectChanges();
      const loader = fixture.debugElement.query(By.css('.animate-spin'));
      expect(loader).toBeTruthy();
    });

    it('debe mostrar el error global del store', () => {
      storeSpy.error.set('Error Global');
      fixture.detectChanges();
      const errorDiv = fixture.debugElement.query(By.css('.bg-red-50'));
      expect(errorDiv.nativeElement.textContent).toContain('Error Global');
    });

    it('debe abrir el modal de borrado', () => {
      component.openDeleteModal({ id: '1', title: 'T' } as any);
      fixture.detectChanges();
      
      const modal = fixture.debugElement.query(By.css('#ticket-delete-modal'));
      expect(modal).toBeTruthy();
      expect(component.modalType()).toBe('DELETE');
      
      const header = modal.query(By.css('h2'));
      expect(header.nativeElement.textContent).toContain('Confirmar');
    });
  });
});
