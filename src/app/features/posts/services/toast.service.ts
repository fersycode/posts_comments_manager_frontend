import { Injectable, signal } from '@angular/core';

export interface Toast {
  message: string;
  type: 'success' | 'info' | 'warning' | 'danger';
  actionText?: string;
  action?: () => void;
  removing?: boolean;
}

@Injectable({ providedIn: 'root' })
export class ToastService {
  toasts = signal<Toast[]>([]);

  show(toast: Toast) {
    this.toasts.update((t) => [...t, toast]);
    setTimeout(() => this.remove(toast), 4000);
  }

  info(message: string, options?: Partial<Toast>) {
    this.show({ message, type: 'info', ...options });
  }

  warning(message: string) {
    this.show({ message, type: 'warning' });
  }

  remove(toast: Toast) {
    this.toasts.update((toasts) => toasts.map((t) => (t === toast ? { ...t, removing: true } : t)));

    setTimeout(() => {
      this.toasts.update((t) => t.filter((x) => x !== toast));
    }, 300);
  }
}
