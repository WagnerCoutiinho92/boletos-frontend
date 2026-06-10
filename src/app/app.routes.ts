import { Routes } from '@angular/router';
import { authGuard } from './core/auth-guard';


export const routes: Routes = [
  {
    path: 'login',
    loadComponent: () => import('./features/login/login').then((m) => m.Login),
  },
  {
    path: '',
    loadComponent: () => import('./layout/shell').then((m) => m.Shell),
    canActivate: [authGuard],
    children: [
      { path: '', pathMatch: 'full', redirectTo: 'bancos' },
      {
        path: 'bancos',
        loadChildren: () => import('./features/bancos/bancos.routes').then((m) => m.BANCOS_ROUTES),
      },
      {
        path: 'boletos',
        loadChildren: () =>
          import('./features/boletos/boletos.routes').then((m) => m.BOLETOS_ROUTES),
      },
    ],
  },
  { path: '**', redirectTo: '' },
];
