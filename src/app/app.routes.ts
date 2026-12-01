import { Routes } from '@angular/router';
import { adminGuard } from './core/guards/admin.guard';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./pages/landing/landing').then((m) => m.LandingPage),
  },
  {
    path: 'menu',
    loadComponent: () => import('./pages/shop-home/shop-home').then((m) => m.ShopHomePage),
  },
  {
    path: 'drinks',
    loadComponent: () => import('./pages/catalog/catalog-route').then((m) => m.CatalogRoute),
    data: { kind: 'drinks' },
  },
  {
    path: 'bakeries',
    loadComponent: () => import('./pages/catalog/catalog-route').then((m) => m.CatalogRoute),
    data: { kind: 'bakeries' },
  },
  {
    path: 'ice-cream',
    loadComponent: () => import('./pages/catalog/catalog-route').then((m) => m.CatalogRoute),
    data: { kind: 'ice-cream' },
  },
  {
    path: 'box',
    loadComponent: () => import('./pages/box/box').then((m) => m.BoxPage),
  },
  {
    path: 'login',
    loadComponent: () => import('./pages/login/login').then((m) => m.LoginPage),
  },
  {
    path: 'signup',
    loadComponent: () => import('./pages/signup/signup').then((m) => m.SignupPage),
  },
  {
    path: 'admin/orders',
    canActivate: [adminGuard],
    loadComponent: () => import('./pages/admin-orders/admin-orders').then((m) => m.AdminOrdersPage),
  },
  { path: '**', redirectTo: '' },
];
