import { Component, Input, Output, EventEmitter, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { AuthService } from '../../auth/services/auth.service';
import { Post } from '../../../shared/models/post.model';

@Component({
  selector: 'app-post-card',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <div class="card h-100">
      <div class="card-body">
        <h5>{{ post.title }}</h5>
        <p>{{ post.body }}</p>

        <div class="d-flex gap-2">
          <a [routerLink]="['/posts', post._id]" class="btn btn-sm btn-primary">
            <i class="bi bi-eye"></i> View
          </a>

          @if (authService.isAuthenticated()) {
            <a [routerLink]="['/posts', post._id, 'edit']" class="btn btn-sm btn-secondary">
              <i class="bi bi-pencil"></i>
            </a>
            <button (click)="onDelete()" class="btn btn-sm btn-danger">
              <i class="bi bi-trash"></i>
            </button>
          } @else {
            <!-- Botones deshabilitados con tooltip -->
            <button class="btn btn-sm btn-secondary" disabled title="Login required">
              <i class="bi bi-pencil"></i>
            </button>
            <button class="btn btn-sm btn-danger" disabled title="Login required">
              <i class="bi bi-trash"></i>
            </button>
          }
        </div>
      </div>
    </div>
  `,
})
export class PostCardComponent {
  @Input() post!: Post;
  @Output() delete = new EventEmitter<void>();

  authService = inject(AuthService);

  onDelete(): void {
    if (confirm('Delete this post?')) {
      this.delete.emit();
    }
  }
}
