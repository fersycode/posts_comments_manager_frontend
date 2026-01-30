import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { switchMap, tap, of } from 'rxjs';
import { Post } from '../../../../shared/models/post.model';
import { PostsService } from '../../services/posts.service';
import { LoadingSpinnerComponent } from '../../../../shared/components/loading-spinner.component';
import { ImageUploadComponent } from '../../../../shared/components/image-upload.component';

@Component({
  selector: 'app-post-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, LoadingSpinnerComponent, ImageUploadComponent],
  templateUrl: './post-form.component.html',
  styleUrl: './post-form.component.css',
})
export class PostFormComponent implements OnInit {
  selectedFile: File | null = null;
  existingImageUrl: string | null = null;
  postForm: FormGroup;
  isEditMode = signal<boolean>(false);
  postId = signal<string | null>(null);
  loading = signal<boolean>(false);
  submitting = signal<boolean>(false);

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private fb: FormBuilder,
    private postsService: PostsService,
  ) {
    this.postForm = this.fb.group({
      title: ['', [Validators.required, Validators.minLength(3)]],
      body: ['', [Validators.required, Validators.minLength(10)]],
      author: ['', [Validators.required]],
    });
  }

  ngOnInit(): void {
    this.route.params
      .pipe(
        tap((params) => {
          if (params['id']) {
            this.isEditMode.set(true);
            this.postId.set(params['id']);
            this.loading.set(true);
          }
        }),
        switchMap((params) => {
          if (params['id']) {
            return this.postsService.getPost(params['id']);
          }
          return of(null);
        }),
      )
      .subscribe({
        next: (response) => {
          if (response && response.data) {
            this.loadPostData(response.data);
          }
          this.loading.set(false);
        },
        error: () => {
          this.loading.set(false);
          this.router.navigate(['/posts']);
        },
      });
  }

  loadPostData(post: Post): void {
    this.postForm.patchValue({
      title: post.title,
      body: post.body,
      author: post.author,
    });

    if (post.image) {
      this.existingImageUrl = this.postsService.getImageUrl(post.image);
    }
  }

  onSubmit(): void {
    if (this.postForm.valid) {
      this.submitting.set(true);

      const postData = this.postForm.value;

      const request$ = this.isEditMode()
        ? this.postsService.updatePostWithImage(this.postId()!, postData, this.selectedFile)
        : this.postsService.createPostWithImage(postData, this.selectedFile);

      request$.subscribe({
        next: () => {
          this.submitting.set(false);
          this.router.navigate(['/posts']);
        },
        error: () => {
          this.submitting.set(false);
        },
      });
    } else {
      this.postForm.markAllAsTouched();
    }
  }

  onCancel(): void {
    if (this.postForm.dirty) {
      if (confirm('You have unsaved changes. Are you sure you want to leave?')) {
        this.router.navigate(['/posts']);
      }
    } else {
      this.router.navigate(['/posts']);
    }
  }

  getFieldError(fieldName: string): string {
    const field = this.postForm.get(fieldName);

    if (field?.hasError('required')) {
      return `${this.getFieldLabel(fieldName)} is required`;
    }

    if (field?.hasError('minlength')) {
      const minLength = field.getError('minlength').requiredLength;
      return `${this.getFieldLabel(fieldName)} must be at least ${minLength} characters`;
    }

    return '';
  }

  private getFieldLabel(fieldName: string): string {
    const labels: { [key: string]: string } = {
      title: 'Title',
      body: 'Content',
      author: 'Author',
    };
    return labels[fieldName] || fieldName;
  }

  getCharacterCount(fieldName: string): number {
    return this.postForm.get(fieldName)?.value?.length || 0;
  }

  getMinLength(fieldName: string): number {
    const field = this.postForm.get(fieldName);
    return field?.hasError('minlength') ? field.getError('minlength').requiredLength : 0;
  }

  onFileSelected(file: File | null): void {
    this.selectedFile = file;
  }

  onRemoveExistingImage(): void {
    this.existingImageUrl = null;
    this.postForm.patchValue({ image: null });
  }
}
