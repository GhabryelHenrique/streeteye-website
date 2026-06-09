import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./pages/home/home').then((m) => m.HomeComponent),
  },
  {
    path: 'software',
    loadComponent: () => import('./pages/software/software').then((m) => m.SoftwarePage),
  },
  {
    path: 'hardware',
    loadComponent: () => import('./pages/hardware/hardware').then((m) => m.HardwarePage),
  },
  {
    path: '**',
    redirectTo: '',
  },
];
