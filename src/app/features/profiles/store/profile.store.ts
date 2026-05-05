import { Injectable, inject, signal, computed } from '@angular/core';
import { Profile } from '../../../shared/models';
import { ProfileService } from '../services/profile.service';

@Injectable({ providedIn: 'root' })
export class ProfileStore {
  private readonly profileService = inject(ProfileService);

  // ── State signals ─────────────────────────────
  private readonly _profiles = signal<Profile[]>([]);
  private readonly _loading = signal(false);
  private readonly _error = signal<string | null>(null);

  // ── Public readonly ───────────────────────────
  readonly profiles = this._profiles.asReadonly();
  readonly loading = this._loading.asReadonly();
  readonly error = this._error.asReadonly();
  readonly totalCount = computed(() => this._profiles().length);

  // ── Actions ───────────────────────────────────
  async loadProfiles(): Promise<void> {
    this._loading.set(true);
    this._error.set(null);
    try {
      const res = await this.profileService.getAll();
      this._profiles.set(res.data ?? []);
    } catch {
      this._error.set('Error al cargar los perfiles.');
    } finally {
      this._loading.set(false);
    }
  }

  addProfile(profile: Profile): void {
    this._profiles.update((current) => [profile, ...current]);
  }

  async removeProfile(id: string): Promise<void> {
    this._loading.set(true);
    try {
      await this.profileService.delete(id);
      this._profiles.update((current) => current.filter((m) => m.id !== id));
    } catch {
      this._error.set('Error al eliminar el perfil.');
    } finally {
      this._loading.set(false);
    }
  }

  // async removeModule(id: string): Promise<void> {
  //   this._loading.set(true);
  //   try {
  //     await this.moduleService.delete(id);
  //     this._modules.update((current) => current.filter((m) => m.id !== id));
  //   } catch {
  //     this._error.set('Error al eliminar el módulo.');
  //   } finally {
  //     this._loading.set(false);
  //   }
  // }

  

  updateProfile(updated: Profile): void {
    this._profiles.update((current) =>
      current.map((p) => (p.id === updated.id ? updated : p))
    );
  }
}
