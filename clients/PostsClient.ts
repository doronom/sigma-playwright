import type { APIRequestContext } from '@playwright/test';
import { config } from '../core/config';
import type { NewPost } from '../data/postFactory';

export class PostsClient {
  constructor(private readonly request: APIRequestContext) {}

  getPost(id: number) {
    return this.request.get(`${config.apiUrl}/posts/${id}`);
  }

  createPost(post: NewPost) {
    return this.request.post(`${config.apiUrl}/posts`, { data: post });
  }
}
