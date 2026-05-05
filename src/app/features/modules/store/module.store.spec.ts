import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { ModuleStore } from './module.store';
import { ModuleService } from '../services/module.service';
import { Module } from '../../../shared/models';

describe('ModuleStore', () => {
  let store: ModuleStore;
  let moduleService: ModuleService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [ModuleStore, ModuleService]
    });
    store = TestBed.inject(ModuleStore);
    moduleService = TestBed.inject(ModuleService);
  });

  it('debe inicializarse con el estado por defecto', () => {
    expect(store.modules()).toEqual([]);
    expect(store.loading()).toBeFalse();
    expect(store.error()).toBeNull();
    expect(store.totalCount()).toBe(0);
  });

  describe('loadModules', () => {
    it('debe cargar los módulos correctamente (Éxito)', async () => {
      const mockModules: Module[] = [
        { id: '1', name: 'Module 1', description: 'Desc 1', active: true }
      ];
      
      spyOn(moduleService, 'getAll').and.resolveTo({ 
        statusCode: 200, 
        message: 'Success', 
        data: mockModules 
      });

      await store.loadModules();

      expect(store.modules().length).toBe(1);
      expect(store.loading()).toBeFalse();
      expect(store.error()).toBeNull();
    });

    it('debe manejar error al cargar módulos (Error)', async () => {
      spyOn(moduleService, 'getAll').and.rejectWith(new Error('API Error'));

      await store.loadModules();

      expect(store.error()).toBe('Error al cargar los módulos.');
      expect(store.loading()).toBeFalse();
    });
  });

  describe('addModule', () => {
    it('debe añadir un módulo correctamente (Éxito)', async () => {
      const newModule: Module = { id: '2', name: 'New', description: 'Desc', active: true };
      spyOn(moduleService, 'create').and.resolveTo({ statusCode: 201, message: 'Created', data: newModule });
      spyOn(store, 'loadModules').and.resolveTo();

      await store.addModule({ name: 'New', description: 'Desc' });

      expect(store.modules()).toContain(jasmine.objectContaining({ name: 'New' }));
      expect(store.loading()).toBeFalse();
    });

    it('debe manejar error al añadir módulo (Error)', async () => {
      spyOn(moduleService, 'create').and.rejectWith(new Error('Create Error'));

      await store.addModule({ name: 'Fail', description: '' });

      expect(store.error()).toBe('Error al crear el módulo.');
      expect(store.loading()).toBeFalse();
    });
  });

  describe('updateModule', () => {
    it('debe actualizar un módulo (Éxito)', async () => {
      const initialModule: Module = { id: '1', name: 'Old', description: 'Desc', active: true };
      const updatedModule: Module = { id: '1', name: 'Updated', description: 'Desc', active: true };
      
      (store as any)._modules.set([initialModule]);
      spyOn(moduleService, 'update').and.resolveTo({ statusCode: 200, message: 'Updated', data: updatedModule });

      await store.updateModule('1', { name: 'Updated' });

      expect(store.modules()[0].name).toBe('Updated');
    });
  });

  describe('removeModule', () => {
    it('debe eliminar un módulo (Éxito)', async () => {
      const moduleId = '1';
      (store as any)._modules.set([{ id: moduleId, name: 'Test', active: true } as any]);
      
      spyOn(moduleService, 'delete').and.resolveTo({ statusCode: 200, message: 'Deleted', data: null });

      await store.removeModule(moduleId);

      expect(store.modules().length).toBe(0);
      expect(store.loading()).toBeFalse();
    });

    it('debe manejar error al eliminar un módulo (Error)', async () => {
      spyOn(moduleService, 'delete').and.rejectWith(new Error('Delete Error'));

      await store.removeModule('999');

      expect(store.error()).toBe('Error al eliminar el módulo.');
      expect(store.loading()).toBeFalse();
    });
  });
});
