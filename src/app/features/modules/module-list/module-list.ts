import { Component, inject, OnInit, signal } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ModuleStore } from '../store/module.store';
import { Module } from '../../../shared/models';

type ModalType = 'CREATE' | 'EDIT' | 'DELETE' | null;

@Component({
  selector: 'app-module-list',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './module-list.html',
  styleUrl: './module-list.scss',
})
export class ModuleList implements OnInit {
  readonly store = inject(ModuleStore);
  private readonly fb = inject(FormBuilder);

  // ── UI state signals ──────────────────────────
  readonly showModal = signal(false);
  readonly modalType = signal<ModalType>(null);
  readonly selectedModule = signal<Module | null>(null);
  readonly error = signal<string | null>(null);

  // ── Forms ─────────────────────────────────────
  moduleForm: FormGroup;

  constructor() {
    this.moduleForm = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(3)]],
      description: ['', [Validators.required]],
      active: [true],
    });
  }

  ngOnInit(): void {
    this.store.loadModules();
  }

  // ── Modal Handlers ─────────────────────────────
  openCreateModal(): void {
    this.modalType.set('CREATE');
    this.selectedModule.set(null);
    this.error.set(null);
    this.moduleForm.reset({ active: true });
    this.showModal.set(true);
  }

  openEditModal(module: Module): void {
    this.modalType.set('EDIT');
    this.selectedModule.set(module);
    this.error.set(null);
    this.moduleForm.patchValue({
      name: module.name,
      description: module.description,
      active: module.active,
    });
    this.showModal.set(true);
  }

  openDeleteModal(module: Module): void {
    this.modalType.set('DELETE');
    this.selectedModule.set(module);
    this.showModal.set(true);
  }

  closeModal(): void {
    this.showModal.set(false);
    this.modalType.set(null);
    this.selectedModule.set(null);
  }

  // ── Action Handlers ────────────────────────────
  async onSubmit(): Promise<void> {
    if (this.moduleForm.invalid) return;

    const dto = this.moduleForm.value;
    const type = this.modalType();

    try {
      if (type === 'CREATE') {
        await this.store.addModule(dto);
      } else if (type === 'EDIT' && this.selectedModule()) {
        await this.store.updateModule(this.selectedModule()!.id, dto);
      }
      this.closeModal();
    } catch (err) {
      this.error.set('Error al procesar la solicitud.');
    }
  }

  async confirmDelete(): Promise<void> {
    const module = this.selectedModule();
    if (module) {
      await this.store.removeModule(module.id);
    }
    this.closeModal();
  }

  // ── Helpers ────────────────────────────────────
  truncateId(id: string): string {
    return id.substring(0, 8) + '...';
  }
}
