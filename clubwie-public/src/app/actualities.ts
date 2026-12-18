import { Component, OnInit, signal } from '@angular/core';
import { DatePipe } from '@angular/common';
import { Api, Actuality, errorText } from './api';

@Component({
  selector: 'app-actualities',
  imports: [DatePipe],
  template: `
  <main class="section">
    <div class="wrap">
      <div class="section-head">
        <div>
          <span class="kicker">📰 actualities</span>
          <h2>News & highlights</h2>
          <p>Club news, achievements, announcements, and moments we're proud of.</p>
        </div>
      </div>

      @if (loading()) { <div class="notice">Loading actualities...</div> }
      @if (error()) { <div class="error">{{ error() }}</div> }
      @if (!loading() && !error() && items().length === 0) {
        <div class="notice">No actualities published yet. Check back soon!</div>
      }

      <div class="grid-2">
        @for (a of items(); track a.id) {
          <article class="card window">
            <div class="win-head">
              <span class="dot p"></span><span class="dot l"></span><span class="dot b"></span>
              <span class="window-title">{{ a.category || 'actuality' }}.log</span>
            </div>
            @if (a.image) {
              <img [src]="'data:image/*;base64,' + a.image" [alt]="a.title" style="width:100%;max-height:280px;object-fit:cover;border-bottom:2px solid #ecdced">
            }
            <div class="win-body">
              <div style="display:flex;gap:.5rem;flex-wrap:wrap;align-items:center;margin-bottom:.6rem">
                @if (a.category) { <span class="tag">{{ a.category }}</span> }
                @if (a.publishedAt) { <span class="meta">🗓 {{ a.publishedAt | date:'d MMMM y' }}</span> }
              </div>
              <h3 style="margin-top:0;font-size:1.45rem">{{ a.title }}</h3>
              <p style="white-space:pre-line">{{ a.content }}</p>
            </div>
          </article>
        }
      </div>
    </div>
  </main>
  `
})
export class Actualities implements OnInit {
  items = signal<Actuality[]>([]);
  loading = signal(true);
  error = signal('');
  constructor(private api: Api) {}
  ngOnInit() {
    this.api.actualities().subscribe({
      next: (list) => { this.items.set(list); this.loading.set(false); },
      error: (err) => { this.error.set(errorText(err)); this.loading.set(false); }
    });
  }
}
