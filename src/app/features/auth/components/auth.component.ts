import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { LoginDto, RegisterDto } from '../../../shared/models/auth.model';
import { AuthService } from '../services/auth.service';

@Component({
  selector: 'app-auth',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './auth.component.html',
  styleUrls: ['./auth.component.css'],
})
export class AuthComponent {
  isLoginMode = signal<boolean>(true);
  showPassword = signal<boolean>(false);
  rememberMe = signal<boolean>(false);

  // Login form data
  loginData: LoginDto = {
    email: '',
    password: '',
  };

  // Register form data
  registerData: RegisterDto = {
    email: '',
    password: '',
    name: '',
  };

  constructor(public authService: AuthService) {}

  toggleMode(): void {
    this.isLoginMode.set(!this.isLoginMode());
    this.resetForms();
  }

  togglePasswordVisibility(): void {
    this.showPassword.set(!this.showPassword());
  }

  onSubmit(): void {
    if (this.isLoginMode()) {
      this.handleLogin();
    } else {
      this.handleRegister();
    }
  }

  private handleLogin(): void {
    if (!this.loginData.email || !this.loginData.password) {
      return;
    }

    this.authService.login(this.loginData).subscribe({
      next: () => {
        this.resetForms();
      },
      error: (error) => {
        console.error('Login error:', error);
      },
    });
  }

  private handleRegister(): void {
    if (!this.registerData.email || !this.registerData.password || !this.registerData.name) {
      return;
    }

    this.authService.register(this.registerData).subscribe({
      next: () => {
        this.resetForms();
      },
      error: (error) => {
        console.error('Registration error:', error);
      },
    });
  }

  private resetForms(): void {
    this.loginData = { email: '', password: '' };
    this.registerData = { email: '', password: '', name: '' };
    this.showPassword.set(false);
  }
}
