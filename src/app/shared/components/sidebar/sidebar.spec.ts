import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Sidebar } from './sidebar';
import { AuthService } from '../../../core/services/auth.service';
import { provideRouter } from '@angular/router';
import { signal } from '@angular/core';
import { By } from '@angular/platform-browser';

describe('Sidebar Component', () => {
  let component: Sidebar;
  let fixture: ComponentFixture<Sidebar>;
  let authServiceSpy: any;

  beforeEach(async () => {
    authServiceSpy = jasmine.createSpyObj('AuthService', ['logout'], {
      currentUser: signal({ name: 'Admin User', profile: { name: 'ADMIN' } }),
      userRole: signal('ADMIN')
    });

    await TestBed.configureTestingModule({
      imports: [Sidebar],
      providers: [
        { provide: AuthService, useValue: authServiceSpy },
        provideRouter([])
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(Sidebar);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('2) Renderizado inicial: debe mostrar el nombre del usuario y el logo', () => {
    const userName = fixture.debugElement.query(By.css('p.text-slate-800'));
    expect(userName.nativeElement.textContent).toContain('Admin User');
    expect(fixture.debugElement.query(By.css('.bg-blue-600'))).toBeTruthy();
  });

  it('3) Comportamiento toggleSidebar: debe cambiar el estado de colapsado', () => {
    expect(component.isCollapsed()).toBeFalse();
    component.toggleSidebar();
    expect(component.isCollapsed()).toBeTrue();
    component.toggleSidebar();
    expect(component.isCollapsed()).toBeFalse();
  });

  it('4) Comportamiento cerrar sesión: debe llamar al método logout del servicio', () => {
    const logoutBtn = fixture.debugElement.query(By.css('[id="logout-btn"]'));
    logoutBtn.nativeElement.click();
    expect(authServiceSpy.logout).toHaveBeenCalled();
  });

  it('debe filtrar los items del menú según el rol de CLIENTE', () => {
    authServiceSpy.userRole.set('CLIENTE');
    fixture.detectChanges();
    
    // Solo debería ver "Tickets"
    const menuItems = component.filteredMenuItems();
    expect(menuItems.length).toBe(1);
    expect(menuItems[0].label).toBe('Tickets');
  });
});
