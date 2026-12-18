import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { API } from './config';

export interface EventItem {
  id?: number; title: string; description?: string; posterImage?: string;
  date: string; registrationDeadline?: string; location?: string; format?: string; attendeeCount?: number;
}
export interface Actuality {
  id?: number; title: string; content?: string; image?: string; publishedAt?: string; category?: string;
}
export interface Member {
  nom: string; prenom: string; email: string; password?: string; linkedin?: string;
}

export function errorText(err: any): string {
  if (err?.status === 0) return 'Cannot reach the server. Make sure the backend is running on localhost:8080.';
  if (err?.status === 401) return 'Invalid credentials.';
  return err?.error?.error ?? err?.error?.message ?? 'Something went wrong. Please try again.';
}

@Injectable({ providedIn: 'root' })
export class Api {
  constructor(private http: HttpClient) {}
  events() { return this.http.get<EventItem[]>(`${API}/api/events`); }
  actualities() { return this.http.get<Actuality[]>(`${API}/api/actualities`); }
  register(eventId: number, email: string) { return this.http.post(`${API}/api/events/${eventId}/register`, null, { params: { email } }); }
  join(member: Member) { return this.http.post(`${API}/member`, member); }
}
