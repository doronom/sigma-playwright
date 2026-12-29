import { randomUUID } from 'node:crypto';

export type NewPost = { title: string; body: string; userId: number };

export const buildPost = (overrides: Partial<NewPost> = {}): NewPost => ({
  title: `post-${randomUUID()}`,
  body: 'created by sigma-playwright',
  userId: 1,
  ...overrides,
});
