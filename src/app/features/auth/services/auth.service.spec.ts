import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { AuthService } from '../../../core/services/auth.service';
import { environment } from '../../../../environments/environment';
import { LoginDto, RegisterDto, ApiResponse, AuthResponse, User } from '../../../shared/models';

describe('AuthService', () => {
  let service: AuthService;
  let httpMock: HttpTestingController;
  const baseUrl = `${environment.apiUrl}/auth`;

  beforeEach(() => {
    localStorage.clear();
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [AuthService]
    });
    service = TestBed.inject(AuthService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('debe crearse correctamente el servicio', () => {
    expect(service).toBeTruthy();
  });

  describe('Login', () => {
    it('debe realizar login exitoso y guardar token y usuario en localStorage', async () => {
      const loginDto: LoginDto = { email: 'test@test.com', password: 'password123' };
      const mockResponse: ApiResponse<AuthResponse> = {
        statusCode: 200,
        message: 'Success',
        data: {
          id: '1',
          name: 'Test User',
          email: 'test@test.com',
          token: 'fake-jwt-token',
          profile: { id: '1', name: 'CLIENTE', description: 'Cliente' }
        }
      };

      const loginPromise = service.login(loginDto);

      const req = httpMock.expectOne(`${baseUrl}/login`);
      expect(req.request.method).toBe('POST');
      req.flush(mockResponse);

      await loginPromise;

      expect(localStorage.getItem('access_token')).toBe('fake-jwt-token');
      expect(localStorage.getItem('user_profile')).toContain('Test User');
      expect(service.isAuthenticated()).toBeTrue();
    });

    it('debe manejar error de credenciales incorrectas (401 Unauthorized)', async () => {
      
      const loginDto: LoginDto = { email: 'wrong@test.com', password: 'wrongpassword' };
      const mockError = { message: 'Invalid credentials' };

      const loginPromise = service.login(loginDto);

      const req = httpMock.expectOne(`${baseUrl}/login`);
      req.flush(mockError, { status: 401, statusText: 'Unauthorized' });

      try {
        await loginPromise;
      } catch (error: any) {
        expect(error.status).toBe(401);
      }

      expect(localStorage.getItem('access_token')).toBeNull();
      expect(service.isAuthenticated()).toBeFalse();
    });
  });

  describe('Registro', () => {
    it('debe registrar un usuario exitosamente', async () => {
      const registerDto: RegisterDto = {
        name: 'New User',
        email: 'new@test.com',
        password: 'password123',
      };
      const mockResponse: ApiResponse<User> = {
        statusCode: 201,
        message: 'User created',
        data: {
          id: '2',
          name: 'New User',
          email: 'new@test.com',
          profile: { id: '1', name: 'CLIENTE' }
        } as any
      };

      const registerPromise = service.register(registerDto);

      const req = httpMock.expectOne(`${baseUrl}/register`);
      expect(req.request.method).toBe('POST');
      req.flush(mockResponse);

      await registerPromise;
      expect(true).toBeTrue(); // Si no hay error, el test pasa
    });
  });

  describe('Session Helpers', () => {
    it('debe cerrar sesión y limpiar localStorage', () => {
      localStorage.setItem('access_token', 'token');
      localStorage.setItem('user_profile', '{}');
      
      service.logout();
      
      expect(localStorage.getItem('access_token')).toBeNull();
      expect(localStorage.getItem('user_profile')).toBeNull();
      expect(service.currentUser()).toBeNull();
    });

    it('debe obtener el token correctamente', () => {
      localStorage.setItem('access_token', 'my-token');
      expect(service.getToken()).toBe('my-token');
    });

    it('debe retornar el rol correcto', () => {
      (service as any)._currentUser.set({ profile: { name: 'ADMIN' } });
      expect(service.userRole()).toBe('ADMIN');
      
      (service as any)._currentUser.set(null);
      expect(service.userRole()).toBeUndefined();
    });
  });
});
