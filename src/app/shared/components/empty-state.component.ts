import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-empty-state',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <div class="empty-state">
      <div class="empty-state-icon">{{ icon }}</div>
      <h3 class="mb-3">{{ title }}</h3>
      <p class="text-muted mb-4">{{ message }}</p>
      @if (buttonText && buttonLink) {
        <a [routerLink]="buttonLink" class="btn btn-primary">
          <i [class]="buttonIcon"></i> {{ buttonText }}
        </a>
      } @else if (buttonText && !buttonLink) {
        <button (click)="buttonClick.emit()" class="btn btn-primary">
          <i [class]="buttonIcon"></i> {{ buttonText }}
        </button>
      }
    </div>
  `,
  styles: [
    `
      .empty-state {
        text-align: center;
        padding: 3rem 1rem;
        color: #cee8ff;
      }

      .empty-state-icon {
        font-size: 4rem;
        margin-bottom: 1rem;
        opacity: 0.3;
      }
    `,
  ],
})
export class EmptyStateComponent {
  @Input() icon: string = '📭';
  @Input() title: string = 'No items found';
  @Input() message: string = 'There are no items to display';
  @Input() buttonText?: string;
  @Input() buttonLink?: string;
  @Input() buttonIcon: string = 'bi bi-plus-circle';
  @Output() buttonClick = new EventEmitter<void>();
}
