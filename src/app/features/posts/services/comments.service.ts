import { Injectable, signal } from '@angular/core';
import { Observable, tap, catchError } from 'rxjs';
import { HttpParams } from '@angular/common/http';
import { ErrorService } from '../../../core/services/error/error.service';
import { PostComment, CreateCommentDto } from '../../../shared/models/comment.model';
import { ApiResponse } from '../../../shared/models/api-response.model';
import { Api } from '../../../core/services/api/api.service';

@Injectable({
  providedIn: 'root',
})
export class CommentsService {
  // Signals for state management
  comments = signal<PostComment[]>([]);
  loading = signal<boolean>(false);

  constructor(
    private apiService: Api,
    private errorService: ErrorService,
  ) {}

  // Load comments for a specific post
  loadCommentsByPost(postId: string): Observable<ApiResponse<PostComment[]>> {
    this.loading.set(true);
    const params = new HttpParams().set('postId', postId);

    return this.apiService.get<ApiResponse<PostComment[]>>('/comments', params).pipe(
      tap((response) => {
        this.comments.set(response.data);
        this.loading.set(false);
      }),
      catchError((error) => {
        this.loading.set(false);
        this.comments.set([]);
        throw error;
      }),
    );
  }

  // Create comment
  createComment(commentData: CreateCommentDto): Observable<ApiResponse<PostComment>> {
    this.loading.set(true);

    return this.apiService.post<ApiResponse<PostComment>>('/comments', commentData).pipe(
      tap((response) => {
        // Add new comment to the beginning of the list
        this.comments.update((comments) => [response.data, ...comments]);
        this.loading.set(false);
        this.errorService.showSuccess('Comment added successfully!');
      }),
      catchError((error) => {
        this.loading.set(false);
        throw error;
      }),
    );
  }

  // Delete comment
  deleteComment(id: string): Observable<ApiResponse<void>> {
    this.loading.set(true);

    return this.apiService.delete<ApiResponse<void>>(`/comments/${id}`).pipe(
      tap(() => {
        // Remove comment from the list
        this.comments.update((comments) => comments.filter((comment) => comment._id !== id));
        this.loading.set(false);
        this.errorService.showSuccess('Comment deleted successfully!');
      }),
      catchError((error) => {
        this.loading.set(false);
        throw error;
      }),
    );
  }

  // Clear comments
  clearComments(): void {
    this.comments.set([]);
  }
}
