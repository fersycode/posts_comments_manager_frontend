import { Routes } from '@angular/router';
import { PostListComponent } from './features/posts/pages/post-list/post-list.component';
import { PostFormComponent } from './features/posts/pages/post-form/post-form.component';
import { PostDetailComponent } from './features/posts/pages/post-detail/post-detail.component';
import { AuthComponent } from './features/auth/components/auth.component';
import { authGuard } from './core/guards/auth.guard';

export const routes: Routes = [
  {
    path: 'auth',
    component: AuthComponent,
  },
  {
    path: '',
    redirectTo: '/posts',
    pathMatch: 'full',
  },
  {
    path: 'posts',
    component: PostListComponent,
  },
  {
    path: 'posts/new',
    component: PostFormComponent,
    canActivate: [authGuard],
  },
  {
    path: 'posts/:id',
    component: PostDetailComponent,
  },
  {
    path: 'posts/:id/edit',
    component: PostFormComponent,
    canActivate: [authGuard],
  },
  {
    path: '**',
    redirectTo: '/posts',
  },
];
