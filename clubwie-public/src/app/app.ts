import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { MEMBER_APP_URL } from './config';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  template: `
  <header class="topbar">
    <div class="wrap nav">
      <a class="brand" routerLink="/">
        <img src="ieee-wie-logo.png" alt="IEEE WIE logo">
        <span>
          <span class="brand-name">IEEE WIE</span>
          <small>Faculty of Sciences of Bizerte</small>
        </span>
      </a>
      <nav class="nav-links">
        <a routerLink="/" routerLinkActive="active" [routerLinkActiveOptions]="{exact:true}">Home</a>
        <a routerLink="/events" routerLinkActive="active">Events</a>
        <a routerLink="/actualities" routerLinkActive="active">Actualities</a>
        <a routerLink="/contact" routerLinkActive="active">Bureau</a>
        <a [href]="memberApp" class="btn soft small" style="text-decoration:none">Member space</a>
        <a routerLink="/join" class="btn small" style="text-decoration:none">Join us</a>
      </nav>
    </div>
  </header>

  <router-outlet />

  <footer class="footer">
    <div class="wrap footer-inner">
      <div>
        <div class="brand" style="margin-bottom:.6rem">
          <img src="ieee-wie-logo.png" alt="IEEE WIE logo" style="width:42px;height:42px">
          <span><span class="brand-name">IEEE WIE Bizerte</span><small>Women in Engineering Student Affinity Group</small></span>
        </div>
        <p style="max-width:520px;line-height:1.7;margin:0">Empowering women in engineering and technology through learning, leadership, and a supportive community.</p>
      </div>
      <div>
        <p style="margin:0 0 .6rem;font-weight:800;color:var(--purple)">Explore</p>
        <div class="small-links">
          <a routerLink="/events">Events</a>
          <a routerLink="/actualities">Actualities</a>
          <a routerLink="/contact">Bureau contact</a>
          <a routerLink="/join">Join</a>
        </div>
      </div>
    </div>
    <div class="wrap" style="margin-top:1rem;font-size:.85rem">© 2026 IEEE WIE — Faculty of Sciences of Bizerte. Made with love for the community.</div>
  </footer>
  `
})
export class App {
  memberApp = MEMBER_APP_URL;
}
