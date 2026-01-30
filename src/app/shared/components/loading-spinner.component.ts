import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-loading-spinner',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="spinner-container" [style.min-height.px]="minHeight">
      <div
        class="spinner-border"
        [class]="'text-' + color"
        role="status"
        [style.width.rem]="size"
        [style.height.rem]="size"
      >
        <span class="visually-hidden">{{ message }}</span>
      </div>
      @if (showMessage) {
        <p class="mt-3 text-muted">{{ message }}</p>
      }
    </div>
  `,
  styles: [
    `
      .spinner-container {
        display: flex;
        flex-direction: column;
        justify-content: center;
        align-items: center;
        min-height: 200px;
      }
    `,
  ],
})
export class LoadingSpinnerComponent {
  @Input() message: string = 'Loading...';
  @Input() showMessage: boolean = false;
  @Input() size: number = 3;
  @Input() color: string = 'primary';
  @Input() minHeight: number = 200;
}
