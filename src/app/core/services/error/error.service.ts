import { Injectable, signal } from '@angular/core';

export interface ErrorMessage {
  message: string;
  type: 'error' | 'success' | 'warning' | 'info';
  timestamp: Date;
}

@Injectable({
  providedIn: 'root',
})
export class ErrorService {
  // Signal to hold current error/success messages
  currentMessage = signal<ErrorMessage | null>(null);

  showError(message: string): void {
    this.currentMessage.set({
      message,
      type: 'error',
      timestamp: new Date(),
    });
    this.autoClear();
  }

  showSuccess(message: string): void {
    this.currentMessage.set({
      message,
      type: 'success',
      timestamp: new Date(),
    });
    this.autoClear();
  }

  showWarning(message: string): void {
    this.currentMessage.set({
      message,
      type: 'warning',
      timestamp: new Date(),
    });
    this.autoClear();
  }

  showInfo(message: string): void {
    this.currentMessage.set({
      message,
      type: 'info',
      timestamp: new Date(),
    });
    this.autoClear();
  }

  clear(): void {
    this.currentMessage.set(null);
  }

  private autoClear(): void {
    setTimeout(() => {
      this.clear();
    }, 5000); // Clear after 5 seconds
  }

  // Map backend errors to user-friendly messages
  mapErrorMessage(error: any): string {
    if (error.error?.message) {
      return error.error.message;
    }

    if (error.status === 0) {
      return 'Unable to connect to the server. Please check your connection.';
    }

    if (error.status === 404) {
      return 'Resource not found.';
    }

    if (error.status === 400) {
      return 'Invalid data provided. Please check your input.';
    }

    if (error.status === 500) {
      return 'Server error. Please try again later.';
    }

    return error.message || 'An unexpected error occurred.';
  }
}
