# Posts & Comments Manager - Frontend

Modern Angular application for managing posts and comments with a clean, responsive UI.

## Technologies

- **Angular 18+** - Modern web framework
- **TypeScript** - Type-safe JavaScript
- **Bootstrap 5** - UI framework
- **Bootstrap Icons** - Icon library
- **RxJS** - Reactive programming
- **Angular Signals** - Modern state management
- **Reactive Forms** - Form handling with validation

## Prerequisites

- Node.js 18+
- npm or yarn
- Angular CLI 18+
- Backend API running on `http://localhost:3000`

## Installation

```bash
# Install Angular CLI globally (if not installed)
npm install -g @angular/cli

# Install dependencies
npm install

# Install Bootstrap (if not already installed)
npm install bootstrap
```

## Configuration

### Environment Setup

Update `src/environments/environment.ts`:

```typescript
export const environment = {
  production: false,
  apiUrl: 'http://localhost:3000',
};
```

For production, update `src/environments/environment.prod.ts`:

```typescript
export const environment = {
  production: true,
  apiUrl: 'https://production-api.com',
};
```

## Running the Application

```bash
# Development server
ng serve

# Development server with auto-open browser
ng serve --open

# Production build
ng build --configuration production
```

The application will be available at `http://localhost:4200`

## Features

### Core Features

- **Posts Management**
  - Create, read, update, delete posts
  - Bulk post creation
  - Image upload support
  - Responsive card layout

- **Comments System**
  - Add comments to posts
  - Delete comments
  - Real-time updates
  - Email validation

- **Authentication**
  - User registration
  - Login with JWT
  - Protected routes
  - Token-based authentication

- **Image Upload**
  - Drag & drop image upload
  - Image preview
  - File validation (type & size)
  - Support for JPG, PNG, GIF, WEBP

### UI/UX Features

- **Modern Design**
  - Clean and intuitive interface
  - Bootstrap 5 styling
  - Responsive design (mobile-first)
  - Smooth animations and transitions

- **User Feedback**
  - Loading states
  - Success/error notifications
  - Empty states
  - Confirmation dialogs

- **Search & Filter**
  - Real-time search across title, content, and author
  - Search term highlighting
  - Result count display

### Technical Features

- **State Management**
  - Angular Signals for reactive state
  - Computed signals for derived data
  - Effect for side effects

- **RxJS Operators**
  - `switchMap` - Cancel previous requests
  - `tap` - Side effects
  - `catchError` - Error handling
  - `delay` - UX improvements
  - `retry` - Request retry logic

- **Form Validation**
  - Reactive forms with validators
  - Custom validation messages
  - Real-time validation feedback
  - Character counters

- **Error Handling**
  - Global HTTP interceptor
  - User-friendly error messages
  - Automatic error notifications
  - Error mapping service

## Available Components

### Shared Components

#### Loading Spinner

```html
<app-loading-spinner
  message="Loading posts..."
  [showMessage]="true"
  size="3"
  color="primary"
  [minHeight]="400"
></app-loading-spinner>
```

#### Empty State

```html
<app-empty-state
  icon="📭"
  title="No posts found"
  message="Try creating your first post"
  buttonText="Create Post"
  buttonLink="/posts/new"
  buttonIcon="bi bi-plus-circle"
></app-empty-state>
```

#### Alert

```html
<app-alert
  message="Post created successfully!"
  type="success"
  [dismissible]="true"
  icon="bi-check-circle"
  (dismissed)="onAlertDismissed()"
></app-alert>
```

#### Image Upload

```html
<app-image-upload
  [existingImageUrl]="imageUrl"
  (fileSelected)="onFileSelected($event)"
  (removeExisting)="onRemoveImage()"
></app-image-upload>
```

### Pipes

