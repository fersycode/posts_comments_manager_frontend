export interface Post {
  _id: string;
  title: string;
  body: string;
  author: string;
  image?: string | null;
  createdAt: Date;
  updatedAt: Date;
}

export interface CreatePostDto {
  title: string;
  body: string;
  author: string;
  image?: string | null;
}

export interface UpdatePostDto {
  title?: string;
  body?: string;
  author?: string;
  image?: string | null;
}
