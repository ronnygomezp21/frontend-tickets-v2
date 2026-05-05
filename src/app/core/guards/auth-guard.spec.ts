import { TestBed } from '@angular/core/testing';
import { Router } from '@angular/router';
import { authGuard, publicGuard } from './auth.guard';
import { AuthService } from '../services/auth.service';

describe('AuthGuards', () => {
  let authServiceSpy: jasmine.SpyObj<AuthService>;
  let routerSpy: jasmine.SpyObj<Router>;

  beforeEach(() => {
    authServiceSpy = jasmine.createSpyObj('AuthService', ['isAuthenticated']);
    routerSpy = jasmine.createSpyObj('Router', ['createUrlTree']);

    TestBed.configureTestingModule({
      providers: [
        { provide: AuthService, useValue: authServiceSpy },
        { provide: Router, useValue: routerSpy }
      ]
    });
  });

  describe('authGuard', () => {
    it('debe permitir el acceso si está autenticado', () => {
      authServiceSpy.isAuthenticated.and.returnValue(true);
      const result = TestBed.runInInjectionContext(() => authGuard({} as any, {} as any));
      expect(result).toBeTrue();
    });

    it('debe redirigir al login si no está autenticado', () => {
      authServiceSpy.isAuthenticated.and.returnValue(false);
      routerSpy.createUrlTree.and.returnValue('/login' as any);
      const result = TestBed.runInInjectionContext(() => authGuard({} as any, {} as any));
      expect(routerSpy.createUrlTree).toHaveBeenCalledWith(['/login']);
      expect(result).toBe('/login' as any);
    });
  });

  describe('publicGuard', () => {
    it('debe permitir el acceso si NO está autenticado', () => {
      authServiceSpy.isAuthenticated.and.returnValue(false);
      const result = TestBed.runInInjectionContext(() => publicGuard({} as any, {} as any));
      expect(result).toBeTrue();
    });

    it('debe redirigir a tickets si YA está autenticado', () => {
      authServiceSpy.isAuthenticated.and.returnValue(true);
      routerSpy.createUrlTree.and.returnValue('/tickets' as any);
      const result = TestBed.runInInjectionContext(() => publicGuard({} as any, {} as any));
      expect(routerSpy.createUrlTree).toHaveBeenCalledWith(['/tickets']);
      expect(result).toBe('/tickets' as any);
    });
  });
});
