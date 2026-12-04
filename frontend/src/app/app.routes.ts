import { Routes } from '@angular/router';
import { adminGuard } from '@core';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./features/landing/landing').then((m) => m.LandingPage),
  },
  {
    path: 'menu',
    loadComponent: () =>
      import('./features/shop/shop-home').then((m) => m.ShopHomePage),
  },
  {
    path: 'drinks',
    loadComponent: () =>
      import('./features/catalog/catalog-route').then((m) => m.CatalogRoute),
    data: { kind: 'drinks' },
  },
  {
    path: 'bakeries',
    loadComponent: () =>
      import('./features/catalog/catalog-route').then((m) => m.CatalogRoute),
    data: { kind: 'bakeries' },
  },
  {
    path: 'ice-cream',
    loadComponent: () =>
      import('./features/catalog/catalog-route').then((m) => m.CatalogRoute),
    data: { kind: 'ice-cream' },
  },
  {
    path: 'product/:id',
    loadComponent: () =>
      import('./features/catalog/product-detail/product-detail').then((m) => m.ProductDetailPage),
  },
  {
    path: 'box',
    loadComponent: () =>
      import('./features/catalog/box/box').then((m) => m.BoxPage),
  },
  {
    path: 'login',
    loadComponent: () =>
      import('./features/auth/login/login').then((m) => m.LoginPage),
  },
  {
    path: 'signup',
    loadComponent: () =>
      import('./features/auth/signup/signup').then((m) => m.SignupPage),
  },
  {
    path: 'admin/orders',
    canActivate: [adminGuard],
    loadComponent: () =>
      import('./features/admin/orders/admin-orders').then((m) => m.AdminOrdersPage),
  },
  {
    path: 'admin/products',
    canActivate: [adminGuard],
    loadComponent: () =>
      import('./features/admin/products/admin-products').then((m) => m.AdminProductsPage),
  },
  { path: '**', redirectTo: '' },
];
