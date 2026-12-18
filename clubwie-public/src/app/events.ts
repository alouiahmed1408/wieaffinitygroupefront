import { Component, OnInit, signal } from '@angular/core';
import { DatePipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { Api, EventItem, errorText } from './api';

@Component({
  selector: 'app-events',
  imports: [DatePipe, FormsModule, RouterLink],
  template: `
  <main class="section">
    <div class="wrap">
      <div class="section-head">
        <div>
          <span class="kicker">📅 events</span>
          <h2>Events & workshops</h2>
          <p>Discover what's coming up. To register, enter the email you used when you joined WIE.</p>
        </div>
      </div>

      @if (loading()) { <div class="notice">Loading events...</div> }
      @if (error()) { <div class="error">{{ error() }}</div> }
      @if (!loading() && !error() && events().length === 0) {
        <div class="notice">No events yet. Check back soon!</div>
      }

      <div class="grid-2">
        @for (e of events(); track e.id) {
          <article class="event-card">
            @if (e.posterImage) {
              <img class="event-poster" [src]="'data:image/*;base64,' + e.posterImage" [alt]="e.title">
            } @else {
              <div class="event-poster" style="display:grid;place-items:center;font-size:2.8rem">🗓️</div>
            }
            <div class="event-body">
              <div style="display:flex;gap:.5rem;flex-wrap:wrap;align-items:center">
                <span class="event-date">{{ e.date | date:'EEE, d MMM y • HH:mm' }}</span>
                @if (e.format) { <span class="tag">{{ e.format }}</span> }
              </div>
              <h3>{{ e.title }}</h3>
              <p>{{ e.description || 'No description provided.' }}</p>
              <div class="meta">
                @if (e.location) { <span>📍 {{ e.location }}</span> }
                <span>👥 {{ e.attendeeCount || 0 }} registered</span>
                @if (e.registrationDeadline) { <span>⏳ deadline: {{ e.registrationDeadline | date:'d MMM y, HH:mm' }}</span> }
              </div>

              <div class="event-footer" style="flex-direction:column;align-items:stretch">
                @if (isClosed(e)) {
                  <div class="notice" style="padding:.7rem .9rem">Registration is closed for this event.</div>
                } @else {
                  <label style="font-weight:700;font-size:.85rem;color:#5a3f66">Register with your member email</label>
                  <div style="display:flex;gap:.6rem;flex-wrap:wrap">
                    <input style="flex:1;min-width:180px;padding:.8rem 1rem;border-radius:.9rem;border:2px solid #e6d8ec;background:#fffafc"
                      type="email" [ngModel]="emails()[e.id!]" (ngModelChange)="setEmail(e.id!, $event)" placeholder="you@example.com">
                    <button class="btn small" (click)="register(e)" [disabled]="busyId() === e.id">
                      {{ busyId() === e.id ? 'Registering...' : 'Register' }}
                    </button>
                  </div>
                  <p class="help" style="margin:0">Not a member yet? <a routerLink="/join" style="color:var(--purple);font-weight:800">Join WIE first</a>.</p>
                }
                @if (msg()[e.id!]) {
                  <div [class]="msg()[e.id!].ok ? 'success' : 'error'">{{ msg()[e.id!].text }}</div>
                }
              </div>
            </div>
          </article>
        }
      </div>
    </div>
  </main>
  `
})
export class Events implements OnInit {
  events = signal<EventItem[]>([]);
  loading = signal(true);
  error = signal('');
  busyId = signal<number | null>(null);
  emails = signal<Record<number, string>>({});
  msg = signal<Record<number, { ok: boolean; text: string }>>({});

  constructor(private api: Api) {}

  ngOnInit() { this.load(); }

  load() {
    this.loading.set(true);
    this.api.events().subscribe({
      next: (list) => { this.events.set(list); this.loading.set(false); },
      error: (err) => { this.error.set(errorText(err)); this.loading.set(false); }
    });
  }

  setEmail(id: number, value: string) {
    this.emails.set({ ...this.emails(), [id]: value });
  }

  isClosed(e: EventItem): boolean {
    const deadline = e.registrationDeadline || e.date;
    return deadline ? new Date(deadline) < new Date() : false;
  }

  register(e: EventItem) {
    const email = (this.emails()[e.id!] || '').trim().toLowerCase();
    if (!email) { this.setMsg(e.id!, false, 'Please enter your member email.'); return; }
    this.busyId.set(e.id!);
    this.api.register(e.id!, email).subscribe({
      next: () => {
        this.setMsg(e.id!, true, 'You are registered! See you there 💜');
        this.busyId.set(null);
        this.load();
      },
      error: (err) => { this.setMsg(e.id!, false, errorText(err)); this.busyId.set(null); }
    });
  }

  private setMsg(id: number, ok: boolean, text: string) {
    this.msg.set({ ...this.msg(), [id]: { ok, text } });
  }
}
