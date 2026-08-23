import { Routes } from '@angular/router';
import { HomeComponent } from './features/home/home';
import { AuthComponent } from './features/auth/auth';
import { UiShowcaseComponent } from './features/ui-showcase/ui-showcase';
import { LifecycleDemoComponent } from './features/lifecycle-demo/lifecycle-demo';

export const routes: Routes = [
  {
    path: '',
    component: HomeComponent,
  },
  {
    path: 'auth',
    component: AuthComponent,
  },
  {
    path: 'ui',
    component: UiShowcaseComponent,
  },
  {
    path: 'lifecycle',
    component: LifecycleDemoComponent,
  },
];
