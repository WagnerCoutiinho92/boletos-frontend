import { Routes } from '@angular/router';

export const BOLETOS_ROUTES: Routes = [
  {
    path: '',
    loadComponent: () => import('./boleto-consulta').then((m) => m.BoletoConsulta),
  },
  {
    path: 'novo',
    loadComponent: () => import('./boleto-form').then((m) => m.BoletoForm),
  },
];
