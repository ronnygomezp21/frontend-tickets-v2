import { Routes } from '@angular/router';

export const OPTIONS_ROUTES: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./option-list/option-list').then((m) => m.OptionList),
  },
];
