import { Component, Input, Output, EventEmitter, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
import { Post } from '../../../../shared/models/post.model';
import { AuthService } from '../../../auth/services/auth.service';
import { ToastService } from '../../services/toast.service';

@Component({
  selector: 'app-post-card',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './post-card.component.html',
  styleUrls: ['./post-card.component.scss'],
})
export class PostCardComponent {
  @Input() post!: Post;
  @Output() delete = new EventEmitter<void>();

  private auth = inject(AuthService);
  private toast = inject(ToastService);
  private router = inject(Router);

  onEdit() {
    if (!this.auth.isAuthenticated()) {
      this.toast.info('You must log in to edit posts', {
        actionText: 'Login',
        action: () => this.router.navigate(['/auth']),
      });
      return;
    }

    this.router.navigate(['/posts', this.post._id, 'edit']);
  }

  onDelete() {
    if (!this.auth.isAuthenticated()) {
      this.toast.warning('Login required to delete posts');
      return;
    }

    if (confirm('Delete this post?')) {
      this.delete.emit();
    }
  }

  getImageUrl(imagePath: string): string {
    if (imagePath.startsWith('http')) return imagePath;
    return `http://localhost:3000${imagePath}`;
  }
}
