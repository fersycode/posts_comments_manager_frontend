import { Injectable, signal } from '@angular/core';
import { Observable, tap, catchError } from 'rxjs';
import { Router } from '@angular/router';
import { ErrorService } from '../../../core/services/error/error.service';
import { Api } from '../../../core/services/api/api.service';
import { AuthResponse, LoginDto, RegisterDto } from '../../../shared/models/auth.model';

export interface ApiResponse<T> {
  data: T;
  message?: string;
}

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  // Signals for state management
  currentUser = signal<AuthResponse['user'] | null>(null);
  isAuthenticated = signal<boolean>(false);
  loading = signal<boolean>(false);

  constructor(
    private apiService: Api,
    private errorService: ErrorService,
    private router: Router,
  ) {
    this.checkAuthState();
  }

  // Check if user is already authenticated
  private checkAuthState(): void {
    const token = localStorage.getItem('auth_token');
    const user = localStorage.getItem('user');

    if (token && user) {
      this.currentUser.set(JSON.parse(user));
      this.isAuthenticated.set(true);
    }
  }

  // Register new user
  register(registerData: RegisterDto): Observable<ApiResponse<AuthResponse>> {
    this.loading.set(true);

    return this.apiService.post<ApiResponse<AuthResponse>>('/auth/register', registerData).pipe(
      tap((response) => {
        this.handleAuthSuccess(response.data);
        this.errorService.showSuccess('Registration successful! Welcome aboard!');
      }),
      catchError((error) => {
        this.loading.set(false);
        throw error;
      }),
    );
  }

  // Login user
  login(loginData: LoginDto): Observable<ApiResponse<AuthResponse>> {
    this.loading.set(true);

    return this.apiService.post<ApiResponse<AuthResponse>>('/auth/login', loginData).pipe(
      tap((response) => {
        this.handleAuthSuccess(response.data);
        this.errorService.showSuccess('Welcome back!');
      }),
      catchError((error) => {
        this.loading.set(false);
        throw error;
      }),
    );
  }

  // Get current user profile
  getProfile(): Observable<ApiResponse<AuthResponse['user']>> {
    return this.apiService.get<ApiResponse<AuthResponse['user']>>('/auth/profile').pipe(
      tap((response) => {
        this.currentUser.set(response.data);
      }),
      catchError((error) => {
        this.logout();
        throw error;
      }),
    );
  }

  // Handle successful authentication
  private handleAuthSuccess(authData: AuthResponse): void {
    localStorage.setItem('auth_token', authData.access_token);
    localStorage.setItem('user', JSON.stringify(authData.user));

    this.currentUser.set(authData.user);
    this.isAuthenticated.set(true);
    this.loading.set(false);

    // Navigate to main app
    this.router.navigate(['/']);
  }

  // Logout user
  logout(): void {
    localStorage.removeItem('auth_token');
    localStorage.removeItem('user');

    this.currentUser.set(null);
    this.isAuthenticated.set(false);

    this.router.navigate(['/auth']);
  }

  // Get auth token
  getToken(): string | null {
    return localStorage.getItem('auth_token');
  }
}
