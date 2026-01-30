import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterOutlet } from '@angular/router';
import { ErrorService } from './core/services/error/error.service';
import { AlertComponent, AlertType } from './shared/components/alert.component';
import { ToastComponent } from './shared/components/toast/toast.component';
import { AuthService } from './features/auth/services/auth.service';
import { RouterLink } from '@angular/router';
@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, RouterOutlet, AlertComponent, ToastComponent, RouterLink],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  title = 'Posts & Comments Manager';

  constructor(
    public errorService: ErrorService,
    public authService: AuthService,
  ) {}

  closeAlert(): void {
    this.errorService.clear();
  }

  getAlertType(): AlertType {
    const type = this.errorService.currentMessage()?.type;

    switch (type) {
      case 'success':
        return 'success';
      case 'error':
        return 'danger';
      case 'warning':
        return 'warning';
      case 'info':
      default:
        return 'info';
    }
  }

  getAlertIcon(): string {
    const type = this.errorService.currentMessage()?.type;

    switch (type) {
      case 'success':
        return 'bi-check-circle-fill';
      case 'error':
        return 'bi-x-circle-fill';
      case 'warning':
        return 'bi-exclamation-triangle-fill';
      case 'info':
      default:
        return 'bi-info-circle-fill';
    }
  }
}
