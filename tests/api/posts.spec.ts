import { buildPost } from '../../data/postFactory';
import { test, expect } from '../../fixtures';

test.describe('Posts API', () => {
  test('returns a post by id', async ({ postsClient }) => {
    const response = await postsClient.getPost(1);

    expect(response.status()).toBe(200);
    expect(await response.json()).toMatchObject({
      id: 1,
      userId: 1,
      title: expect.any(String),
      body: expect.any(String),
    });
  });

  test('creates a post', async ({ postsClient }) => {
    const post = buildPost();

    const response = await postsClient.createPost(post);

    expect(response.status()).toBe(201);
    expect(await response.json()).toMatchObject({ ...post, id: expect.any(Number) });
  });
});
