import { Routes } from '@angular/router';
import {HomeScreenComponent} from './pages/home-screen/home-screen.component';
import {PostClient2Component} from './pages/client/post-client-2/post-client-2.component';

export const routes: Routes = [
  { path: '', component: HomeScreenComponent },

  {
    path: 'post_s_1',
    loadComponent: () =>
      import('./pages/server/post-service-1/post-service-1.component')
        .then(m => m.PostService1Component)
  },

  {
    path: 'post_c_1',
    loadComponent: () =>
      import('./pages/client/post-client-1/post-client-1.component')
        .then(m => m.PostClient1Component)
  },

  {
    path: 'post_c_2',
    loadComponent: () =>
      import('./pages/client/post-client-2/post-client-2.component')
        .then(m => m.PostClient2Component)
  },

  {
    path: 'post_c_3',
    loadComponent: () =>
      import('./pages/client/post-client-3/post-client-3.component')
        .then(m => m.PostClient3Component)
  }
];
