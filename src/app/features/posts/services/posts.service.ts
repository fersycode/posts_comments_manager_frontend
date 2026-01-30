import { Injectable, signal, computed } from '@angular/core';
import { Observable, tap, catchError, of, delay } from 'rxjs';
import { ErrorService } from '../../../core/services/error/error.service';
import { Post, CreatePostDto, UpdatePostDto } from '../../../shared/models/post.model';
import { ApiResponse } from '../../../shared/models/api-response.model';
import { Api } from '../../../core/services/api/api.service';

@Injectable({
  providedIn: 'root',
})
export class PostsService {
  // Signals for state management
  posts = signal<Post[]>([]);
  loading = signal<boolean>(false);
  searchTerm = signal<string>('');
  uploadingImage = signal<boolean>(false);

  // Computed signal for filtered posts
  filteredPosts = computed(() => {
    const term = this.searchTerm().toLowerCase();
    if (!term) {
      return this.posts();
    }
    return this.posts().filter(
      (post) =>
        post.title.toLowerCase().includes(term) ||
        post.body.toLowerCase().includes(term) ||
        post.author.toLowerCase().includes(term),
    );
  });

  constructor(
    private apiService: Api,
    private errorService: ErrorService,
  ) {}

  // Upload image
  uploadImage(file: File): Observable<ApiResponse<any>> {
    this.uploadingImage.set(true);

    const formData = new FormData();
    formData.append('image', file);

    return this.apiService.post<ApiResponse<any>>('/posts/upload-image', formData).pipe(
      tap((response) => {
        this.uploadingImage.set(false);
        this.errorService.showSuccess('Image uploaded successfully!');
      }),
      catchError((error) => {
        this.uploadingImage.set(false);
        throw error;
      }),
    );
  }

  // Create post with image
  createPostWithImage(postData: CreatePostDto, file: File | null): Observable<ApiResponse<Post>> {
    this.loading.set(true);

    const formData = new FormData();
    formData.append('title', postData.title);
    formData.append('body', postData.body);
    formData.append('author', postData.author);

    if (file) {
      formData.append('image', file);
    }

    return this.apiService.post<ApiResponse<Post>>('/posts/with-image', formData).pipe(
      tap((response) => {
        this.posts.update((posts) => [response.data, ...posts]);
        this.loading.set(false);
        this.errorService.showSuccess('Post created successfully!');
      }),
      catchError((error) => {
        this.loading.set(false);
        throw error;
      }),
    );
  }

  // Load all posts
  loadPosts(): Observable<ApiResponse<Post[]>> {
    this.loading.set(true);

    return this.apiService.get<ApiResponse<Post[]>>('/posts').pipe(
      delay(300),
      tap((response) => {
        this.posts.set(response.data);
        this.loading.set(false);
      }),
      catchError((error) => {
        this.loading.set(false);
        this.posts.set([]);
        return of({ success: false, message: 'Error loading posts', data: [] } as any);
      }),
    );
  }

  // Get single post
  getPost(id: string): Observable<ApiResponse<Post>> {
    this.loading.set(true);

    return this.apiService.get<ApiResponse<Post>>(`/posts/${id}`).pipe(
      tap(() => this.loading.set(false)),
      catchError((error) => {
        this.loading.set(false);
        throw error;
      }),
    );
  }

  // Create post
  createPost(postData: CreatePostDto): Observable<ApiResponse<Post>> {
    this.loading.set(true);

    return this.apiService.post<ApiResponse<Post>>('/posts', postData).pipe(
      tap((response) => {
        this.posts.update((posts) => [response.data, ...posts]);
        this.loading.set(false);
        this.errorService.showSuccess('Post created successfully!');
      }),
      catchError((error) => {
        this.loading.set(false);
        throw error;
      }),
    );
  }

  // Update post
  updatePost(id: string, postData: UpdatePostDto): Observable<ApiResponse<Post>> {
    this.loading.set(true);

    return this.apiService.put<ApiResponse<Post>>(`/posts/${id}`, postData).pipe(
      tap((response) => {
        this.posts.update((posts) => posts.map((post) => (post._id === id ? response.data : post)));
        this.loading.set(false);
        this.errorService.showSuccess('Post updated successfully!');
      }),
      catchError((error) => {
        this.loading.set(false);
        throw error;
      }),
    );
  }

  // Update post with image
  updatePostWithImage(
    id: string,
    postData: UpdatePostDto,
    file: File | null,
  ): Observable<ApiResponse<Post>> {
    this.loading.set(true);

    const formData = new FormData();
    if (postData.title) formData.append('title', postData.title);
    if (postData.body) formData.append('body', postData.body);
    if (postData.author) formData.append('author', postData.author);
    if (file) formData.append('image', file);

    return this.apiService.put<ApiResponse<Post>>(`/posts/${id}`, formData).pipe(
      tap((response) => {
        this.posts.update((posts) => posts.map((post) => (post._id === id ? response.data : post)));
        this.loading.set(false);
        this.errorService.showSuccess('Post updated successfully!');
      }),
      catchError((error) => {
        this.loading.set(false);
        throw error;
      }),
    );
  }

  // Delete post
  deletePost(id: string): Observable<ApiResponse<void>> {
    this.loading.set(true);

    return this.apiService.delete<ApiResponse<void>>(`/posts/${id}`).pipe(
      tap(() => {
        this.posts.update((posts) => posts.filter((post) => post._id !== id));
        this.loading.set(false);
        this.errorService.showSuccess('Post deleted successfully!');
      }),
      catchError((error) => {
        this.loading.set(false);
        throw error;
      }),
    );
  }

  // Bulk create posts
  bulkCreatePosts(postsData: CreatePostDto[]): Observable<ApiResponse<Post[]>> {
    this.loading.set(true);

    return this.apiService.post<ApiResponse<Post[]>>('/posts/bulk', postsData).pipe(
      tap((response) => {
        this.posts.update((posts) => [...response.data, ...posts]);
        this.loading.set(false);
        this.errorService.showSuccess(`${response.data.length} posts created successfully!`);
      }),
      catchError((error) => {
        this.loading.set(false);
        throw error;
      }),
    );
  }

  // Update search term
  setSearchTerm(term: string): void {
    this.searchTerm.set(term);
  }

  // Clear search
  clearSearch(): void {
    this.searchTerm.set('');
  }

  // Get image URL
  getImageUrl(imagePath: string | null | undefined): string | null {
    if (!imagePath) return null;
    if (imagePath.startsWith('http')) return imagePath;
    return `http://localhost:3000${imagePath}`;
  }
}
