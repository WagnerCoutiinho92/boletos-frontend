import { Routes } from '@angular/router';

export const BANCOS_ROUTES: Routes = [
  {
    path: '',
    loadComponent: () => import('./bancos-list').then((m) => m.BancosList),
  },
  {
    path: 'novo',
    loadComponent: () => import('./banco-form').then((m) => m.BancoForm),
  },
];
