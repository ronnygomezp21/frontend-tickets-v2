import { Routes } from '@angular/router';

export const PROFILES_ROUTES: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./profile-list/profile-list').then((m) => m.ProfileList),
  },
];
