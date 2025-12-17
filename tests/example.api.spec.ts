import { test, expect } from '@playwright/test';

/**
 * API Testing POC using Playwright
 * This demonstrates various API testing scenarios
 */

test.describe('JSONPlaceholder API Tests', () => {
  
  // GET Request Example
  test('GET - Fetch all posts', async ({ request }) => {
    const response = await request.get('/posts');
    
    expect(response.ok()).toBeTruthy();
    expect(response.status()).toBe(200);
    
    const posts = await response.json();
    expect(Array.isArray(posts)).toBeTruthy();
    expect(posts.length).toBeGreaterThan(0);
  });

  // GET Request with ID
  test('GET - Fetch single post by ID', async ({ request }) => {
    const postId = 1;
    const response = await request.get(`/posts/${postId}`);
    
    expect(response.ok()).toBeTruthy();
    expect(response.status()).toBe(200);
    
    const post = await response.json();
    expect(post).toHaveProperty('id', postId);
    expect(post).toHaveProperty('title');
    expect(post).toHaveProperty('body');
    expect(post).toHaveProperty('userId');
  });

  // POST Request Example
  test('POST - Create a new post', async ({ request }) => {
    const newPost = {
      title: 'Test Post',
      body: 'This is a test post created via Playwright API testing',
      userId: 1
    };

    const response = await request.post('/posts', {
      data: newPost
    });
    
    expect(response.ok()).toBeTruthy();
    expect(response.status()).toBe(201);
    
    const createdPost = await response.json();
    expect(createdPost).toHaveProperty('id');
    expect(createdPost.title).toBe(newPost.title);
    expect(createdPost.body).toBe(newPost.body);
    expect(createdPost.userId).toBe(newPost.userId);
  });

  // PUT Request Example
  test('PUT - Update an existing post', async ({ request }) => {
    const updatedPost = {
      id: 1,
      title: 'Updated Title',
      body: 'Updated body content',
      userId: 1
    };

    const response = await request.put('/posts/1', {
      data: updatedPost
    });
    
    expect(response.ok()).toBeTruthy();
    expect(response.status()).toBe(200);
    
    const result = await response.json();
    expect(result.title).toBe(updatedPost.title);
    expect(result.body).toBe(updatedPost.body);
  });

  // PATCH Request Example
  test('PATCH - Partially update a post', async ({ request }) => {
    const partialUpdate = {
      title: 'Patched Title'
    };

    const response = await request.patch('/posts/1', {
      data: partialUpdate
    });
    
    expect(response.ok()).toBeTruthy();
    expect(response.status()).toBe(200);
    
    const result = await response.json();
    expect(result.title).toBe(partialUpdate.title);
  });

  // DELETE Request Example
  test('DELETE - Delete a post', async ({ request }) => {
    const response = await request.delete('/posts/1');
    
    expect(response.ok()).toBeTruthy();
    expect(response.status()).toBe(200);
  });

  // Query Parameters Example
  test('GET - Fetch posts with query parameters', async ({ request }) => {
    const response = await request.get('/posts', {
      params: {
        userId: 1
      }
    });
    
    expect(response.ok()).toBeTruthy();
    const posts = await response.json();
    
    // Verify all posts belong to userId 1
    posts.forEach((post: any) => {
      expect(post.userId).toBe(1);
    });
  });

  // Response Headers Validation
  test('Validate response headers', async ({ request }) => {
    const response = await request.get('/posts/1');
    
    expect(response.headers()['content-type']).toContain('application/json');
    expect(response.headers()).toHaveProperty('date');
  });

  // Error Handling - 404 Not Found
  test('Handle 404 error for non-existent resource', async ({ request }) => {
    const response = await request.get('/posts/99999');
    
    expect(response.status()).toBe(404);
    expect(response.ok()).toBeFalsy();
  });

  // Response Time Check
  test('Verify API response time is acceptable', async ({ request }) => {
    const startTime = Date.now();
    const response = await request.get('/posts/1');
    const endTime = Date.now();
    const responseTime = endTime - startTime;
    
    expect(response.ok()).toBeTruthy();
    expect(responseTime).toBeLessThan(2000); // Should respond within 2 seconds
  });

  // Schema Validation Example
  test('Validate response schema structure', async ({ request }) => {
    const response = await request.get('/posts/1');
    const post = await response.json();
    
    // Validate schema structure
    expect(typeof post.id).toBe('number');
    expect(typeof post.title).toBe('string');
    expect(typeof post.body).toBe('string');
    expect(typeof post.userId).toBe('number');
  });
});

test.describe('Users API Tests', () => {
  
  test('GET - Fetch all users', async ({ request }) => {
    const response = await request.get('/users');
    
    expect(response.ok()).toBeTruthy();
    const users = await response.json();
    
    expect(Array.isArray(users)).toBeTruthy();
    expect(users.length).toBeGreaterThan(0);
    
    // Validate user structure
    const firstUser = users[0];
    expect(firstUser).toHaveProperty('id');
    expect(firstUser).toHaveProperty('name');
    expect(firstUser).toHaveProperty('email');
    expect(firstUser).toHaveProperty('address');
  });

  test('GET - Fetch user with nested objects', async ({ request }) => {
    const response = await request.get('/users/1');
    const user = await response.json();
    
    expect(user).toHaveProperty('address');
    expect(user.address).toHaveProperty('street');
    expect(user.address).toHaveProperty('city');
    expect(user.address).toHaveProperty('geo');
    expect(user.address.geo).toHaveProperty('lat');
    expect(user.address.geo).toHaveProperty('lng');
  });
});

