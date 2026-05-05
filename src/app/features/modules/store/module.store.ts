import { Injectable, inject, signal, computed } from '@angular/core';
import { Module, CreateModuleDto, UpdateModuleDto } from '../../../shared/models';
import { ModuleService } from '../services/module.service';

@Injectable({ providedIn: 'root' })
export class ModuleStore {
  private readonly moduleService = inject(ModuleService);

  // ── State signals ─────────────────────────────
  private readonly _modules = signal<Module[]>([]);
  private readonly _loading = signal(false);
  private readonly _error = signal<string | null>(null);

  // ── Public readonly ───────────────────────────
  readonly modules = this._modules.asReadonly();
  readonly loading = this._loading.asReadonly();
  readonly error = this._error.asReadonly();
  readonly totalCount = computed(() => this._modules().length);

  // ── Actions ───────────────────────────────────
  async loadModules(): Promise<void> {
    this._loading.set(true);
    this._error.set(null);
    try {
      const res = await this.moduleService.getAll();
      this._modules.set(res.data ?? []);
    } catch {
      this._error.set('Error al cargar los módulos.');
    } finally {
      this._loading.set(false);
    }
  }

  async addModule(dto: CreateModuleDto): Promise<void> {
    this._loading.set(true);
    try {
      const res = await this.moduleService.create(dto);
      if (res.data) {
        this._modules.update((current) => [res.data!, ...current]);
        this.loadModules();
      }
    } catch {
      this._error.set('Error al crear el módulo.');
    } finally {
      this._loading.set(false);
    }
  }

  async updateModule(id: string, dto: UpdateModuleDto): Promise<void> {
    this._loading.set(true);
    try {
      const res = await this.moduleService.update(id, dto);
      if (res.data) {
        this._modules.update((current) =>
          current.map((m) => (m.id === id ? { ...m, ...res.data! } : m))
        );
      }
    } catch {
      this._error.set('Error al actualizar el módulo.');
    } finally {
      this._loading.set(false);
    }
  }

  async removeModule(id: string): Promise<void> {
    this._loading.set(true);
    try {
      await this.moduleService.delete(id);
      this._modules.update((current) => current.filter((m) => m.id !== id));
    } catch {
      this._error.set('Error al eliminar el módulo.');
    } finally {
      this._loading.set(false);
    }
  }
}
