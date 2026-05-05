import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { OptionStore } from './option.store';
import { OptionService } from '../services/option.service';
import { ModuleService } from '../../modules/services/module.service';
import { Option, Module } from '../../../shared/models';

describe('OptionStore', () => {
  let store: OptionStore;
  let optionService: OptionService;
  let moduleService: ModuleService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [OptionStore, OptionService, ModuleService]
    });
    store = TestBed.inject(OptionStore);
    optionService = TestBed.inject(OptionService);
    moduleService = TestBed.inject(ModuleService);
  });

  it('debe inicializarse con el estado por defecto', () => {
    expect(store.options()).toEqual([]);
    expect(store.modules()).toEqual([]);
    expect(store.loading()).toBeFalse();
    expect(store.error()).toBeNull();
    expect(store.totalCount()).toBe(0);
  });

  describe('loadOptions', () => {
    it('debe cargar las opciones correctamente (Éxito)', async () => {
      const mockOptions: Option[] = [
        { id: '1', name: 'Option 1', path: '/option', icon: 'fa fa-user', module_id: '1', module: { id: '1', name: 'Module', description: 'Desc', active: true } }
      ];
      
      spyOn(optionService, 'getAll').and.resolveTo({ 
        statusCode: 200, 
        message: 'Success', 
        data: mockOptions 
      });

      await store.loadOptions();

      expect(store.options().length).toBe(1);
      expect(store.loading()).toBeFalse();
      expect(store.error()).toBeNull();
    });

    it('debe manejar error al cargar opciones (Error)', async () => {
      spyOn(optionService, 'getAll').and.rejectWith(new Error('API Error'));

      await store.loadOptions();

      expect(store.error()).toBe('Error al cargar las opciones.');
      expect(store.loading()).toBeFalse();
    });
  });

  describe('loadModules', () => {
    it('debe cargar los módulos para el select', async () => {
      const mockModules: Module[] = [{ id: 'm1', name: 'Module 1', description: 'Desc', active: true }];
      spyOn(moduleService, 'getAll').and.resolveTo({ statusCode: 200, message: 'Success', data: mockModules });

      await store.loadModules();

      expect(store.modules().length).toBe(1);
      expect(store.modules()[0].name).toBe('Module 1');
    });
  });

  describe('Acciones CRUD', () => {
    it('debe añadir una opción y refrescar la lista', async () => {
      const dto = { name: 'New', path: '/option', icon: 'fa fa-user', module_id: '1' };
      spyOn(optionService, 'create').and.resolveTo({ statusCode: 201, message: 'Created', data: { id: '2' } as any });
      spyOn(store, 'loadOptions').and.resolveTo();

      await store.addOption(dto);

      expect(optionService.create).toHaveBeenCalledWith(dto);
      expect(store.loadOptions).toHaveBeenCalled();
    });

    it('debe actualizar una opción y refrescar la lista', async () => {
      const dto = { name: 'Updated' };
      spyOn(optionService, 'update').and.resolveTo({ statusCode: 200, message: 'Updated', data: { id: '1' } as any });
      spyOn(store, 'loadOptions').and.resolveTo();

      await store.updateOption('1', dto);

      expect(store.loadOptions).toHaveBeenCalled();
    });

    it('debe eliminar una opción localmente', async () => {
      const optionId = '1';
      (store as any)._options.set([{ id: optionId, name: 'Test' } as any]);
      spyOn(optionService, 'delete').and.resolveTo({ statusCode: 200, message: 'Deleted', data: null });

      await store.removeOption(optionId);

      expect(store.options().length).toBe(0);
      expect(store.loading()).toBeFalse();
    });
  });
});