```html
<!-- Custom Date Pipe -->
{{ post.createdAt | customDate:'short' }}
<!-- Jan 30, 2024 -->
{{ post.createdAt | customDate:'medium' }}
<!-- January 30, 2024 -->
{{ post.createdAt | customDate:'long' }}
<!-- January 30, 2024, 10:30 AM -->

<!-- Truncate Pipe -->
{{ post.body | truncate:150 }} {{ post.body | truncate:100:'...' }}
```

### Directives

```html
<!-- Auto Focus -->
<input appAutoFocus placeholder="Search..." />

<!-- Click Outside -->
<div class="dropdown" appClickOutside (clickOutside)="closeDropdown()">
  <!-- dropdown content -->
</div>

<!-- Debounce Click -->
<button appDebounceClick [debounceTime]="500" (debounceClick)="onSave()">Save</button>
```

## API Integration

The frontend connects to the NestJS backend API at `http://localhost:3000`.

## Key Features Implementation

### Angular Signals

```typescript
// In Posts Service
posts = signal<Post[]>([]);
loading = signal<boolean>(false);
searchTerm = signal<string>('');

// Computed signal for filtering
filteredPosts = computed(() => {
  const term = this.searchTerm().toLowerCase();
  if (!term) return this.posts();
  return this.posts().filter(
    (post) => post.title.toLowerCase().includes(term) || post.body.toLowerCase().includes(term),
  );
});
```

### Reactive Forms

```typescript
postForm = this.fb.group({
  title: ['', [Validators.required, Validators.minLength(3)]],
  body: ['', [Validators.required, Validators.minLength(10)]],
  author: ['', Validators.required],
});
```

### RxJS Integration

```typescript
loadPosts(): Observable<ApiResponse<Post[]>> {
  return this.apiService.get<ApiResponse<Post[]>>('/posts').pipe(
    delay(300),           // Smooth UX
    tap(response => {     // Update state
      this.posts.set(response.data);
      this.loading.set(false);
    }),
    catchError(error => { // Handle errors
      this.loading.set(false);
      return of({ success: false, data: [] });
    })
  );
}
```

## Build

```bash
# Development build
ng build

# Production build
ng build --configuration production

# Build with stats
ng build --stats-json
```

Build artifacts will be stored in the `dist/` directory.

## Styling

The application uses Bootstrap 5 for styling with custom overrides in `styles.css`.

### Key Style Features

- Custom color scheme
- Smooth animations
- Card hover effects
- Loading states
- Empty states
- Responsive breakpoints

### Bootstrap Icons

Icons are loaded via CDN in `index.html`:

## Security

- JWT token stored in localStorage
- HTTP interceptor adds token to requests
- Protected routes with guards
- XSS protection with DomSanitizer
- CSRF protection enabled

## Resources

- [Angular Documentation](https://angular.dev)
- [Bootstrap 5 Documentation](https://getbootstrap.com/docs/5.3)
- [RxJS Documentation](https://rxjs.dev)
- [TypeScript Documentation](https://www.typescriptlang.org/docs)

## Development Guidelines

### Code Style

- Use Angular style guide
- Use TypeScript strict mode
- Use standalone components
- Use signals for state management
- Use RxJS operators appropriately

### Component Structure

```typescript
@Component({
  selector: 'app-component-name',
  standalone: true,
  imports: [...],
  templateUrl: './component.html',
  styleUrl: './component.css'
})
```

## Deployment

### Build for Production

```bash
ng build --configuration production
```

### Deploy to Static Hosting

The `dist/` folder can be deployed to:

- Netlify
- Vercel
- GitHub Pages
- Firebase Hosting
- AWS S3
- Azure Static Web Apps

### Environment Variables

Update production API URL in `environment.prod.ts` before building.

## License

This project is part of a technical assessment.

## Contributors

- Frontend Developer: Fersy Martínez
- Backend Developer: Fersy Martínez

## Acknowledgments

Built with Angular 18, Bootstrap 5, and modern web technologies.

---

**Note:** This is a full-stack application. Make sure the backend is running before starting the frontend.

For backend setup, see the backend README.md file.
