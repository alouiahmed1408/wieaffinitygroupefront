import { Injectable, signal } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { API } from './config';

export interface AdminUser { id?: number; nom: string; prenom: string; email: string; password?: string; }
export interface Member { id?: number; nom: string; prenom: string; email: string; role?: string; linkedin?: string; password?: string; }
export interface EventItem { id?: number; title: string; description?: string; posterImage?: string; date: string; registrationDeadline?: string; location?: string; format?: string; attendeeCount?: number; }
export interface Actuality { id?: number; title: string; content?: string; image?: string; publishedAt?: string; category?: string; }

export function errorText(err: any): string {
  if (err?.status === 0) return 'Cannot reach the server. Make sure the backend is running on localhost:8080.';
  if (err?.status === 401) return 'Invalid admin credentials.';
  if (err?.status === 403) return 'Access denied.';
  return err?.error?.error ?? err?.error?.message ?? 'Something went wrong.';
}

@Injectable({ providedIn: 'root' })
export class Api {
  token = signal<string | null>(sessionStorage.getItem('admin_auth'));
  adminEmail = signal<string>(sessionStorage.getItem('admin_email') || '');

  constructor(private http: HttpClient) {}

  private auth() { return { headers: new HttpHeaders({ Authorization: 'Basic ' + this.token() }) }; }
  isLoggedIn() { return !!this.token(); }

  login(email: string, password: string) {
    const token = btoa(email.trim().toLowerCase() + ':' + password);
    return this.http.post<AdminUser>(`${API}/admin/login`, {}, { headers: new HttpHeaders({ Authorization: 'Basic ' + token }) });
  }

  saveSession(email: string, password: string) {
    const token = btoa(email.trim().toLowerCase() + ':' + password);
    sessionStorage.setItem('admin_auth', token);
    sessionStorage.setItem('admin_email', email.trim().toLowerCase());
    this.token.set(token);
    this.adminEmail.set(email.trim().toLowerCase());
  }

  logout() {
    sessionStorage.removeItem('admin_auth');
    sessionStorage.removeItem('admin_email');
    this.token.set(null);
    this.adminEmail.set('');
  }

  events() { return this.http.get<EventItem[]>(`${API}/api/events`); }
  createEvent(e: EventItem) { return this.http.post<EventItem>(`${API}/api/events`, e, this.auth()); }
  updateEvent(id: number, e: EventItem) { return this.http.put<EventItem>(`${API}/api/events/${id}`, e, this.auth()); }
  deleteEvent(id: number) { return this.http.delete(`${API}/api/events/${id}`, this.auth()); }
  attendees(id: number) { return this.http.get<Member[]>(`${API}/api/events/${id}/attendees`, this.auth()); }
  unregister(eventId: number, email: string) { return this.http.delete(`${API}/api/events/${eventId}/register`, { ...this.auth(), params: { email } }); }

  actualities() { return this.http.get<Actuality[]>(`${API}/api/actualities`); }
  createActuality(a: Actuality) { return this.http.post<Actuality>(`${API}/api/actualities`, a, this.auth()); }
  updateActuality(id: number, a: Actuality) { return this.http.put<Actuality>(`${API}/api/actualities/${id}`, a, this.auth()); }
  deleteActuality(id: number) { return this.http.delete(`${API}/api/actualities/${id}`, this.auth()); }

  members() { return this.http.get<Member[]>(`${API}/member`, this.auth()); }
  updateMember(email: string, body: Partial<Member>) { return this.http.put<Member>(`${API}/member/${encodeURIComponent(email)}`, body, this.auth()); }
  deleteMember(email: string) { return this.http.delete(`${API}/member/${encodeURIComponent(email)}`, this.auth()); }

  admins() { return this.http.get<AdminUser[]>(`${API}/admin`, this.auth()); }
  addAdmin(a: AdminUser) { return this.http.post<AdminUser>(`${API}/admin/add`, a, this.auth()); }
  deleteAdmin(email: string) { return this.http.delete(`${API}/admin/${encodeURIComponent(email)}`, this.auth()); }
}
