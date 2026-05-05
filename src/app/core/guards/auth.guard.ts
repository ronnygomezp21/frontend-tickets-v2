import { inject } from '@angular/core';
import { Router, CanActivateFn, UrlTree } from '@angular/router';
import { AuthService } from '../services/auth.service';

/**
 * Protege rutas privadas. Si no está logueado, manda al login.
 */
export const authGuard: CanActivateFn = (): boolean | UrlTree => {
  const authService = inject(AuthService);
  const router = inject(Router);

  if (authService.isAuthenticated()) {
    return true;
  }

  // Redirección forzada al login
  return router.createUrlTree(['/login']);
};

/**
 * Protege rutas públicas (Login/Register). Si ya está logueado, manda a tickets.
 */
export const publicGuard: CanActivateFn = (): boolean | UrlTree => {
  const authService = inject(AuthService);
  const router = inject(Router);

  if (authService.isAuthenticated()) {
    return router.createUrlTree(['/tickets']);
  }

  return true;
};
