import { Routes } from '@angular/router';
import { AuthComponent } from './features/auth/auth';
import { UiShowcaseComponent } from './features/ui-showcase/ui-showcase';

export const routes: Routes = [
  {
    path: '',
    redirectTo: '/ui',
    pathMatch: 'full',
  },
  {
    path: 'auth',
    component: AuthComponent,
  },
  {
    path: 'ui',
    component: UiShowcaseComponent,
  },
];
