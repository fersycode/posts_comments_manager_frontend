import { Component, Output, EventEmitter, signal, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-search-bar',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="search-container">
      <form class="elegant-search" (submit)="onSubmit($event)">
        <div class="search-wrapper">
          <i class="bi bi-search search-icon"></i>

          <input
            type="search"
            class="search-input"
            [placeholder]="placeholder"
            [(ngModel)]="searchQuery"
            (input)="onSearch()"
            name="search"
          />

          @if (searchQuery()) {
            <button
              class="clear-button"
              type="button"
              (click)="onClear()"
              aria-label="Clear search"
            >
              <i class="bi bi-x-circle-fill"></i>
            </button>
          }

          <button class="search-button" type="submit">
            <span>Search</span>
            <i class="bi bi-arrow-right-short"></i>
          </button>
        </div>
      </form>

      @if (resultCount !== null && searchQuery()) {
        <div class="search-results-info">
          <i class="bi bi-check-circle"></i>
          <span>{{ resultCount }} result{{ resultCount === 1 ? '' : 's' }} found</span>
        </div>
      }
    </div>
  `,
  styles: [
    `
      .search-container {
        width: 100%;
        max-width: 700px;
        margin: 0 auto;
      }

      .elegant-search {
        position: relative;
        width: 100%;
      }

      .search-wrapper {
        position: relative;
        display: flex;
        align-items: center;
        background: linear-gradient(135deg, rgba(255, 255, 255, 0.1), rgba(255, 255, 255, 0.05));
        backdrop-filter: blur(10px);
        border-radius: 50px;
        border: 1px solid rgba(255, 255, 255, 0.18);
        box-shadow:
          0 8px 32px 0 rgba(0, 0, 0, 0.1),
          inset 0 1px 0 0 rgba(255, 255, 255, 0.2);
        overflow: hidden;
        transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
      }

      .search-wrapper:hover {
        border-color: rgba(255, 255, 255, 0.3);
        box-shadow:
          0 12px 40px 0 rgba(0, 0, 0, 0.15),
          inset 0 1px 0 0 rgba(255, 255, 255, 0.3);
        transform: translateY(-2px);
      }

      .search-wrapper:focus-within {
        border-color: rgba(255, 255, 255, 0.4);
        box-shadow:
          0 12px 40px 0 rgba(0, 0, 0, 0.2),
          0 0 0 4px rgba(255, 255, 255, 0.1),
          inset 0 1px 0 0 rgba(255, 255, 255, 0.3);
        transform: translateY(-2px);
      }

      .search-icon {
        position: absolute;
        left: 24px;
        font-size: 20px;
        color: rgba(255, 255, 255, 0.6);
        pointer-events: none;
        transition: color 0.3s ease;
        z-index: 1;
      }

      .search-wrapper:focus-within .search-icon {
        color: rgba(255, 255, 255, 0.9);
      }

      .search-input {
        flex: 1;
        padding: 18px 24px 18px 56px;
        border: none;
        background: transparent;
        color: #fff;
        font-size: 16px;
        font-weight: 300;
        letter-spacing: 0.3px;
        outline: none;
      }

      .search-input::placeholder {
        color: rgba(255, 255, 255, 0.5);
        font-weight: 300;
      }

      .search-input::-webkit-search-cancel-button {
        display: none;
      }

      .clear-button {
        padding: 8px 12px;
        margin-right: 8px;
        background: transparent;
        border: none;
        color: rgba(255, 255, 255, 0.6);
        font-size: 18px;
        cursor: pointer;
        display: flex;
        align-items: center;
        justify-content: center;
        transition: all 0.2s ease;
        border-radius: 50%;
      }

      .clear-button:hover {
        color: rgba(255, 255, 255, 0.9);
        background: rgba(255, 255, 255, 0.1);
      }

      .search-button {
        display: flex;
        align-items: center;
        gap: 6px;
        padding: 14px 28px;
        margin: 4px;
        background: linear-gradient(135deg, rgba(255, 255, 255, 0.9), rgba(255, 255, 255, 0.7));
        color: #1a1a1a;
        border: none;
        border-radius: 50px;
        font-size: 15px;
        font-weight: 500;
        letter-spacing: 0.5px;
        cursor: pointer;
        transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
        box-shadow: 0 4px 15px 0 rgba(0, 0, 0, 0.1);
      }

      .search-button:hover {
        background: linear-gradient(135deg, #fff, rgba(255, 255, 255, 0.95));
        transform: translateX(2px);
        box-shadow: 0 6px 20px 0 rgba(0, 0, 0, 0.15);
      }

      .search-button:active {
        transform: translateX(2px) scale(0.98);
        box-shadow: 0 2px 10px 0 rgba(0, 0, 0, 0.2);
      }

      .search-button i {
        font-size: 20px;
        transition: transform 0.3s ease;
      }

      .search-button:hover i {
        transform: translateX(3px);
      }

      .search-results-info {
        display: flex;
        align-items: center;
        gap: 8px;
        margin-top: 16px;
        padding: 12px 24px;
        background: rgba(255, 255, 255, 0.05);
        backdrop-filter: blur(10px);
        border-radius: 20px;
        border: 1px solid rgba(255, 255, 255, 0.1);
        color: rgba(255, 255, 255, 0.8);
        font-size: 14px;
        font-weight: 300;
        letter-spacing: 0.3px;
        animation: fadeInUp 0.4s ease;
      }

      .search-results-info i {
        color: rgba(130, 255, 180, 0.9);
        font-size: 16px;
      }

      @keyframes fadeInUp {
        from {
          opacity: 0;
          transform: translateY(10px);
        }
        to {
          opacity: 1;
          transform: translateY(0);
        }
      }

      /* Responsive design */
      @media (max-width: 768px) {
        .search-wrapper {
          border-radius: 40px;
        }

        .search-input {
          padding: 16px 20px 16px 52px;
          font-size: 15px;
        }

        .search-icon {
          left: 20px;
          font-size: 18px;
        }

        .search-button {
          padding: 12px 24px;
          font-size: 14px;
        }

        .search-button span {
          display: none;
        }

        .search-button i {
          font-size: 22px;
        }
      }

      @media (max-width: 480px) {
        .search-input {
          padding: 14px 16px 14px 48px;
          font-size: 14px;
        }

        .search-icon {
          left: 16px;
          font-size: 16px;
        }

        .search-button {
          padding: 10px 20px;
        }

        .search-results-info {
          font-size: 13px;
          padding: 10px 20px;
        }
      }
    `,
  ],
})
export class SearchBarComponent {
  @Input() resultCount: number | null = null;
  @Input() placeholder = 'Search for anything...';

  searchQuery = signal<string>('');

  @Output() search = new EventEmitter<string>();
  @Output() clear = new EventEmitter<void>();

  onSearch(): void {
    this.search.emit(this.searchQuery());
  }

  onClear(): void {
    this.searchQuery.set('');
    this.clear.emit();
  }

  onSubmit(event: Event): void {
    event.preventDefault();
    if (this.searchQuery().trim()) {
      this.search.emit(this.searchQuery());
    }
  }
}
