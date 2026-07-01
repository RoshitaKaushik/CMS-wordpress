import { Route } from '@angular/router';
import { roleGuard } from './core/guards/role.guard';

export const appRoutes: Route[] = [
  {
    path: 'login',
    loadComponent: () => import('./auth/login/login.component').then(m => m.LoginComponent)
  },
  {
    path: '',
    loadComponent: () => import('./layout/main-layout/main-layout.component').then(m => m.MainLayoutComponent),
    children: [
      {
        path: 'dashboard',
        loadComponent: () => import('./pages/dashboard/dashboard.component').then(m => m.DashboardComponent)
      },
      {
        path: 'media',
        loadComponent: () => import('./pages/media/media.component').then(m => m.MediaLibraryComponent)
      },
      {
        path: 'pages',
        loadComponent: () => import('./pages/page-list/page-list.component').then(m => m.PageListComponent),
        canActivate: [roleGuard(['admin', 'editor'])]
      },
      {
        path: 'pages/:id/edit',
        loadComponent: () => import('./pages/page-builder/page-builder.component').then(m => m.PageBuilderComponent),
        canActivate: [roleGuard(['admin', 'editor'])]
      },
      {
        path: 'themes',
        loadComponent: () => import('./pages/theme-manager/theme-manager.component').then(m => m.ThemeManagerComponent),
        canActivate: [roleGuard(['admin'])]
      },
      {
        path: '',
        redirectTo: 'dashboard',
        pathMatch: 'full'
      }
    ]
  },
  {
    path: '**',
    redirectTo: 'dashboard'
  }
];
