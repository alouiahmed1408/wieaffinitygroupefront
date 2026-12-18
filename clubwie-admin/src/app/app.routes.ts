import { Routes } from '@angular/router';
import { Login } from './login';
import { Dashboard } from './dashboard';
import { inject } from '@angular/core';
import { Api } from './api';
import { Router } from '@angular/router';

const authGuard = () => {
  const api = inject(Api);
  const router = inject(Router);
  return api.isLoggedIn() ? true : router.parseUrl('/');
};

export const routes: Routes = [
  { path: '', component: Login },
  { path: 'dashboard', component: Dashboard, canActivate: [authGuard] },
  { path: '**', redirectTo: '' }
];
