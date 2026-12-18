import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { Api, errorText } from './api';

@Component({
  selector: 'app-login',
  imports: [FormsModule],
  template: `
  <main class="auth-wrap">
    <div class="auth-card">
      <div class="top-icon"><img src="ieee-wie-logo.png" alt="WIE logo"></div>
      <span class="kicker" style="display:table;margin:0 auto 1rem">💜 members space</span>
      <h1>Welcome back</h1>
      <p class="sub">Log in with the email and password you used to join WIE.</p>

      <form class="form" (ngSubmit)="submit()">
        <div class="field">
          <label for="email">Member email</label>
          <input id="email" name="email" type="email" [(ngModel)]="email" required placeholder="you@example.com">
        </div>
        <div class="field">
          <label for="password">Password</label>
          <input id="password" name="password" type="password" [(ngModel)]="password" required placeholder="Your password">
        </div>
        @if (error()) { <div class="error">{{ error() }}</div> }
        <button class="btn" type="submit" [disabled]="busy()" style="justify-content:center">
          {{ busy() ? 'Logging in...' : 'Log in' }}
        </button>
      </form>

      <div class="notice" style="margin-top:1rem">
        Not a member yet? Join from the public website, then come back here to log in.
      </div>
    </div>
  </main>
  `
})
export class Login {
  email = '';
  password = '';
  busy = signal(false);
  error = signal('');

  constructor(private api: Api, private router: Router) {
    if (this.api.isLoggedIn()) this.router.navigateByUrl('/dashboard');
  }

  submit() {
    this.error.set('');
    if (!this.email || !this.password) { this.error.set('Please enter your email and password.'); return; }
    this.busy.set(true);
    this.api.login(this.email, this.password).subscribe({
      next: (profile) => {
        this.api.saveSession(this.email, this.password, profile);
        this.busy.set(false);
        this.router.navigateByUrl('/dashboard');
      },
      error: (err) => { this.error.set(errorText(err)); this.busy.set(false); }
    });
  }
}
