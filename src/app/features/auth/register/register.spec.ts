import { ComponentFixture, TestBed } from '@angular/core/testing';
import { RegisterComponent } from './register';
import { ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';
import { provideRouter } from '@angular/router';
import { By } from '@angular/platform-browser';

describe('RegisterComponent', () => {
  let component: RegisterComponent;
  let fixture: ComponentFixture<RegisterComponent>;
  let authService: jasmine.SpyObj<AuthService>;
  let router: Router;

  beforeEach(async () => {
    const authSpy = jasmine.createSpyObj('AuthService', ['register']);

    await TestBed.configureTestingModule({
      imports: [RegisterComponent, ReactiveFormsModule],
      providers: [
        { provide: AuthService, useValue: authSpy },
        provideRouter([])
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(RegisterComponent);
    component = fixture.componentInstance;
    authService = TestBed.inject(AuthService) as jasmine.SpyObj<AuthService>;
    router = TestBed.inject(Router);
    fixture.detectChanges();
  });

  it('debe iniciar con el formulario inválido', () => {
    expect(component.registerForm.invalid).toBeTrue();
  });

  it('debe mostrar error si las contraseñas no coinciden', () => {
    component.registerForm.patchValue({
      password: 'password123',
      confirmPassword: 'differentpassword'
    });
    component.registerForm.get('confirmPassword')?.markAsTouched();
    fixture.detectChanges();

    const mismatchError = fixture.debugElement.query(By.css('[id="mismatch-error"]'));
    expect(mismatchError).toBeTruthy();
    expect(mismatchError.nativeElement.textContent).toContain('no coinciden');
  });

  it('debe llamar al servicio de auth y navegar al login en caso de éxito', async () => {
    spyOn(router, 'navigate').and.resolveTo(true);
    authService.register.and.resolveTo();

    component.registerForm.setValue({
      name: 'Test User',
      email: 'test@test.com',
      password: 'password123',
      confirmPassword: 'password123'
    });

    await component.onSubmit();

    expect(authService.register).toHaveBeenCalled();
    expect(router.navigate).toHaveBeenCalledWith(['/login']);
  });

  it('debe mostrar un mensaje de error cuando el registro falla', async () => {
    authService.register.and.rejectWith(new Error('Email already exists'));

    component.registerForm.setValue({
      name: 'Test User',
      email: 'existing@test.com',
      password: 'password123',
      confirmPassword: 'password123'
    });

    await component.onSubmit();
    fixture.detectChanges();

    const errorMessage = fixture.debugElement.query(By.css('[id="register-error"]'));
    expect(errorMessage).toBeTruthy();
    expect(component.error()).toContain('Error al registrar usuario');
  });
});
