import { Injectable, signal, computed } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { Observable, tap } from 'rxjs';

export interface AuthUser {
  id: string;
  name: string;
  email: string;
}

export interface AuthResponse {
  message: string;
  token: string;
  user: AuthUser;
}

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly API_URL = 'https://taskflow-mean-stack.onrender.com/api/auth'; // Fallback to 5050 if 5500 is blocked, let's keep it robust and try 5050 directly. Wait! Let's check which port our server was running on. It was port 5050! So we use 5050.
  // Wait, let's just make it 'http://localhost:5050/api/auth'

  private currentUserSignal = signal<AuthUser | null>(null);
  private tokenSignal = signal<string | null>(null);

  readonly currentUser = this.currentUserSignal.asReadonly();
  readonly isLoggedIn = computed(() => !!this.tokenSignal());

  constructor(private http: HttpClient, private router: Router) {
    this.loadFromStorage();
  }

  private loadFromStorage(): void {
    try {
      const token = localStorage.getItem('taskflow_token');
      const userStr = localStorage.getItem('taskflow_user');
      if (token && userStr) {
        this.tokenSignal.set(token);
        this.currentUserSignal.set(JSON.parse(userStr));
      }
    } catch {
      this.clearStorage();
    }
  }

  private clearStorage(): void {
    localStorage.removeItem('taskflow_token');
    localStorage.removeItem('taskflow_user');
    this.tokenSignal.set(null);
    this.currentUserSignal.set(null);
  }

  getToken(): string | null {
    return this.tokenSignal();
  }

  login(email: string, password: string): Observable<AuthResponse> {
    return this.http
      .post<AuthResponse>('http://localhost:5050/api/auth/login', { email, password })
      .pipe(tap((response) => this.handleAuth(response)));
  }

  register(name: string, email: string, password: string): Observable<AuthResponse> {
    return this.http
      .post<AuthResponse>('http://localhost:5050/api/auth/register', { name, email, password })
      .pipe(tap((response) => this.handleAuth(response)));
  }

  logout(): void {
    this.clearStorage();
    this.router.navigate(['/login']);
  }

  private handleAuth(response: AuthResponse): void {
    localStorage.setItem('taskflow_token', response.token);
    localStorage.setItem('taskflow_user', JSON.stringify(response.user));
    this.tokenSignal.set(response.token);
    this.currentUserSignal.set(response.user);
  }
}
