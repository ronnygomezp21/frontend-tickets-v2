import { ComponentFixture, TestBed } from '@angular/core/testing';
import { OptionList } from './option-list';
import { ReactiveFormsModule } from '@angular/forms';
import { OptionStore } from '../store/option.store';
import { signal } from '@angular/core';
import { By } from '@angular/platform-browser';

describe('OptionList Component', () => {
  let component: OptionList;
  let fixture: ComponentFixture<OptionList>;
  let storeSpy: any;

  beforeEach(async () => {
    storeSpy = jasmine.createSpyObj('OptionStore', ['loadOptions', 'loadModules', 'addOption', 'updateOption', 'removeOption'], {
      options: signal([]),
      modules: signal([]),
      loading: signal(false),
      error: signal(null),
      totalCount: signal(0)
    });

    await TestBed.configureTestingModule({
      imports: [OptionList, ReactiveFormsModule],
      providers: [
        { provide: OptionStore, useValue: storeSpy }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(OptionList);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('2) Renderizado inicial: debe cargar las opciones y módulos al iniciar', () => {
    expect(component).toBeTruthy();
    expect(storeSpy.loadOptions).toHaveBeenCalled();
    expect(storeSpy.loadModules).toHaveBeenCalled();
  });

  it('3) onSubmit Éxito (CREATE): debe llamar al store y cerrar el modal', async () => {
    component.openCreateModal();
    component.optionForm.patchValue({
      name: 'Nueva Opción',
      path: '/test',
      icon: 'icon',
      module_id: '1'
    });

    storeSpy.addOption.and.resolveTo();
    
    await component.onSubmit();

    expect(storeSpy.addOption).toHaveBeenCalled();
    expect(component.showModal()).toBeFalse();
  });

  it('3) onSubmit Éxito (EDIT): debe llamar al store y cerrar el modal', async () => {
    const mockOption = { id: '1', name: 'Old', path: '/old', icon: 'i', module_id: '1' } as any;
    component.openEditModal(mockOption);
    component.optionForm.patchValue({ name: 'Updated' });

    storeSpy.updateOption.and.resolveTo();
    
    await component.onSubmit();

    expect(storeSpy.updateOption).toHaveBeenCalledWith('1', jasmine.any(Object));
    expect(component.showModal()).toBeFalse();
  });

  it('4) onSubmit Error: debe capturar el error y mostrarlo en el HTML', async () => {
    component.openCreateModal();
    component.optionForm.patchValue({
      name: 'Fail',
      path: '/fail',
      icon: 'i',
      module_id: '1'
    });

    storeSpy.addOption.and.callFake(() => { throw new Error('Error de servidor'); });
    
    await component.onSubmit();
    fixture.detectChanges();

    const errorMessage = fixture.debugElement.query(By.css('[id="option-modal-error"]'));
    expect(errorMessage).toBeTruthy();
    expect(component.error()).toBe('Error al procesar la solicitud.');
  });

  it('5) Confirmar eliminación: debe llamar a removeOption', async () => {
    component.openDeleteModal({ id: '1', name: 'Del' } as any);
    storeSpy.removeOption.and.resolveTo();

    await component.confirmDelete();

    expect(storeSpy.removeOption).toHaveBeenCalledWith('1');
    expect(component.showModal()).toBeFalse();
  });
});
