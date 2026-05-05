import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { ProfileStore } from './profile.store';
import { ProfileService } from '../services/profile.service';
import { Profile } from '../../../shared/models';

describe('ProfileStore', () => {
  let store: ProfileStore;
  let profileService: ProfileService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [ProfileStore, ProfileService]
    });
    store = TestBed.inject(ProfileStore);
    profileService = TestBed.inject(ProfileService);
  });

  it('debe inicializarse con el estado por defecto', () => {
    expect(store.profiles()).toEqual([]);
    expect(store.loading()).toBeFalse();
    expect(store.error()).toBeNull();
    expect(store.totalCount()).toBe(0);
  });

  describe('loadProfiles', () => {
    it('debe cargar los perfiles correctamente (Éxito)', async () => {
      const mockProfiles: Profile[] = [
        { id: '1', name: 'ADMIN', description: 'Admin' },
        { id: '2', name: 'CLIENTE', description: 'Client' }
      ];
      
      spyOn(profileService, 'getAll').and.resolveTo({ 
        statusCode: 200, 
        message: 'Success', 
        data: mockProfiles 
      });

      await store.loadProfiles();

      expect(store.profiles().length).toBe(2);
      expect(store.loading()).toBeFalse();
      expect(store.error()).toBeNull();
    });

    it('debe manejar error al cargar perfiles (Error)', async () => {
      spyOn(profileService, 'getAll').and.rejectWith(new Error('API Error'));

      await store.loadProfiles();

      expect(store.error()).toBe('Error al cargar los perfiles.');
      expect(store.loading()).toBeFalse();
    });
  });

  describe('Acciones Locales', () => {
    it('debe añadir un perfil localmente', () => {
      const newProfile: Profile = { id: '3', name: 'SOPORTE', description: 'Support' };
      store.addProfile(newProfile);
      expect(store.profiles()).toContain(newProfile);
      expect(store.totalCount()).toBe(1);
    });

    it('debe actualizar un perfil localmente', () => {
      const initial: Profile = { id: '1', name: 'ADMIN', description: 'Old' };
      const updated: Profile = { id: '1', name: 'ADMIN_MOD', description: 'New' };
      
      (store as any)._profiles.set([initial]);
      
      store.updateProfile(updated);
      
      expect(store.profiles()[0].name).toBe('ADMIN_MOD');
    });
  });

  describe('removeProfile', () => {
    it('debe eliminar un perfil (Éxito)', async () => {
      const profileId = '1';
      (store as any)._profiles.set([{ id: profileId, name: 'Test' } as any]);
      
      spyOn(profileService, 'delete').and.resolveTo({ statusCode: 200, message: 'Deleted', data: null });

      await store.removeProfile(profileId);

      expect(store.profiles().length).toBe(0);
      expect(store.loading()).toBeFalse();
    });

    it('debe manejar error al eliminar un perfil (Error)', async () => {
      spyOn(profileService, 'delete').and.rejectWith(new Error('Delete Error'));

      await store.removeProfile('999');

      expect(store.error()).toBe('Error al eliminar el perfil.');
      expect(store.loading()).toBeFalse();
    });
  });
});
