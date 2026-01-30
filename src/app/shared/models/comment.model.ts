export interface PostComment {
  _id: string;
  postId: string;
  name: string;
  email: string;
  body: string;
  createdAt: Date;
}

export interface CreateCommentDto {
  postId: string;
  name: string;
  email: string;
  body: string;
}
