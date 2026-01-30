import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';

export type AlertType = 'success' | 'danger' | 'warning' | 'info' | 'primary' | 'secondary';

@Component({
  selector: 'app-alert',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div
      [class]="'alert alert-' + type + (dismissible ? ' alert-dismissible fade show' : '')"
      role="alert"
    >
      @if (icon) {
        <i [class]="'bi ' + icon + ' me-2'"></i>
      }
      <strong>{{ message }}</strong>
      @if (dismissible) {
        <button type="button" class="btn-close" (click)="onDismiss()" aria-label="Close"></button>
      }
    </div>
  `,
  styles: [
    `
      .alert {
        border-radius: 0.5rem;
        box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
      }
    `,
  ],
})
export class AlertComponent {
  @Input() message: string = '';
  @Input() type: AlertType = 'info';
  @Input() dismissible: boolean = true;
  @Input() icon?: string;
  @Output() dismissed = new EventEmitter<void>();

  onDismiss(): void {
    this.dismissed.emit();
  }
}
