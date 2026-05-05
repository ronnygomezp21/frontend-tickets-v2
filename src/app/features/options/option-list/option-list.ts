import { Component, inject, OnInit, signal } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { OptionStore } from '../store/option.store';
import { Option } from '../../../shared/models';

type ModalType = 'CREATE' | 'EDIT' | 'DELETE' | null;

@Component({
  selector: 'app-option-list',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './option-list.html',
  styleUrl: './option-list.scss',
})
export class OptionList implements OnInit {
  readonly store = inject(OptionStore);
  private readonly fb = inject(FormBuilder);

  // ── UI state signals ──────────────────────────
  readonly showModal = signal(false);
  readonly modalType = signal<ModalType>(null);
  readonly selectedOption = signal<Option | null>(null);
  readonly error = signal<string | null>(null);

  // ── Forms ─────────────────────────────────────
  optionForm: FormGroup;

  constructor() {
    this.optionForm = this.fb.group({
      name: ['', [Validators.required]],
      path: ['', [Validators.required]],
      icon: ['', [Validators.required]],
      module_id: ['', [Validators.required]],
    });
  }

  ngOnInit(): void {
    this.store.loadOptions();
    this.store.loadModules(); // For the select dropdown
  }

  // ── Modal Handlers ─────────────────────────────
  openCreateModal(): void {
    this.modalType.set('CREATE');
    this.selectedOption.set(null);
    this.error.set(null);
    this.optionForm.reset({ module_id: '' });
    this.showModal.set(true);
  }

  openEditModal(option: Option): void {
    this.modalType.set('EDIT');
    this.selectedOption.set(option);
    this.error.set(null);
    this.optionForm.patchValue({
      name: option.name,
      path: option.path,
      icon: option.icon,
      module_id: option.module_id,
    });
    this.showModal.set(true);
  }

  openDeleteModal(option: Option): void {
    this.modalType.set('DELETE');
    this.selectedOption.set(option);
    this.showModal.set(true);
  }

  closeModal(): void {
    this.showModal.set(false);
    this.modalType.set(null);
    this.selectedOption.set(null);
  }

  // ── Action Handlers ────────────────────────────
  async onSubmit(): Promise<void> {
    if (this.optionForm.invalid) return;

    const dto = this.optionForm.value;
    const type = this.modalType();

    try {
      if (type === 'CREATE') {
        await this.store.addOption(dto);
      } else if (type === 'EDIT' && this.selectedOption()) {
        await this.store.updateOption(this.selectedOption()!.id, dto);
      }
      this.closeModal();
    } catch (err) {
      this.error.set('Error al procesar la solicitud.');
    }
  }

  async confirmDelete(): Promise<void> {
    const option = this.selectedOption();
    if (option) {
      await this.store.removeOption(option.id);
    }
    this.closeModal();
  }

  // ── Helpers ────────────────────────────────────
  truncateId(id: string): string {
    return id.substring(0, 8) + '...';
  }
}
