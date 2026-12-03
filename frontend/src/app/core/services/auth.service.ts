import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Injectable, computed, inject, signal } from '@angular/core';
import { firstValueFrom } from 'rxjs';
import { environment } from '@env';

export type UserRole = 'guest' | 'customer' | 'admin';

export interface AuthUser {
  id: string;
  email: string;
  fullName: string;
  role: 'customer' | 'admin';
}

interface AuthResponse {
  accessToken: string;
  user: AuthUser;
}

const TOKEN_KEY = 'beango.token';
const USER_KEY = 'beango.user';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly http = inject(HttpClient);

  readonly token = signal<string | null>(this.readToken());
  readonly user = signal<AuthUser | null>(this.readUser());
  readonly error = signal<string | null>(null);
  readonly loading = signal(false);
  readonly role = computed<UserRole>(() => this.user()?.role ?? 'guest');
  readonly isAdmin = computed(() => this.role() === 'admin');
  readonly isLoggedIn = computed(() => this.user() !== null);

  async login(email: string, password: string): Promise<UserRole> {
    this.loading.set(true);
    this.error.set(null);
    try {
      const response = await firstValueFrom(
        this.http.post<AuthResponse>(`${environment.apiUrl}/auth/login`, { email, password }),
      );
      this.persist(response);
      return response.user.role;
    } catch (err) {
      this.error.set(this.messageFor(err));
      throw err;
    } finally {
      this.loading.set(false);
    }
  }

  async signup(fullName: string, email: string, phoneNumber: string, password: string): Promise<void> {
    this.loading.set(true);
    this.error.set(null);
    try {
      const response = await firstValueFrom(
        this.http.post<AuthResponse>(`${environment.apiUrl}/auth/register`, {
          fullName,
          email,
          phoneNumber,
          password,
        }),
      );
      this.persist(response);
    } catch (err) {
      this.error.set(this.messageFor(err));
      throw err;
    } finally {
      this.loading.set(false);
    }
  }

  logout(): void {
    this.token.set(null);
    this.user.set(null);
    this.error.set(null);
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(USER_KEY);
  }

  private persist(response: AuthResponse): void {
    this.token.set(response.accessToken);
    this.user.set(response.user);
    localStorage.setItem(TOKEN_KEY, response.accessToken);
    localStorage.setItem(USER_KEY, JSON.stringify(response.user));
  }

  private readToken(): string | null {
    return localStorage.getItem(TOKEN_KEY);
  }

  private readUser(): AuthUser | null {
    const raw = localStorage.getItem(USER_KEY);
    if (!raw) {
      return null;
    }
    try {
      return JSON.parse(raw) as AuthUser;
    } catch {
      return null;
    }
  }

  private messageFor(error: unknown): string {
    if (error instanceof HttpErrorResponse) {
      const message = error.error?.message;
      if (Array.isArray(message)) {
        return message.join(' ');
      }
      if (typeof message === 'string') {
        return message;
      }
      if (error.status === 0) {
        return 'The API is unreachable.';
      }
    }
    return 'Something went wrong. Please try again.';
  }
}
