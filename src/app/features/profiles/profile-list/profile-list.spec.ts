import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ProfileList } from './profile-list';
import { ProfileStore } from '../store/profile.store';
import { signal } from '@angular/core';
import { By } from '@angular/platform-browser';

describe('ProfileList Component', () => {
  let component: ProfileList;
  let fixture: ComponentFixture<ProfileList>;
  let storeSpy: any;

  beforeEach(async () => {
    storeSpy = jasmine.createSpyObj('ProfileStore', ['loadProfiles', 'removeProfile'], {
      profiles: signal([]),
      loading: signal(false),
      error: signal(null),
      totalCount: signal(0)
    });

    await TestBed.configureTestingModule({
      imports: [ProfileList],
      providers: [
        { provide: ProfileStore, useValue: storeSpy }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(ProfileList);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('2) Renderizado inicial: debe cargar los perfiles al iniciar', () => {
    expect(component).toBeTruthy();
    expect(storeSpy.loadProfiles).toHaveBeenCalled();
  });

  it('3) Comportamiento Éxito: debe renderizar los perfiles cuando el store los tiene', () => {
    const mockProfiles = [{ id: '1', name: 'ADMIN', description: 'Administrador' }];
    storeSpy.profiles.set(mockProfiles);
    storeSpy.totalCount.set(1);
    fixture.detectChanges();

    const rows = fixture.debugElement.queryAll(By.css('tbody tr'));
    expect(rows.length).toBe(1);
    expect(rows[0].nativeElement.textContent).toContain('ADMIN');
  });

  it('4) Comportamiento Error: debe mostrar el mensaje de error cuando el store tiene un error', () => {
    storeSpy.error.set('Error al cargar perfiles');
    fixture.detectChanges();

    const errorDiv = fixture.debugElement.query(By.css('[id="profile-error"]'));
    expect(errorDiv).toBeTruthy();
    expect(errorDiv.nativeElement.textContent).toContain('Error al cargar perfiles');
  });

  it('debe llamar a removeProfile cuando se confirma la eliminación', () => {
    spyOn(window, 'confirm').and.returnValue(true);
    component.onDelete('1');
    expect(storeSpy.removeProfile).toHaveBeenCalledWith('1');
  });
});
