import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { Api, Member, errorText } from './api';
import { MEMBER_APP_URL } from './config';

@Component({
  selector: 'app-join',
  imports: [FormsModule, RouterLink],
  template: `
  <main class="section">
    <div class="narrow">
      <div class="auth-card" style="margin:0 auto">
        <div class="top-icon"><img src="ieee-wie-logo.png" alt="WIE logo"></div>
        <span class="kicker" style="display:table;margin:0 auto 1rem">🌸 join the community</span>
        <h1>Become a member</h1>
        <p class="sub">Create your member account to register for events and access the member space.</p>

        @if (done()) {
          <div class="success" style="margin-bottom:1rem">
            Your account was created! You can now log in to the member space and register for events.
          </div>
          <div style="display:flex;gap:.7rem;flex-wrap:wrap;justify-content:center">
            <a [href]="memberApp" class="btn">Go to member space</a>
            <a routerLink="/events" class="btn ghost">Browse events</a>
          </div>
        } @else {
          <form class="form" (ngSubmit)="submit()">
            <div class="form-row">
              <div class="field">
                <label for="prenom">First name</label>
                <input id="prenom" name="prenom" [(ngModel)]="form.prenom" required placeholder="Your first name">
              </div>
              <div class="field">
                <label for="nom">Last name</label>
                <input id="nom" name="nom" [(ngModel)]="form.nom" required placeholder="Your last name">
              </div>
            </div>
            <div class="field">
              <label for="email">Email</label>
              <input id="email" name="email" type="email" [(ngModel)]="form.email" required placeholder="you@example.com">
            </div>
            <div class="field">
              <label for="linkedin">LinkedIn (optional)</label>
              <input id="linkedin" name="linkedin" [(ngModel)]="form.linkedin" placeholder="https://linkedin.com/in/...">
            </div>
            <div class="field">
              <label for="password">Password</label>
              <input id="password" name="password" type="password" [(ngModel)]="form.password" required minlength="8" placeholder="At least 8 characters">
            </div>
            @if (error()) { <div class="error">{{ error() }}</div> }
            <button class="btn" type="submit" [disabled]="busy()" style="justify-content:center">
              {{ busy() ? 'Creating account...' : 'Create my account' }}
            </button>
            <p class="help" style="text-align:center;margin:0">Already a member? <a [href]="memberApp" style="color:var(--purple);font-weight:800">Log in here</a>.</p>
          </form>
        }
      </div>
    </div>
  </main>
  `
})
export class Join {
  memberApp = MEMBER_APP_URL;
  form: Member = { nom: '', prenom: '', email: '', password: '', linkedin: '' };
  busy = signal(false);
  done = signal(false);
  error = signal('');

  constructor(private api: Api) {}

  submit() {
    this.error.set('');
    if (!this.form.nom || !this.form.prenom || !this.form.email || !this.form.password) {
      this.error.set('Please fill in all required fields.');
      return;
    }
    if (this.form.password.length < 8) {
      this.error.set('Password must be at least 8 characters.');
      return;
    }
    this.busy.set(true);
    this.api.join({ ...this.form, email: this.form.email.trim().toLowerCase() }).subscribe({
      next: () => { this.done.set(true); this.busy.set(false); },
      error: (err) => { this.error.set(errorText(err)); this.busy.set(false); }
    });
  }
}
