import { Component } from '@angular/core';

@Component({
  selector: 'app-contact',
  template: `
  <main class="section">
    <div class="wrap">
      <div class="section-head">
        <div>
          <span class="kicker">💌 bureau & contact</span>
          <h2>Get in touch with the WIE bureau</h2>
          <p>The IEEE WIE FSB bureau changes every year. This page is the right place to find how to reach the current team.</p>
        </div>
      </div>

      <div class="grid-2">
        <div class="card window">
          <div class="win-head"><span class="dot p"></span><span class="dot l"></span><span class="dot b"></span><span class="window-title">contact_card.txt</span></div>
          <div class="win-body">
            <div class="icon-bubble">📬</div>
            <h3>Contact the bureau</h3>
            <p style="margin-bottom:1rem">For partnerships, questions, membership, or event information, reach out to us:</p>

            <div class="notice" style="margin-bottom:1rem">
              <p style="margin:0 0 .6rem"><strong>📧 Email:</strong> <span style="color:var(--purple)">ieee.wie.fsb&#64;gmail.com</span></p>
              <p style="margin:0 0 .6rem"><strong>📍 Location:</strong> Faculty of Sciences of Bizerte, Tunisia</p>
              <p style="margin:0"><strong>🏫 Affiliation:</strong> IEEE Women in Engineering — Student Affinity Group</p>
            </div>

            <p class="help">Tip: update this email/social links in the source to match the current bureau's official contact.</p>
          </div>
        </div>

        <div class="card window">
          <div class="win-head"><span class="dot p"></span><span class="dot l"></span><span class="dot b"></span><span class="window-title">bureau_roles.txt</span></div>
          <div class="win-body">
            <div class="icon-bubble" style="background:#ffeef5;border-color:#f2d6e4">🌷</div>
            <h3>The bureau</h3>
            <p style="margin-bottom:1rem">Our bureau roles are assigned for each mandate year. The team evolves, but the mission stays the same: empower, inspire, and support women in engineering.</p>

            <div style="display:grid;gap:.6rem">
              <div class="panel" style="padding:.8rem 1rem"><strong style="color:var(--purple)">President</strong><div class="meta">Leads the vision and represents WIE FSB.</div></div>
              <div class="panel" style="padding:.8rem 1rem"><strong style="color:var(--purple)">Vice President</strong><div class="meta">Supports coordination and internal operations.</div></div>
              <div class="panel" style="padding:.8rem 1rem"><strong style="color:var(--purple)">Secretary</strong><div class="meta">Handles communication and organization.</div></div>
              <div class="panel" style="padding:.8rem 1rem"><strong style="color:var(--purple)">Treasurer</strong><div class="meta">Manages budget and financial tracking.</div></div>
              <div class="panel" style="padding:.8rem 1rem"><strong style="color:var(--purple)">Board / Members</strong><div class="meta">The people who make every activity happen.</div></div>
            </div>

            <p class="help" style="margin-top:1rem">Roles are updated by the admin each year in the admin dashboard. For the current holder of a role, contact the bureau email above.</p>
          </div>
        </div>
      </div>

      <div class="panel" style="margin-top:1.2rem;background:linear-gradient(135deg,#fff7fb,#f3efff)">
        <h3 style="margin-top:0">Want to collaborate?</h3>
        <p style="margin-bottom:0">Whether you're a student, a speaker, a sponsor, or another club — we'd love to hear from you. Send us a message and the current bureau will get back to you.</p>
      </div>
    </div>
  </main>
  `
})
export class Contact {}
