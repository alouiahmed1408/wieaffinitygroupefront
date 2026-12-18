import { Component, OnInit, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { DatePipe } from '@angular/common';
import { Router } from '@angular/router';
import { Api, Member, EventItem, Actuality, errorText } from './api';

type Tab = 'home' | 'events' | 'mine' | 'actualities' | 'profile' | 'bureau';

@Component({
  selector: 'app-member-home',
  imports: [FormsModule, DatePipe],
  template: `
  <div class="layout">
    <aside class="side">
      <div class="side-brand">
        <img src="ieee-wie-logo.png" alt="WIE logo">
        <div><b>WIE Members</b><span>Student Branch</span></div>
      </div>
      <nav class="side-nav">
        <button [class.active]="tab()==='home'" (click)="tab.set('home')">🏠 Home</button>
        <button [class.active]="tab()==='events'" (click)="tab.set('events')">📅 Events</button>
        <button [class.active]="tab()==='mine'" (click)="tab.set('mine'); loadMine()">🎟️ My registrations</button>
        <button [class.active]="tab()==='actualities'" (click)="tab.set('actualities')">📰 Actualities</button>
        <button [class.active]="tab()==='profile'" (click)="tab.set('profile')">👤 My profile</button>
        <button [class.active]="tab()==='bureau'" (click)="tab.set('bureau')">💌 Bureau</button>
      </nav>
      <div style="margin-top:1.5rem;padding:1rem;background:#fff;border:2px dashed #eadced;border-radius:1rem">
        <div style="font-size:.78rem;color:var(--muted);font-weight:700;margin-bottom:.25rem">Signed in as</div>
        <div style="font-weight:800;color:var(--purple);word-break:break-word">{{ api.email() }}</div>
        <div style="margin-top:.4rem"><span class="pill">{{ profile()?.role || 'MEMBER' }}</span></div>
        <button class="btn ghost small" style="margin-top:.8rem;width:100%;justify-content:center" (click)="logout()">Log out</button>
      </div>
    </aside>

    <main class="main">
      @if (error()) { <div class="error" style="margin-bottom:1rem">{{ error() }}</div> }
      @if (success()) { <div class="success" style="margin-bottom:1rem">{{ success() }}</div> }

      @if (tab() === 'home') {
        <h1 class="page-title">Hi {{ profile()?.prenom || 'there' }} 💜</h1>
        <p class="page-sub">Welcome to your member space. Here you can see your events, actualities, and profile.</p>
        <div class="stats">
          <div class="stat"><div class="label">My registrations</div><div class="value">{{ mine().length }}</div></div>
          <div class="stat"><div class="label">Events available</div><div class="value">{{ events().length }}</div></div>
          <div class="stat"><div class="label">Actualities</div><div class="value">{{ actualities().length }}</div></div>
          <div class="stat"><div class="label">My role</div><div class="value" style="font-size:1.1rem;padding-top:.6rem">{{ profile()?.role || 'MEMBER' }}</div></div>
        </div>
        <div class="grid-2">
          <div class="panel">
            <h3 style="margin-top:0">Your next events</h3>
            @for (e of upcoming().slice(0,3); track e.id) {
              <div style="padding:.7rem 0;border-bottom:1px dashed #efe2f2">
                <strong style="color:var(--purple-dark)">{{ e.title }}</strong>
                <div class="meta">{{ e.date | date:'EEE, d MMM y • HH:mm' }} @if (e.location) { · {{ e.location }} }</div>
              </div>
            }
            @if (upcoming().length === 0) { <p class="meta">No upcoming events right now.</p> }
            <button class="btn soft small" style="margin-top:1rem" (click)="tab.set('events')">Browse all events</button>
          </div>
          <div class="panel">
            <h3 style="margin-top:0">Latest actualities</h3>
            @for (a of actualities().slice(0,3); track a.id) {
              <div style="padding:.7rem 0;border-bottom:1px dashed #efe2f2">
                <strong style="color:var(--purple-dark)">{{ a.title }}</strong>
                @if (a.publishedAt) { <div class="meta">{{ a.publishedAt | date:'d MMM y' }}</div> }
              </div>
            }
            @if (actualities().length === 0) { <p class="meta">No actualities yet.</p> }
            <button class="btn soft small" style="margin-top:1rem" (click)="tab.set('actualities')">See all actualities</button>
          </div>
        </div>
      }

      @if (tab() === 'events') {
        <div class="toolbar">
          <div><h1 class="page-title">Events</h1><p class="page-sub" style="margin-bottom:0">Register for events with one click.</p></div>
        </div>
        <div class="grid-3">
          @for (e of events(); track e.id) {
            <article class="event-card">
              <div class="event-body">
                <div class="event-date">{{ e.date | date:'EEE, d MMM y • HH:mm' }}</div>
                <h3>{{ e.title }}</h3>
                <p>{{ e.description || 'Join us!' }}</p>
                <div class="meta">
                  @if (e.location) { <span>📍 {{ e.location }}</span> }
                  @if (e.format) { <span class="tag">{{ e.format }}</span> }
                  <span>👥 {{ e.attendeeCount || 0 }} registered</span>
                </div>
                <div class="event-footer">
                  @if (isRegistered(e) || isMine(e)) {
                    <button class="btn ghost small" (click)="unregister(e)">Cancel registration</button>
                  } @else if (isClosed(e)) {
                    <span class="help">Registration closed</span>
                  } @else {
                    <button class="btn small" (click)="register(e)">Register</button>
                  }
                </div>
              </div>
            </article>
          }
          @if (events().length === 0) { <div class="notice">No events yet.</div> }
        </div>
      }

      @if (tab() === 'mine') {
        <div class="toolbar">
          <div><h1 class="page-title">My registrations</h1><p class="page-sub" style="margin-bottom:0">Everything you've signed up for.</p></div>
        </div>
        @if (mine().length === 0) { <div class="notice">You haven't registered for any event yet.</div> }
        <div class="grid-2">
          @for (e of mine(); track e.id) {
            <article class="card">
              <div class="event-date">{{ e.date | date:'EEE, d MMM y • HH:mm' }}</div>
              <h3>{{ e.title }}</h3>
              <p>{{ e.description }}</p>
              <div class="meta">@if (e.location) { <span>📍 {{ e.location }}</span> }</div>
              <div class="actions" style="margin-top:1rem">
                <button class="btn danger small" (click)="unregister(e)">Cancel registration</button>
              </div>
            </article>
          }
        </div>
      }

      @if (tab() === 'actualities') {
        <div class="toolbar">
          <div><h1 class="page-title">Actualities</h1><p class="page-sub" style="margin-bottom:0">Club news and highlights.</p></div>
        </div>
        <div class="grid-2">
          @for (a of actualities(); track a.id) {
            <article class="card window">
              <div class="win-head"><span class="dot p"></span><span class="dot l"></span><span class="dot b"></span><span class="window-title">{{ a.category || 'actuality' }}.log</span></div>
              <div class="win-body">
                @if (a.category) { <span class="tag">{{ a.category }}</span> }
                <h3 style="margin:.6rem 0 .3rem">{{ a.title }}</h3>
                @if (a.publishedAt) { <div class="meta">{{ a.publishedAt | date:'d MMMM y' }}</div> }
                <p style="margin-top:.8rem;white-space:pre-line">{{ a.content }}</p>
              </div>
            </article>
          }
          @if (actualities().length === 0) { <div class="notice">No actualities yet.</div> }
        </div>
      }

      @if (tab() === 'profile') {
        <h1 class="page-title">My profile</h1>
        <p class="page-sub">Update your personal information. Your role is managed by the admin and cannot be changed here.</p>
        <div class="split">
          <div class="panel">
            <form class="form" (ngSubmit)="saveProfile()">
              <div class="form-row">
                <div class="field"><label>First name</label><input name="prenom" [(ngModel)]="profileForm.prenom" required></div>
                <div class="field"><label>Last name</label><input name="nom" [(ngModel)]="profileForm.nom" required></div>
              </div>
              <div class="field"><label>Email</label><input name="email" type="email" [(ngModel)]="profileForm.email" required></div>
              <div class="field"><label>LinkedIn</label><input name="linkedin" [(ngModel)]="profileForm.linkedin"></div>
              <div class="field"><label>New password (optional)</label><input name="password" type="password" [(ngModel)]="profileForm.password" minlength="8" placeholder="Leave blank to keep your password"></div>
              <button class="btn small" type="submit" [disabled]="saving()">{{ saving() ? 'Saving...' : 'Save changes' }}</button>
            </form>
          </div>
          <div class="panel">
            <h3 style="margin-top:0">Account details</h3>
            <div style="display:grid;gap:.7rem">
              <div class="notice"><strong>Club role:</strong> {{ profile()?.role || 'MEMBER' }}</div>
              <div class="notice">Your role can change each mandate year. The admin updates it in the admin dashboard.</div>
            </div>
          </div>
        </div>
      }

      @if (tab() === 'bureau') {
        <h1 class="page-title">Bureau & contact</h1>
        <p class="page-sub">The bureau changes every year. Contact the current team for anything you need.</p>
        <div class="grid-2">
          <div class="panel">
            <h3 style="margin-top:0">Reach the bureau</h3>
            <div class="notice">
              <p style="margin:0 0 .5rem"><strong>📧 Email:</strong> ieee.wie.fsb&#64;gmail.com</p>
              <p style="margin:0 0 .5rem"><strong>📍 Location:</strong> Faculty of Sciences of Bizerte</p>
              <p style="margin:0"><strong>🏫 Affiliation:</strong> IEEE WIE Student Affinity Group</p>
            </div>
          </div>
          <div class="panel">
            <h3 style="margin-top:0">Roles by mandate year</h3>
            <div style="display:grid;gap:.5rem">
              <div class="pill" style="display:block;padding:.7rem .9rem">President</div>
              <div class="pill" style="display:block;padding:.7rem .9rem">Vice President</div>
              <div class="pill" style="display:block;padding:.7rem .9rem">Secretary</div>
              <div class="pill" style="display:block;padding:.7rem .9rem">Treasurer</div>
              <div class="pill" style="display:block;padding:.7rem .9rem">Board / Members</div>
            </div>
            <p class="help" style="margin-top:.8rem">Your profile shows your current role. Ask the bureau if you need details about who holds each role this year.</p>
          </div>
        </div>
      }
    </main>
  </div>
  `
})
export class MemberHome implements OnInit {
  tab = signal<Tab>('home');
  error = signal('');
  success = signal('');
  saving = signal(false);
  profile = signal<Member | null>(null);
  profileForm: any = { nom:'', prenom:'', email:'', linkedin:'', password:'' };
  events = signal<EventItem[]>([]);
  mine = signal<EventItem[]>([]);
  actualities = signal<Actuality[]>([]);

  constructor(public api: Api, private router: Router) {}

  ngOnInit() {
    if (!this.api.isLoggedIn()) { this.router.navigateByUrl('/'); return; }
    const p = this.api.profile();
    if (p) { this.profile.set(p); this.profileForm = { nom:p.nom, prenom:p.prenom, email:p.email, linkedin:p.linkedin||'', password:'' }; }
    this.api.me().subscribe({ next: p => { this.profile.set(p); this.api.profile.set(p); this.profileForm = { nom:p.nom, prenom:p.prenom, email:p.email, linkedin:p.linkedin||'', password:'' }; }, error: e => this.toastErr(e) });
    this.api.events().subscribe({ next: v => this.events.set(v), error: e => this.toastErr(e) });
    this.api.actualities().subscribe({ next: v => this.actualities.set(v), error: e => this.toastErr(e) });
    this.loadMine();
  }

  logout() { this.api.logout(); this.router.navigateByUrl('/'); }
  private toastOk(m: string) { this.success.set(m); this.error.set(''); setTimeout(() => this.success.set(''), 3500); }
  private toastErr(e: any) { this.error.set(errorText(e)); this.success.set(''); if (e?.status === 401) this.logout(); }

  upcoming() { return this.events().filter(e => new Date(e.date) >= new Date()); }
  isClosed(e: EventItem) { const d = e.registrationDeadline || e.date; return d ? new Date(d) < new Date() : false; }
  isMine(e: EventItem) { return this.mine().some(m => m.id === e.id); }
  isRegistered(e: EventItem) { return false; }

  loadMine() { this.api.myEvents().subscribe({ next: v => this.mine.set(v), error: e => this.toastErr(e) }); }

  register(e: EventItem) {
    this.api.register(e.id!).subscribe({ next: () => { this.toastOk('You are registered!'); this.loadMine(); this.reloadEvents(); }, error: e => this.toastErr(e) });
  }
  unregister(e: EventItem) {
    if (!confirm(`Cancel your registration for "${e.title}"?`)) return;
    this.api.unregister(e.id!).subscribe({ next: () => { this.toastOk('Registration cancelled.'); this.loadMine(); this.reloadEvents(); }, error: e => this.toastErr(e) });
  }
  private reloadEvents() { this.api.events().subscribe({ next: v => this.events.set(v), error: () => {} }); }

  saveProfile() {
    this.error.set('');
    if (this.profileForm.password && this.profileForm.password.length < 8) { this.error.set('Password must be at least 8 characters.'); return; }
    this.saving.set(true);
    const body: any = { nom: this.profileForm.nom, prenom: this.profileForm.prenom, email: this.profileForm.email, linkedin: this.profileForm.linkedin };
    if (this.profileForm.password) body.password = this.profileForm.password;
    this.api.updateMe(body).subscribe({
      next: p => {
        this.profile.set(p); this.api.profile.set(p); this.api.email.set(p.email); sessionStorage.setItem('member_email', p.email);
        this.profileForm.password = ''; this.saving.set(false); this.toastOk('Profile updated.');
      },
      error: e => { this.toastErr(e); this.saving.set(false); }
    });
  }
}
