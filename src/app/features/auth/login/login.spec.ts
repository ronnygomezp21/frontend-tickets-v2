import { ComponentFixture, TestBed } from '@angular/core/testing';
import { LoginComponent } from './login';
import { ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';
import { provideRouter } from '@angular/router';
import { By } from '@angular/platform-browser';

describe('LoginComponent', () => {
  let component: LoginComponent;
  let fixture: ComponentFixture<LoginComponent>;
  let authService: jasmine.SpyObj<AuthService>;
  let router: Router;

  beforeEach(async () => {
    const authSpy = jasmine.createSpyObj('AuthService', ['login']);

    await TestBed.configureTestingModule({
      imports: [LoginComponent, ReactiveFormsModule],
      providers: [
        { provide: AuthService, useValue: authSpy },
        provideRouter([])
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(LoginComponent);
    component = fixture.componentInstance;
    authService = TestBed.inject(AuthService) as jasmine.SpyObj<AuthService>;
    router = TestBed.inject(Router);
    fixture.detectChanges();
  });

  it('debe iniciar con el formulario inválido', () => {
    expect(component.loginForm.invalid).toBeTrue();
  });

  it('debe mostrar errores de validación cuando los campos están vacíos y se tocan', () => {
    const emailControl = component.loginForm.get('email');
    emailControl?.markAsTouched();
    fixture.detectChanges();

    const emailError = fixture.debugElement.query(By.css('[id="email-error"]'));
    expect(emailError).toBeTruthy();
    expect(emailError.nativeElement.textContent).toContain('email válido');
  });

  it('debe llamar al servicio de auth y navegar en caso de éxito', async () => {
    spyOn(router, 'navigate').and.resolveTo(true);
    authService.login.and.resolveTo();

    component.loginForm.setValue({
      email: 'test@test.com',
      password: 'password123'
    });

    await component.onSubmit();

    expect(authService.login).toHaveBeenCalled();
    expect(router.navigate).toHaveBeenCalledWith(['/tickets']);
  });

  it('debe mostrar un mensaje de error cuando el login falla', async () => {
    authService.login.and.rejectWith(new Error('Invalid credentials'));

    component.loginForm.setValue({
      email: 'wrong@test.com',
      password: 'wrongpassword'
    });

    await component.onSubmit();
    fixture.detectChanges();

    const errorMessage = fixture.debugElement.query(By.css('[id="login-error"]'));
    expect(errorMessage).toBeTruthy();
    expect(component.error()).toBe('Credenciales inválidas. Intenta de nuevo.');
  });
});
