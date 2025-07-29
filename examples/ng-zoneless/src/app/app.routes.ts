import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./pages/home/home').then((m) => m.Home),
  },
  {
    path: 'cd-default',
    loadComponent: () =>
      import('./pages/cd-default/cd-default').then(
        (m) => m.CdDefault,
      ),
  },
  {
    path: 'cd-push',
    loadComponent: () =>
      import('./pages/cd-push/cd-push').then(
        (m) => m.CdPush,
      ),
  },
  {
    path: '**',
    redirectTo: '',
    pathMatch: 'full',
  }
];
