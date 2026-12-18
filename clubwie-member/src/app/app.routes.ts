import { Routes } from '@angular/router';
import { Login } from './login';
import { MemberHome } from './member-home';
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
  { path: 'dashboard', component: MemberHome, canActivate: [authGuard] },
  { path: '**', redirectTo: '' }
];
