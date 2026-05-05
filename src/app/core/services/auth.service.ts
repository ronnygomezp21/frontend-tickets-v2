import { Injectable, inject, signal, computed } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { firstValueFrom } from 'rxjs';
import { environment } from '../../../environments/environment';
import { ApiResponse, LoginDto, RegisterDto, AuthResponse, User } from '../../shared/models';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly http = inject(HttpClient);
  private readonly router = inject(Router);
  private readonly baseUrl = `${environment.apiUrl}/auth`;

  // ── State ─────────────────────────────────────
  private readonly _currentUser = signal<AuthResponse | null>(this.getUserFromStorage());
  readonly currentUser = this._currentUser.asReadonly();
  
  readonly isAuthenticated = computed(() => !!this._currentUser());
  readonly userRole = computed(() => this._currentUser()?.profile?.name);

  // ── Actions ───────────────────────────────────
  async login(dto: LoginDto): Promise<void> {
    const res = await firstValueFrom(
      this.http.post<ApiResponse<AuthResponse>>(`${this.baseUrl}/login`, dto)
    );

    if (res.data) {
      this.saveSession(res.data.token, res.data);
      this._currentUser.set(res.data);
    }
  }

  async register(dto: RegisterDto): Promise<void> {
    await firstValueFrom(
      this.http.post<ApiResponse<User>>(`${this.baseUrl}/register`, dto)
    );
  }

  logout(): void {
    localStorage.clear();
    this._currentUser.set(null);
    this.router.navigate(['/login']);
  }

  // ── Helpers ───────────────────────────────────
  private saveSession(token: string, user: AuthResponse): void {
    localStorage.setItem('access_token', token);
    localStorage.setItem('user_profile', JSON.stringify(user));
  }

  private getUserFromStorage(): AuthResponse | null {
    try {
      const stored = localStorage.getItem('user_profile');
      return stored ? JSON.parse(stored) : null;
    } catch {
      localStorage.clear();
      return null;
    }
  }

  getToken(): string | null {
    return localStorage.getItem('access_token');
  }
}
