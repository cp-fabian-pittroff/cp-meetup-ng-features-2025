import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./pages/home/home').then(m => m.Home)
  },
  {
    path: 'server',
    loadComponent: () => import('./pages/server/server').then(m => m.Server)
  },
  {
    path: 'prerender',
    loadComponent: () => import('./pages/prerender/prerender').then(m => m.Prerender)
  },
  {
    path: 'client',
    loadComponent: () => import('./pages/client/client').then(m => m.Client)
  },
  {
    path: '**',
    redirectTo: '',
    pathMatch: 'full'
  }
];
