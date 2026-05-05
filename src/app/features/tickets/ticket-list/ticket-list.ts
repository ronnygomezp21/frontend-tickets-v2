import { Component, inject, OnInit, signal } from '@angular/core';
import { DatePipe } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { TicketStore } from '../store/ticket.store';
import { AuthService } from '../../../core/services/auth.service';
import { CommentService } from '../services/comment.service';
import { CreateTicketDto, Ticket, Comment } from '../../../shared/models';

type ModalType = 'CREATE' | 'EDIT' | 'DELETE' | 'COMMENTS' | null;

@Component({
  selector: 'app-ticket-list',
  standalone: true,
  imports: [ReactiveFormsModule, DatePipe],
  templateUrl: './ticket-list.html',
  styleUrl: './ticket-list.scss',
})
export class TicketList implements OnInit {
  readonly store = inject(TicketStore);
  readonly authService = inject(AuthService);
  private readonly commentService = inject(CommentService);
  private readonly fb = inject(FormBuilder);

  // ── Role helper ───────────────────────────────
  readonly userRole = this.authService.userRole;

  // ── UI state signals ──────────────────────────
  readonly showModal = signal(false);
  readonly modalType = signal<ModalType>(null);
  readonly selectedTicket = signal<Ticket | null>(null);
  readonly error = signal<string | null>(null);

  // ── Comments state ────────────────────────────
  readonly comments = signal<Comment[]>([]);
  readonly commentsLoading = signal(false);
  readonly newComment = signal('');

  // ── Form ──────────────────────────────────────
  ticketForm: FormGroup;

  constructor() {
    this.ticketForm = this.fb.group({
      title: ['', [Validators.required]],
      description: ['', [Validators.required]],
      status: ['OPEN'],
      priority: ['LOW', [Validators.required]],
      assigned_to: [''],
      user_id: [this.authService.currentUser()?.id],
    });
  }

  ngOnInit(): void {
    this.store.loadTickets();
  }

  // ── Modal Handlers ─────────────────────────────
  openCreateModal(): void {
    this.modalType.set('CREATE');
    this.selectedTicket.set(null);
    this.error.set(null);

    this.ticketForm.reset({
      title: '',
      description: '',
      priority: 'LOW',
      status: 'OPEN',
      user_id: this.authService.currentUser()?.id
    });

    this.ticketForm.controls['title'].enable();
    this.ticketForm.controls['description'].enable();
    this.ticketForm.controls['priority'].enable();
    this.ticketForm.controls['status'].disable();
    this.ticketForm.controls['assigned_to']?.disable();

    this.showModal.set(true);
  }

  openEditModal(ticket: Ticket): void {
    this.modalType.set('EDIT');
    this.selectedTicket.set(ticket);
    this.error.set(null);

    this.ticketForm.reset({ status: ticket.status });

    this.ticketForm.controls['status'].enable();
    this.ticketForm.controls['title'].disable();
    this.ticketForm.controls['description'].disable();
    this.ticketForm.controls['priority'].disable();

    this.showModal.set(true);
  }

  openDeleteModal(ticket: Ticket): void {
    this.modalType.set('DELETE');
    this.selectedTicket.set(ticket);
    this.showModal.set(true);
  }

  async openCommentsModal(ticket: Ticket): Promise<void> {
    this.modalType.set('COMMENTS');
    this.selectedTicket.set(ticket);
    this.newComment.set('');
    this.showModal.set(true);

    // Cargar comentarios del ticket
    this.commentsLoading.set(true);
    try {
      const res = await this.commentService.getByTicketId(ticket.id);
      this.comments.set(res.data ?? []);
    } catch {
      this.comments.set([]);
    } finally {
      this.commentsLoading.set(false);
    }
  }

  closeModal(): void {
    this.showModal.set(false);
    this.modalType.set(null);
    this.selectedTicket.set(null);
    this.comments.set([]);
    this.newComment.set('');
  }

  // ── Comment Actions ───────────────────────────
  canAddComment(): boolean {
    const role = this.userRole();
    return !!role; // Todos los roles autenticados pueden comentar
  }

  updateNewComment(event: Event): void {
    const input = event.target as HTMLTextAreaElement;
    this.newComment.set(input.value);
  }

  async sendComment(): Promise<void> {
    const ticket = this.selectedTicket();
    const content = this.newComment().trim();
    if (!ticket || !content) return;

    this.commentsLoading.set(true);
    try {
      await this.commentService.create({
        content,
        ticket_id: ticket.id,
      });
      // Recargar comentarios
      const res = await this.commentService.getByTicketId(ticket.id);
      this.comments.set(res.data ?? []);
      this.newComment.set('');
    } catch {
      // silenciar
    } finally {
      this.commentsLoading.set(false);
    }
  }

  // ── Action Handlers ────────────────────────────
  async onSubmit(): Promise<void> {
    if (this.ticketForm.invalid) return;

    const val = this.ticketForm.getRawValue();
    const type = this.modalType();

    try {
      if (type === 'CREATE') {
        await this.store.createTicket(val as CreateTicketDto);
      } else if (type === 'EDIT' && this.selectedTicket()) {
        await this.store.updateTicketStatus(this.selectedTicket()!.id, val.status);
      }
      this.closeModal();
    } catch (err) {
      this.error.set('Error al procesar la solicitud.');
    }
  }

  async confirmDelete(): Promise<void> {
    const ticket = this.selectedTicket();
    if (ticket) {
      await this.store.removeTicket(ticket.id);
    }
    this.closeModal();
  }

  // ── UI Helpers ─────────────────────────────────
  getStatusClass(status: string): string {
    switch (status) {
      case 'OPEN': return 'bg-emerald-50 text-emerald-700 border-emerald-100';
      case 'IN_PROGRESS': return 'bg-amber-50 text-amber-700 border-amber-100';
      case 'RESOLVED': return 'bg-blue-50 text-blue-700 border-blue-100';
      case 'CLOSED': return 'bg-red-50 text-red-700 border-red-100';
      case 'REJECTED': return 'bg-slate-100 text-slate-600 border-slate-200';
      default: return 'bg-slate-50 text-slate-500 border-slate-100';
    }
  }

  getStatusDotClass(status: string): string {
    switch (status) {
      case 'OPEN': return 'bg-emerald-500';
      case 'IN_PROGRESS': return 'bg-amber-500';
      case 'RESOLVED': return 'bg-blue-500';
      case 'CLOSED': return 'bg-red-500';
      case 'REJECTED': return 'bg-slate-400';
      default: return 'bg-slate-300';
    }
  }

  getPriorityClass(priority: string): string {
    switch (priority) {
      case 'LOW': return 'bg-emerald-100 text-emerald-800';
      case 'MEDIUM': return 'bg-amber-100 text-amber-800';
      case 'HIGH': return 'bg-red-100 text-red-800';
      default: return 'bg-slate-100 text-slate-800';
    }
  }
}
