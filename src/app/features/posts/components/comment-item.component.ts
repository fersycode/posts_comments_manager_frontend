import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CustomDatePipe } from '../../../shared/pipes/custom-date.pipe';
import { PostComment } from '../../../shared/models/comment.model';

@Component({
  selector: 'app-comment-item',
  standalone: true,
  imports: [CommonModule, CustomDatePipe],
  template: `
    <div class="comment-card">
      <div class="comment-header">
        <div class="comment-avatar">
          <i class="bi bi-person-circle"></i>
        </div>
        <div class="comment-author-info">
          <div class="comment-author-name">{{ comment.name }}</div>
          <div class="comment-author-email">{{ comment.email }}</div>
        </div>
        <div class="comment-meta">
          <span class="comment-date">
            <i class="bi bi-clock"></i>
            {{ comment.createdAt | customDate: 'short' }}
          </span>
          <button (click)="onDelete()" class="delete-btn" title="Delete comment">
            <i class="bi bi-trash"></i>
          </button>
        </div>
      </div>
      <div class="comment-body">
        <p>{{ comment.body }}</p>
      </div>
    </div>
  `,
  styles: [
    `
      @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700&display=swap');

      :host {
        display: block;
        font-family: 'Outfit', sans-serif;
      }

      .comment-card {
        background: rgba(255, 255, 255, 0.05);
        border: 1px solid rgba(255, 255, 255, 0.1);
        backdrop-filter: blur(10px);
        border-radius: 14px;
        padding: 20px;
        transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
        position: relative;
        overflow: hidden;
      }

      .comment-card::before {
        content: '';
        position: absolute;
        top: 0;
        left: 0;
        width: 4px;
        height: 100%;
        background: linear-gradient(180deg, #667eea 0%, #764ba2 100%);
        opacity: 0;
        transition: opacity 0.3s ease;
      }

      .comment-card:hover {
        background: rgba(255, 255, 255, 0.08);
        border-color: rgba(255, 255, 255, 0.2);
        transform: translateX(6px);
        box-shadow:
          0 8px 24px rgba(0, 0, 0, 0.3),
          inset 0 1px 0 0 rgba(255, 255, 255, 0.1);
      }

      .comment-card:hover::before {
        opacity: 1;
      }

      .comment-header {
        display: flex;
        align-items: flex-start;
        gap: 14px;
        margin-bottom: 16px;
      }

      .comment-avatar {
        flex-shrink: 0;
        width: 44px;
        height: 44px;
        background: linear-gradient(
          135deg,
          rgba(102, 126, 234, 0.2) 0%,
          rgba(118, 75, 162, 0.2) 100%
        );
        border: 1px solid rgba(138, 180, 248, 0.3);
        border-radius: 50%;
        display: flex;
        align-items: center;
        justify-content: center;
        color: rgba(138, 180, 248, 0.9);
        font-size: 26px;
        transition: all 0.3s ease;
      }

      .comment-card:hover .comment-avatar {
        background: linear-gradient(
          135deg,
          rgba(102, 126, 234, 0.3) 0%,
          rgba(118, 75, 162, 0.3) 100%
        );
        border-color: rgba(138, 180, 248, 0.5);
        transform: scale(1.05);
      }

      .comment-author-info {
        flex: 1;
        min-width: 0;
      }

      .comment-author-name {
        font-size: 16px;
        font-weight: 600;
        color: #ffffff;
        margin-bottom: 2px;
        letter-spacing: 0.2px;
      }

      .comment-author-email {
        font-size: 13px;
        color: rgba(255, 255, 255, 0.5);
        font-weight: 400;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }

      .comment-meta {
        display: flex;
        align-items: center;
        gap: 12px;
        flex-shrink: 0;
      }

      .comment-date {
        display: flex;
        align-items: center;
        gap: 6px;
        font-size: 13px;
        color: rgba(255, 255, 255, 0.6);
        font-weight: 400;
        padding: 6px 12px;
        background: rgba(255, 255, 255, 0.03);
        border-radius: 8px;
        border: 1px solid rgba(255, 255, 255, 0.08);
        transition: all 0.3s ease;
      }

      .comment-date i {
        font-size: 14px;
      }

      .comment-card:hover .comment-date {
        background: rgba(255, 255, 255, 0.05);
        border-color: rgba(255, 255, 255, 0.12);
      }

      .delete-btn {
        width: 36px;
        height: 36px;
        background: rgba(245, 87, 108, 0.1);
        border: 1px solid rgba(245, 87, 108, 0.2);
        border-radius: 8px;
        color: rgba(245, 87, 108, 0.8);
        cursor: pointer;
        display: flex;
        align-items: center;
        justify-content: center;
        transition: all 0.3s ease;
        font-size: 14px;
        padding: 0;
      }

      .delete-btn:hover {
        background: rgba(245, 87, 108, 0.2);
        border-color: rgba(245, 87, 108, 0.4);
        color: rgba(245, 87, 108, 1);
        transform: scale(1.08);
      }

      .delete-btn:active {
        transform: scale(0.95);
      }

      .comment-body {
        padding-left: 58px;
      }

      .comment-body p {
        margin: 0;
        color: rgba(255, 255, 255, 0.85);
        font-size: 15px;
        line-height: 1.7;
        font-weight: 400;
        letter-spacing: 0.2px;
      }

      /* Responsive */
      @media (max-width: 768px) {
        .comment-card {
          padding: 16px;
        }

        .comment-header {
          gap: 12px;
          margin-bottom: 12px;
        }

        .comment-avatar {
          width: 40px;
          height: 40px;
          font-size: 24px;
        }

        .comment-author-name {
          font-size: 15px;
        }

        .comment-author-email {
          font-size: 12px;
        }

        .comment-date {
          font-size: 12px;
          padding: 5px 10px;
        }

        .delete-btn {
          width: 34px;
          height: 34px;
        }

        .comment-body {
          padding-left: 52px;
        }

        .comment-body p {
          font-size: 14px;
        }
      }

      @media (max-width: 480px) {
        .comment-header {
          flex-wrap: wrap;
        }

        .comment-meta {
          width: 100%;
          justify-content: space-between;
          margin-top: 8px;
        }

        .comment-body {
          padding-left: 0;
          margin-top: 12px;
        }

        .comment-date {
          flex: 1;
          justify-content: center;
        }
      }

      /* Accessibility */
      @media (prefers-reduced-motion: reduce) {
        .comment-card,
        .comment-avatar,
        .delete-btn,
        .comment-date {
          transition: none;
        }

        .comment-card:hover {
          transform: none;
        }

        .comment-card:hover .comment-avatar {
          transform: none;
        }

        .delete-btn:hover {
          transform: none;
        }
      }
    `,
  ],
})
export class CommentItemComponent {
  @Input() comment!: PostComment;
  @Output() delete = new EventEmitter<void>();

  onDelete(): void {
    if (confirm('Are you sure you want to delete this comment?')) {
      this.delete.emit();
    }
  }
}
