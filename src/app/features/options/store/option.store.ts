import { Injectable, inject, signal, computed } from '@angular/core';
import { Option, CreateOptionDto, UpdateOptionDto, Module } from '../../../shared/models';
import { OptionService } from '../services/option.service';
import { ModuleService } from '../../modules/services/module.service';

@Injectable({ providedIn: 'root' })
export class OptionStore {
  private readonly optionService = inject(OptionService);
  private readonly moduleService = inject(ModuleService);

  // ── State signals ─────────────────────────────
  private readonly _options = signal<Option[]>([]);
  private readonly _modules = signal<Module[]>([]);
  private readonly _loading = signal(false);
  private readonly _error = signal<string | null>(null);

  // ── Public readonly ───────────────────────────
  readonly options = this._options.asReadonly();
  readonly modules = this._modules.asReadonly();
  readonly loading = this._loading.asReadonly();
  readonly error = this._error.asReadonly();
  readonly totalCount = computed(() => this._options().length);

  // ── Actions ───────────────────────────────────
  async loadOptions(): Promise<void> {
    this._loading.set(true);
    this._error.set(null);
    try {
      const res = await this.optionService.getAll();
      this._options.set(res.data ?? []);
    } catch {
      this._error.set('Error al cargar las opciones.');
    } finally {
      this._loading.set(false);
    }
  }

  async loadModules(): Promise<void> {
    try {
      const res = await this.moduleService.getAll();
      this._modules.set(res.data ?? []);
    } catch {
      console.error('Error al cargar los módulos para el select.');
    }
  }

  async addOption(dto: CreateOptionDto): Promise<void> {
    this._loading.set(true);
    try {
      const res = await this.optionService.create(dto);
      if (res.data) {
        // En un entorno real, el backend devolvería el objeto con la relación 'module' poblada.
        // Aquí refrescamos para asegurar que la tabla muestre el nombre del módulo correctamente.
        await this.loadOptions();
      }
    } catch {
      this._error.set('Error al crear la opción.');
    } finally {
      this._loading.set(false);
    }
  }

  async updateOption(id: string, dto: UpdateOptionDto): Promise<void> {
    this._loading.set(true);
    try {
      const res = await this.optionService.update(id, dto);
      if (res.data) {
        await this.loadOptions();
      }
    } catch {
      this._error.set('Error al actualizar la opción.');
    } finally {
      this._loading.set(false);
    }
  }

  async removeOption(id: string): Promise<void> {
    this._loading.set(true);
    try {
      await this.optionService.delete(id);
      this._options.update((current) => current.filter((o) => o.id !== id));
    } catch {
      this._error.set('Error al eliminar la opción.');
    } finally {
      this._loading.set(false);
    }
  }
}
