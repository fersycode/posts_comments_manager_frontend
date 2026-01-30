import { Component, OnInit, effect } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { PostsService } from '../../services/posts.service';
import { LoadingSpinnerComponent } from '../../../../shared/components/loading-spinner.component';
import { EmptyStateComponent } from '../../../../shared/components/empty-state.component';
import { SearchBarComponent } from '../../components/search-bar.component';
import { PostCardComponent } from '../../components/post-card/post-card.component';

@Component({
  selector: 'app-post-list',
  standalone: true,
  imports: [
    CommonModule,
    RouterLink,
    FormsModule,
    LoadingSpinnerComponent,
    EmptyStateComponent,
    //PostCardComponent,
    PostCardComponent,
    SearchBarComponent,
  ],
  templateUrl: './post-list.component.html',
  styleUrl: './post-list.component.css',
})
export class PostListComponent implements OnInit {
  constructor(public postsService: PostsService) {
    effect(() => {
      console.log('Search term changed:', this.postsService.searchTerm());
    });
  }

  ngOnInit(): void {
    this.loadPosts();
  }

  loadPosts(): void {
    this.postsService.loadPosts().subscribe();
  }

  onSearch(term: string): void {
    this.postsService.setSearchTerm(term);
  }

  clearSearch(): void {
    this.postsService.clearSearch();
  }

  deletePost(id: string, title: string): void {
    if (confirm(`Are you sure you want to delete "${title}"?`)) {
      this.postsService.deletePost(id).subscribe();
    }
  }
}
