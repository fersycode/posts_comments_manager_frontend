import { Component, OnInit, OnDestroy, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { switchMap, tap } from 'rxjs';
import { Post } from '../../../../shared/models/post.model';
import { PostsService } from '../../services/posts.service';
import { CommentsService } from '../../services/comments.service';
import { LoadingSpinnerComponent } from '../../../../shared/components/loading-spinner.component';
import { EmptyStateComponent } from '../../../../shared/components/empty-state.component';
import { CommentItemComponent } from '../../components/comment-item.component';
import { CustomDatePipe } from '../../../../shared/pipes/custom-date.pipe';
import { AuthService } from '../../../auth/services/auth.service';
import { ToastService } from '../../services/toast.service';

@Component({
  selector: 'app-post-detail',
  standalone: true,
  imports: [
    CommonModule,
    RouterLink,
    ReactiveFormsModule,
    LoadingSpinnerComponent,
    EmptyStateComponent,
    CommentItemComponent,
    CustomDatePipe,
  ],
  templateUrl: './post-detail.component.html',
  styleUrl: './post-detail.component.css',
})
export class PostDetailComponent implements OnInit, OnDestroy {
  post = signal<Post | null>(null);
  loading = signal<boolean>(true);
  commentForm: FormGroup;
  submittingComment = signal<boolean>(false);

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private fb: FormBuilder,
    public postsService: PostsService,
    public commentsService: CommentsService,
    private auth: AuthService,
    private toast: ToastService,
  ) {
    this.commentForm = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(2)]],
      email: ['', [Validators.required, Validators.email]],
      body: ['', [Validators.required, Validators.minLength(5)]],
    });
  }
  private requireAuth(action: 'edit' | 'delete') {
    if (!this.auth.isAuthenticated()) {
      this.toast.info(`You must log in to ${action} posts`, {
        actionText: 'Login',
        action: () => this.router.navigate(['/auth']),
      });
      return false;
    }
    return true;
  }
  onEditPost(): void {
    if (!this.requireAuth('edit')) return;

    this.router.navigate(['/posts', this.post()!._id, 'edit']);
  }
  ngOnInit(): void {
    this.loadPost();
  }

  ngOnDestroy(): void {
    this.commentsService.clearComments();
  }

  loadPost(): void {
    this.route.params
      .pipe(
        switchMap((params) => {
          const id = params['id'];
          return this.postsService.getPost(id).pipe(
            tap((response) => {
              this.post.set(response.data);
              this.loading.set(false);
              this.loadComments(id);
            }),
          );
        }),
      )
      .subscribe({
        error: () => {
          this.loading.set(false);
          this.router.navigate(['/posts']);
        },
      });
  }

  loadComments(postId: string): void {
    this.commentsService.loadCommentsByPost(postId).subscribe();
  }

  onSubmitComment(): void {
    if (!this.auth.isAuthenticated()) {
      this.toast.info('You must log in to comment', {
        actionText: 'Login',
        action: () => this.router.navigate(['/auth']),
      });
      return;
    }

    if (this.commentForm.valid && this.post()) {
      this.submittingComment.set(true);

      const commentData = {
        postId: this.post()!._id,
        ...this.commentForm.value,
      };

      this.commentsService.createComment(commentData).subscribe({
        next: () => {
          this.commentForm.reset();
          this.submittingComment.set(false);
        },
        error: () => {
          this.submittingComment.set(false);
        },
      });
    } else {
      this.commentForm.markAllAsTouched();
    }
  }

  deleteComment(id: string): void {
    if (!this.auth.isAuthenticated()) {
      this.toast.info('You must log in to delete comment', {
        actionText: 'Login',
        action: () => this.router.navigate(['/auth']),
      });
      return;
    }
    if (confirm('Are you sure you want to delete this comment?')) {
      this.commentsService.deleteComment(id).subscribe();
    }
  }

  deletePost(): void {
    if (!this.requireAuth('delete')) return;

    if (this.post() && confirm(`Are you sure you want to delete "${this.post()!.title}"?`)) {
      this.postsService.deletePost(this.post()!._id).subscribe({
        next: () => this.router.navigate(['/posts']),
      });
    }
  }

  getFieldError(fieldName: string): string {
    const field = this.commentForm.get(fieldName);
    if (field?.hasError('required')) {
      return `${fieldName.charAt(0).toUpperCase() + fieldName.slice(1)} is required`;
    }
    if (field?.hasError('email')) {
      return 'Please enter a valid email';
    }
    if (field?.hasError('minlength')) {
      const minLength = field.getError('minlength').requiredLength;
      return `Minimum ${minLength} characters required`;
    }
    return '';
  }
}
