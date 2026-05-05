import { Routes } from '@angular/router';
import { authGuard, publicGuard } from './core/guards/auth.guard';

export const routes: Routes = [
  // Rutas públicas (Login/Register) protegidas por publicGuard
  {
    path: 'login',
    canActivate: [publicGuard],
    loadComponent: () =>
      import('./features/auth/login/login').then((m) => m.LoginComponent),
  },
  {
    path: 'register',
    canActivate: [publicGuard],
    loadComponent: () =>
      import('./features/auth/register/register').then((m) => m.RegisterComponent),
  },

  // Rutas protegidas por authGuard bajo el Layout principal
  {
    path: '',
    canActivate: [authGuard],
    loadComponent: () =>
      import('./shared/components/layout/layout').then((m) => m.Layout),
    children: [
      {
        path: '',
        pathMatch: 'full',
        redirectTo: 'tickets', // Redirige de / a /tickets
      },
      {
        path: 'tickets',
        loadChildren: () =>
          import('./features/tickets/tickets.routes').then((m) => m.TICKETS_ROUTES),
      },
      {
        path: 'profiles',
        loadChildren: () =>
          import('./features/profiles/profiles.routes').then((m) => m.PROFILES_ROUTES),
      },
      {
        path: 'modules',
        loadChildren: () =>
          import('./features/modules/modules.routes').then((m) => m.MODULES_ROUTES),
      },
      {
        path: 'options',
        loadChildren: () =>
          import('./features/options/options.routes').then((m) => m.OPTIONS_ROUTES),
      },
    ],
  },

  // Fallback para cualquier otra ruta
  {
    path: '**',
    redirectTo: 'login',
  },
];
