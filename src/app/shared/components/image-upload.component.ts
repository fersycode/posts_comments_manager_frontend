import { Component, Output, EventEmitter, signal, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-image-upload',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="image-upload-container">
      <!-- Preview existing image -->
      @if (existingImageUrl && !imagePreview()) {
        <div class="existing-image-preview mb-3">
          <img [src]="existingImageUrl" alt="Current image" class="img-thumbnail" />
          <button type="button" class="btn btn-sm btn-danger mt-2" (click)="removeExistingImage()">
            <i class="bi bi-trash"></i> Remove Image
          </button>
        </div>
      }

      <!-- Preview new selected image -->
      @if (imagePreview()) {
        <div class="image-preview mb-3">
          <img [src]="imagePreview()" alt="Preview" class="img-thumbnail" />
          <button type="button" class="btn btn-sm btn-danger mt-2" (click)="removeImage()">
            <i class="bi bi-x-circle"></i> Remove
          </button>
        </div>
      }

      <!-- Upload button -->
      @if (!imagePreview() && !existingImageUrl) {
        <div class="upload-area" (click)="fileInput.click()">
          <i class="bi bi-cloud-upload upload-icon"></i>
          <p class="mb-2">Click to upload an image</p>
          <small class="text-muted">PNG, JPG, GIF, WEBP up to 5MB</small>
        </div>
      }

      <input
        #fileInput
        type="file"
        class="d-none"
        accept="image/*"
        (change)="onFileSelected($event)"
      />

      @if (error()) {
        <div class="alert alert-danger mt-2">
          {{ error() }}
        </div>
      }
    </div>
  `,
  styles: [
    `
      .image-upload-container {
        margin-bottom: 1rem;
      }

      .upload-area {
        border: 2px dashed #dee2e6;
        border-radius: 8px;
        padding: 2rem;
        text-align: center;
        cursor: pointer;
        transition: all 0.3s ease;
        background-color: #f8f9fa;
      }

      .upload-area:hover {
        border-color: #0d6efd;
        background-color: #e7f1ff;
      }

      .upload-icon {
        font-size: 3rem;
        color: #6c757d;
        display: block;
        margin-bottom: 1rem;
      }

      .image-preview img,
      .existing-image-preview img {
        max-width: 100%;
        max-height: 300px;
        object-fit: cover;
        border-radius: 8px;
      }

      .image-preview,
      .existing-image-preview {
        position: relative;
        display: inline-block;
      }
      .text-muted {
        color: #818d91 !important;
      }
    `,
  ],
})
export class ImageUploadComponent {
  @Input() existingImageUrl: string | null = null;
  @Output() fileSelected = new EventEmitter<File | null>();
  @Output() removeExisting = new EventEmitter<void>();

  imagePreview = signal<string | null>(null);
  error = signal<string | null>(null);
  selectedFile: File | null = null;

  onFileSelected(event: Event): void {
    const input = event.target as HTMLInputElement;
    if (input.files && input.files[0]) {
      const file = input.files[0];

      // Validate file type
      if (!file.type.startsWith('image/')) {
        this.error.set('Please select a valid image file');
        return;
      }

      // Validate file size (5MB)
      if (file.size > 5 * 1024 * 1024) {
        this.error.set('Image size must be less than 5MB');
        return;
      }

      this.error.set(null);
      this.selectedFile = file;

      // Show preview
      const reader = new FileReader();
      reader.onload = (e: any) => {
        this.imagePreview.set(e.target.result);
      };
      reader.readAsDataURL(file);

      // Emit file to parent
      this.fileSelected.emit(file);
    }
  }

  removeImage(): void {
    this.imagePreview.set(null);
    this.selectedFile = null;
    this.error.set(null);
    this.fileSelected.emit(null);
  }

  removeExistingImage(): void {
    this.removeExisting.emit();
  }
}
