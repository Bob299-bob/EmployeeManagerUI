import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, tap } from 'rxjs';

import { environment } from '../../../environments/environment';

import {
  RegisterRequest,
  LoginRequest,
  AuthResponse,
  ApiResponse,
  RefreshTokenRequest,
} from '../../models/auth.model';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private apiUrl = `${environment.apiUrl}/Auth`;

  constructor(private http: HttpClient) {}

  // Register new user
  register(request: RegisterRequest): Observable<ApiResponse<AuthResponse>> {
    return this.http.post<ApiResponse<AuthResponse>>(`${this.apiUrl}/register`, request);
  }

  // Login user
  login(request: LoginRequest): Observable<ApiResponse<AuthResponse>> {
    return this.http.post<ApiResponse<AuthResponse>>(`${this.apiUrl}/login`, request).pipe(
      tap((response) => {
        this.saveSession(response.data);
      }),
    );
  }

  // Save login information
  saveSession(data: AuthResponse): void {
    localStorage.setItem('accessToken', data.accessToken);
    localStorage.setItem('refreshToken', data.refreshToken);
    localStorage.setItem('userId', data.userId.toString());
    localStorage.setItem('name', data.name);
    localStorage.setItem('email', data.email);
    localStorage.setItem('role', data.role);
  }

  // Get access token
  getToken(): string | null {
    return localStorage.getItem('accessToken');
  }

  // Get logged-in user's role
  getRole(): string | null {
    return localStorage.getItem('role');
  }

  // Get logged-in user's ID
  getUserId(): string | null {
    return localStorage.getItem('userId');
  }

  // Check login status
  isLoggedIn(): boolean {
    return !!this.getToken();
  }

  // Refresh access token
  refreshToken(): Observable<ApiResponse<AuthResponse>> {
    const request: RefreshTokenRequest = {
      refreshToken: localStorage.getItem('refreshToken') || '',
    };

    return this.http.post<ApiResponse<AuthResponse>>(`${this.apiUrl}/refresh-token`, request).pipe(
      tap((response) => {
        this.saveSession(response.data);
      }),
    );
  }

  // Logout user
  logout(): Observable<any> {
    const request: RefreshTokenRequest = {
      refreshToken: localStorage.getItem('refreshToken') || '',
    };

    return this.http.post(`${this.apiUrl}/logout`, request);
  }

  // Clear session
  clearSession(): void {
    localStorage.removeItem('accessToken');
    localStorage.removeItem('refreshToken');
    localStorage.removeItem('userId');
    localStorage.removeItem('name');
    localStorage.removeItem('email');
    localStorage.removeItem('role');
  }
}
