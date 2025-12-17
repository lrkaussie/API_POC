import { test, expect, APIRequestContext } from '@playwright/test';

/**
 * Advanced API Testing Examples
 * Demonstrates more complex testing scenarios
 */

test.describe('Advanced API Testing Scenarios', () => {
  
  // Test with custom headers
  test('API call with custom headers', async ({ request }) => {
    const response = await request.get('/posts/1', {
      headers: {
        'X-Custom-Header': 'test-value',
        'Authorization': 'Bearer dummy-token'
      }
    });
    
    expect(response.ok()).toBeTruthy();
  });

  // Chain API calls
  test('Chain multiple API calls', async ({ request }) => {
    // First, get a user
    const userResponse = await request.get('/users/1');
    const user = await userResponse.json();
    
    // Then, get all posts for that user
    const postsResponse = await request.get('/posts', {
      params: {
        userId: user.id
      }
    });
    
    expect(postsResponse.ok()).toBeTruthy();
    const posts = await postsResponse.json();
    
    // Verify all posts belong to the user
    posts.forEach((post: any) => {
      expect(post.userId).toBe(user.id);
    });
  });

  // Test with timeout
  test('API call with custom timeout', async ({ request }) => {
    const response = await request.get('/posts/1', {
      timeout: 5000 // 5 seconds timeout
    });
    
    expect(response.ok()).toBeTruthy();
  });

  // Parallel API calls
  test('Execute multiple API calls in parallel', async ({ request }) => {
    const [posts, users, comments] = await Promise.all([
      request.get('/posts'),
      request.get('/users'),
      request.get('/comments')
    ]);
    
    expect(posts.ok()).toBeTruthy();
    expect(users.ok()).toBeTruthy();
    expect(comments.ok()).toBeTruthy();
    
    const postsData = await posts.json();
    const usersData = await users.json();
    const commentsData = await comments.json();
    
    expect(postsData.length).toBeGreaterThan(0);
    expect(usersData.length).toBeGreaterThan(0);
    expect(commentsData.length).toBeGreaterThan(0);
  });

  // Complex data validation
  test('Validate complex nested data structure', async ({ request }) => {
    const response = await request.get('/users/1');
    const user = await response.json();
    
    // Validate nested address object
    expect(user.address).toBeDefined();
    expect(user.address.geo).toBeDefined();
    expect(parseFloat(user.address.geo.lat)).not.toBeNaN();
    expect(parseFloat(user.address.geo.lng)).not.toBeNaN();
    
    // Validate company object
    expect(user.company).toBeDefined();
    expect(user.company.name).toBeTruthy();
    expect(user.company.catchPhrase).toBeTruthy();
  });

  // Test data integrity across endpoints
  test('Verify data integrity across related endpoints', async ({ request }) => {
    const postId = 1;
    
    // Get a post
    const postResponse = await request.get(`/posts/${postId}`);
    const post = await postResponse.json();
    
    // Get comments for that post
    const commentsResponse = await request.get(`/posts/${postId}/comments`);
    const comments = await commentsResponse.json();
    
    // Verify all comments belong to the post
    comments.forEach((comment: any) => {
      expect(comment.postId).toBe(postId);
    });
  });

  // Test with request body validation
  test('POST with complex request body', async ({ request }) => {
    const complexPost = {
      title: 'Complex Test Post',
      body: 'This post has complex data',
      userId: 1,
      metadata: {
        tags: ['test', 'api', 'playwright'],
        priority: 'high',
        published: true
      }
    };

    const response = await request.post('/posts', {
      data: complexPost
    });
    
    expect(response.ok()).toBeTruthy();
    const result = await response.json();
    expect(result.title).toBe(complexPost.title);
  });

  // Test pagination (if API supports it)
  test('Handle pagination parameters', async ({ request }) => {
    const response = await request.get('/posts', {
      params: {
        _limit: 5,
        _page: 1
      }
    });
    
    expect(response.ok()).toBeTruthy();
    const posts = await response.json();
    expect(posts.length).toBeLessThanOrEqual(5);
  });
});

// Setup and teardown example
test.describe('API Tests with Setup and Teardown', () => {
  let createdPostId: number;
  
  test.beforeAll(async ({ request }) => {
    // Setup: Create a test post
    const response = await request.post('/posts', {
      data: {
        title: 'Setup Post',
        body: 'Created in beforeAll',
        userId: 1
      }
    });
    
    const post = await response.json();
    createdPostId = post.id;
  });
  
  test('Use data from setup', async ({ request }) => {
    // This test uses the post created in beforeAll
    expect(createdPostId).toBeDefined();
    
    const response = await request.get(`/posts/${createdPostId}`);
    expect(response.ok()).toBeTruthy();
  });
  
  test.afterAll(async ({ request }) => {
    // Cleanup: Delete the test post (if API supported actual deletion)
    if (createdPostId) {
      const response = await request.delete(`/posts/${createdPostId}`);
      expect(response.ok()).toBeTruthy();
    }
  });
});

