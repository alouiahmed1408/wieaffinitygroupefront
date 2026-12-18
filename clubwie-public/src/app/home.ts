import { Component, OnInit, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { DatePipe } from '@angular/common';
import { Api, EventItem, Actuality } from './api';
import { MEMBER_APP_URL } from './config';

@Component({
  selector: 'app-home',
  imports: [RouterLink, DatePipe],
  template: `
  <main>
    <section class="hero">
      <div class="wrap hero-grid">
        <div>
          <span class="kicker">✦ empower • inspire • engineer</span>
          <h1>Building a future where <span class="accent">every woman</span> leads in tech.</h1>
          <p class="lead">IEEE Women in Engineering at the Faculty of Sciences of Bizerte is a community of curious minds, bold builders, and future leaders. We learn together, create together, and make space for every voice.</p>
          <div class="hero-actions">
            <a routerLink="/join" class="btn">Join the club ♡</a>
            <a routerLink="/events" class="btn ghost">See events</a>
            <a [href]="memberApp" class="btn soft">Member space</a>
          </div>
          <div style="display:flex;gap:.6rem;flex-wrap:wrap;margin-top:1.4rem">
            <span class="sticker">🌸 safe & supportive</span>
            <span class="sticker" style="background:#f2f7ff;border-color:#d6e8fb">💻 tech & innovation</span>
            <span class="sticker" style="background:#f6f1ff;border-color:#ddd0f3">🚀 leadership</span>
          </div>
        </div>
        <div class="hero-card">
          <div class="window-bar">
            <span class="dot p"></span><span class="dot l"></span><span class="dot b"></span>
            <span class="window-title">welcome_to_wie.exe</span>
          </div>
          <div class="mascot-wrap">
            <img src="ieee-wie-logo.png" alt="IEEE WIE logo">
          </div>
          <span class="floaty a">✨ you belong here</span>
          <span class="floaty b">est. WIE FSB</span>
        </div>
      </div>
    </section>

    <section class="section">
      <div class="wrap">
        <div class="section-head">
          <div>
            <span class="kicker">💜 who we are</span>
            <h2>More than a club. A place to grow.</h2>
            <p>We create opportunities to learn, lead, and connect — in workshops, projects, and real community moments.</p>
          </div>
        </div>
        <div class="grid-3">
          <div class="card window">
            <div class="win-head"><span class="dot p"></span><span class="dot l"></span><span class="dot b"></span><span class="window-title">mission.txt</span></div>
            <div class="win-body">
              <div class="icon-bubble">🎯</div>
              <h3>Our mission</h3>
              <p>Inspire, engage, and advance women in engineering and technology while building confidence and real skills.</p>
            </div>
          </div>
          <div class="card window">
            <div class="win-head"><span class="dot p"></span><span class="dot l"></span><span class="dot b"></span><span class="window-title">community.txt</span></div>
            <div class="win-body">
              <div class="icon-bubble" style="background:#ffeef5;border-color:#f2d6e4">🤝</div>
              <h3>Our community</h3>
              <p>A warm, supportive network where every idea matters and every member can find their place.</p>
            </div>
          </div>
          <div class="card window">
            <div class="win-head"><span class="dot p"></span><span class="dot l"></span><span class="dot b"></span><span class="window-title">impact.txt</span></div>
            <div class="win-body">
              <div class="icon-bubble" style="background:#ebf6ff;border-color:#d7e9f8">⚡</div>
              <h3>Our impact</h3>
              <p>Workshops, events, projects, and initiatives that turn curiosity into action and ambition into impact.</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="section" style="padding-top:.5rem">
      <div class="wrap">
        <div class="section-head">
          <div>
            <span class="kicker">📅 what's happening</span>
            <h2>Upcoming events</h2>
            <p>Workshops, talks, and moments to learn and connect. Register with your member email.</p>
          </div>
          <a routerLink="/events" class="btn ghost small">All events →</a>
        </div>
        @if (loadingEvents()) { <div class="notice">Loading events...</div> }
        @if (eventsError()) { <div class="error">{{ eventsError() }}</div> }
        @if (!loadingEvents() && !eventsError() && events().length === 0) {
          <div class="notice">No events scheduled yet — stay tuned! Follow our actualities for updates.</div>
        }
        <div class="grid-3">
          @for (e of events().slice(0,3); track e.id) {
            <article class="event-card">
              @if (e.posterImage) {
                <img class="event-poster" [src]="'data:image/*;base64,' + e.posterImage" [alt]="e.title">
              } @else {
                <div class="event-poster" style="display:grid;place-items:center;font-size:2.4rem">🎀</div>
              }
              <div class="event-body">
                <div class="event-date">{{ e.date | date:'EEE, d MMM y • HH:mm' }}</div>
                <h3>{{ e.title }}</h3>
                <p>{{ e.description || 'Join us for this WIE moment.' }}</p>
                <div class="meta">
                  @if (e.location) { <span>📍 {{ e.location }}</span> }
                  @if (e.format) { <span class="tag">{{ e.format }}</span> }
                </div>
                <div class="event-footer">
                  <a routerLink="/events" class="btn small soft">View & register</a>
                </div>
              </div>
            </article>
          }
        </div>
      </div>
    </section>

    <section class="section" style="padding-top:.5rem">
      <div class="wrap">
        <div class="section-head">
          <div>
            <span class="kicker">📰 actualities</span>
            <h2>News & highlights</h2>
            <p>What we've been up to, what we're proud of, and what's coming next.</p>
          </div>
          <a routerLink="/actualities" class="btn ghost small">All actualities →</a>
        </div>
        @if (!loadingNews() && actualities().length === 0) {
          <div class="notice">No actualities published yet. The admin can add them from the admin dashboard.</div>
        }
        <div class="grid-3">
          @for (a of actualities().slice(0,3); track a.id) {
            <article class="card">
              @if (a.category) { <span class="tag" style="margin-bottom:.7rem">{{ a.category }}</span> }
              <h3 style="margin-top:.2rem">{{ a.title }}</h3>
              <p>{{ (a.content || '').slice(0, 140) }}{{ (a.content || '').length > 140 ? '…' : '' }}</p>
              @if (a.publishedAt) { <p class="meta" style="margin-top:.8rem">🗓 {{ a.publishedAt | date:'d MMM y' }}</p> }
            </article>
          }
        </div>
      </div>
    </section>

    <section class="section" style="padding-top:.5rem">
      <div class="wrap">
        <div class="panel" style="background:linear-gradient(135deg,#fff0f7,#f4efff 50%,#edf7ff);padding:2rem;display:flex;justify-content:space-between;gap:1.5rem;align-items:center;flex-wrap:wrap">
          <div>
            <span class="kicker">💌 the bureau</span>
            <h2 style="margin:.6rem 0 .5rem;font-size:2rem;color:var(--purple-dark)">Have a question? Reach the bureau.</h2>
            <p style="margin:0;color:var(--muted);line-height:1.7;max-width:620px">Our roles change every year, so the best way to reach the right person is through our contact page. We're happy to help.</p>
          </div>
          <div style="display:flex;gap:.7rem;flex-wrap:wrap">
            <a routerLink="/contact" class="btn">Contact the bureau</a>
            <a routerLink="/join" class="btn ghost">Join WIE</a>
          </div>
        </div>
      </div>
    </section>
  </main>
  `
})
export class Home implements OnInit {
  memberApp = MEMBER_APP_URL;
  events = signal<EventItem[]>([]);
  actualities = signal<Actuality[]>([]);
  loadingEvents = signal(true);
  loadingNews = signal(true);
  eventsError = signal('');

  constructor(private api: Api) {}

  ngOnInit() {
    this.api.events().subscribe({
      next: (list) => { this.events.set(list); this.loadingEvents.set(false); },
      error: () => { this.eventsError.set('Could not load events. Is the backend running?'); this.loadingEvents.set(false); }
    });
    this.api.actualities().subscribe({
      next: (list) => { this.actualities.set(list); this.loadingNews.set(false); },
      error: () => { this.loadingNews.set(false); }
    });
  }
}
