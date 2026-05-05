import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ModuleList } from './module-list';
import { ModuleStore } from '../store/module.store';
import { signal } from '@angular/core';
import { By } from '@angular/platform-browser';
import { ReactiveFormsModule } from '@angular/forms';

describe('ModuleList Component', () => {
  let component: ModuleList;
  let fixture: ComponentFixture<ModuleList>;
  let storeSpy: any;

  beforeEach(async () => {
    storeSpy = jasmine.createSpyObj('ModuleStore', ['loadModules', 'addModule', 'updateModule', 'removeModule'], {
      modules: signal([]),
      loading: signal(false),
      error: signal(null),
      totalCount: signal(0)
    });

    await TestBed.configureTestingModule({
      imports: [ModuleList, ReactiveFormsModule],
      providers: [
        { provide: ModuleStore, useValue: storeSpy }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(ModuleList);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('debe cargar los módulos al iniciar', () => {
    expect(storeSpy.loadModules).toHaveBeenCalled();
  });

  it('debe abrir el modal de creación y resetear el error', () => {
    component.error.set('Old error');
    component.openCreateModal();
    expect(component.modalType()).toBe('CREATE');
    expect(component.error()).toBeNull();
    expect(component.showModal()).toBeTrue();
  });

  it('debe manejar éxito en onSubmit (CREATE)', async () => {
    component.openCreateModal();
    component.moduleForm.patchValue({ name: 'Nuevo', description: 'Desc' });
    storeSpy.addModule.and.resolveTo();

    await component.onSubmit();

    expect(storeSpy.addModule).toHaveBeenCalled();
    expect(component.showModal()).toBeFalse();
  });

  it('debe manejar error en onSubmit', async () => {
    component.openCreateModal();
    // Asegurar que el formulario sea válido para que no retorne antes del try/catch
    component.moduleForm.patchValue({ name: 'Modulo Fallido', description: 'Desc' });
    
    storeSpy.addModule.and.callFake(() => { throw new Error(); });

    await component.onSubmit();
    fixture.detectChanges();

    expect(component.error()).toBeTruthy();
    const errorMsg = fixture.debugElement.query(By.css('[id="module-modal-error"]'));
    expect(errorMsg).toBeTruthy();
  });

  it('debe llamar a removeModule al confirmar eliminación', async () => {
    component.openDeleteModal({ id: '1', name: 'M' } as any);
    storeSpy.removeModule.and.resolveTo();

    await component.confirmDelete();

    expect(storeSpy.removeModule).toHaveBeenCalledWith('1');
  });

  it('debe manejar éxito en onSubmit (EDIT)', async () => {
    const mockModule = { id: '1', name: 'Old', description: 'D', active: true } as any;
    component.openEditModal(mockModule);
    component.moduleForm.patchValue({ name: 'Updated' });
    storeSpy.updateModule.and.resolveTo();

    await component.onSubmit();

    expect(storeSpy.updateModule).toHaveBeenCalledWith('1', jasmine.any(Object));
  });

  it('debe cerrar el modal correctamente', () => {
    component.openCreateModal();
    component.closeModal();
    expect(component.showModal()).toBeFalse();
    expect(component.showModal()).toBeFalse();
  });

  it('debe mostrar el mensaje de "Sin módulos" cuando la lista está vacía', () => {
    storeSpy.modules.set([]);
    fixture.detectChanges();
    const emptyMsg = fixture.debugElement.query(By.css('h3'));
    expect(emptyMsg.nativeElement.textContent).toContain('Sin módulos');
  });

  it('debe renderizar la etiqueta "Inactivo" si el módulo no está activo', () => {
    storeSpy.modules.set([{ id: '1', name: 'M1', active: false }]);
    fixture.detectChanges();
    const statusLabel = fixture.debugElement.query(By.css('.bg-red-50'));
    expect(statusLabel.nativeElement.textContent).toContain('Inactivo');
  });

  it('debe mostrar el spinner de carga si store.loading es true', () => {
    storeSpy.loading.set(true);
    fixture.detectChanges();
    const spinner = fixture.debugElement.query(By.css('.animate-spin'));
    expect(spinner).toBeTruthy();
  });
});
