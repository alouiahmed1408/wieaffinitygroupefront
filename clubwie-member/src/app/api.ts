import { Injectable, signal } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { API } from './config';

export interface Member { id?: number; nom: string; prenom: string; email: string; role?: string; linkedin?: string; password?: string; }
export interface EventItem { id?: number; title: string; description?: string; posterImage?: string; date: string; registrationDeadline?: string; location?: string; format?: string; attendeeCount?: number; }
export interface Actuality { id?: number; title: string; content?: string; image?: string; publishedAt?: string; category?: string; }

export function errorText(err: any): string {
  if (err?.status === 0) return 'Cannot reach the server. Make sure the backend is running on localhost:8080.';
  if (err?.status === 401) return 'Invalid email or password.';
  if (err?.status === 403) return 'Access denied.';
  return err?.error?.error ?? err?.error?.message ?? 'Something went wrong.';
}

@Injectable({ providedIn: 'root' })
export class Api {
  token = signal<string | null>(sessionStorage.getItem('member_auth'));
  email = signal<string>(sessionStorage.getItem('member_email') || '');
  profile = signal<Member | null>(null);

  constructor(private http: HttpClient) {}

  private auth() { return { headers: new HttpHeaders({ Authorization: 'Basic ' + this.token() }) }; }
  isLoggedIn() { return !!this.token(); }

  login(email: string, password: string) {
    const token = btoa(email.trim().toLowerCase() + ':' + password);
    return this.http.get<Member>(`${API}/member/me`, { headers: new HttpHeaders({ Authorization: 'Basic ' + token }) });
  }

  saveSession(email: string, password: string, profile: Member) {
    const token = btoa(email.trim().toLowerCase() + ':' + password);
    sessionStorage.setItem('member_auth', token);
    sessionStorage.setItem('member_email', email.trim().toLowerCase());
    this.token.set(token);
    this.email.set(email.trim().toLowerCase());
    this.profile.set(profile);
  }

  logout() {
    sessionStorage.removeItem('member_auth');
    sessionStorage.removeItem('member_email');
    this.token.set(null);
    this.email.set('');
    this.profile.set(null);
  }

  me() { return this.http.get<Member>(`${API}/member/me`, this.auth()); }
  updateMe(body: Partial<Member>) { return this.http.put<Member>(`${API}/member/me`, body, this.auth()); }
  myEvents() { return this.http.get<EventItem[]>(`${API}/member/me/events`, this.auth()); }
  events() { return this.http.get<EventItem[]>(`${API}/api/events`); }
  actualities() { return this.http.get<Actuality[]>(`${API}/api/actualities`); }
  register(eventId: number) { return this.http.post(`${API}/api/events/${eventId}/register`, null, { params: { email: this.email() } }); }
  unregister(eventId: number) { return this.http.delete(`${API}/api/events/${eventId}/register`, { ...this.auth(), params: { email: this.email() } }); }
}
