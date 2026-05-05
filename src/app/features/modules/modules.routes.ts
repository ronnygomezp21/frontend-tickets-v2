import { Routes } from '@angular/router';

export const MODULES_ROUTES: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./module-list/module-list').then((m) => m.ModuleList),
  },
];
