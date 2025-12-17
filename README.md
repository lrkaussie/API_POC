# API Testing POC with TypeScript and Playwright

This is a Proof of Concept (POC) project demonstrating API testing using TypeScript and Playwright.

## 🚀 Features

- **TypeScript** for type-safe API testing
- **Playwright** for powerful API testing capabilities
- Example tests covering common API scenarios:
  - GET, POST, PUT, PATCH, DELETE requests
  - Query parameters
  - Request headers and authentication
  - Response validation
  - Error handling
  - Chained API calls
  - Parallel requests
  - Response time validation
  - Schema validation

## 📋 Prerequisites

- Node.js (v18 or higher recommended)
- npm or yarn

## 🛠️ Installation

1. Install dependencies:
```bash
npm install
```

2. Install Playwright browsers (optional, only needed if you want to use browser context):
```bash
npx playwright install
```

## 🧪 Running Tests

### Run all tests
```bash
npm test
```

### Run tests in UI mode (interactive)
```bash
npm run test:ui
```

### Run tests in headed mode
```bash
npm run test:headed
```

### Run tests in debug mode
```bash
npm run test:debug
```

### View test report
```bash
npm run report
```

## 📁 Project Structure

```
API_POC/
├── tests/
│   ├── example.api.spec.ts      # Basic API testing examples
│   └── advanced-api.spec.ts     # Advanced API testing scenarios
├── playwright.config.ts          # Playwright configuration
├── tsconfig.json                 # TypeScript configuration
├── package.json                  # Project dependencies
└── README.md                     # This file
```

## 📝 Test Examples

### Basic GET Request
```typescript
test('GET - Fetch all posts', async ({ request }) => {
  const response = await request.get('/posts');
  expect(response.ok()).toBeTruthy();
  expect(response.status()).toBe(200);
});
```

### POST Request with Data
```typescript
test('POST - Create a new post', async ({ request }) => {
  const response = await request.post('/posts', {
    data: {
      title: 'Test Post',
      body: 'Test content',
      userId: 1
    }
  });
  expect(response.status()).toBe(201);
});
```

### Chained API Calls
```typescript
test('Chain multiple API calls', async ({ request }) => {
  const userResponse = await request.get('/users/1');
  const user = await userResponse.json();
  
  const postsResponse = await request.get('/posts', {
    params: { userId: user.id }
  });
  expect(postsResponse.ok()).toBeTruthy();
});
```

## 🎯 API Endpoint

This POC uses [JSONPlaceholder](https://jsonplaceholder.typicode.com/) - a free fake REST API for testing.

Base URL: `https://jsonplaceholder.typicode.com`

## 🔧 Configuration

### Playwright Configuration
The `playwright.config.ts` file contains:
- Test directory location
- Base URL for API requests
- Timeout settings
- Reporters configuration
- Default headers

### TypeScript Configuration
The `tsconfig.json` file is configured for:
- ES2022 target
- Strict type checking
- Node module resolution
- Playwright types

## 📊 Test Reports

After running tests, you can view detailed HTML reports:
```bash
npm run report
```

Test results are also saved in JSON format in `test-results.json`.

## 🎓 Learning Resources

- [Playwright API Testing Documentation](https://playwright.dev/docs/api-testing)
- [TypeScript Documentation](https://www.typescriptlang.org/docs/)
- [JSONPlaceholder API Guide](https://jsonplaceholder.typicode.com/guide/)

## 💡 Tips

1. **Authentication**: Add authentication tokens in the `extraHTTPHeaders` section of `playwright.config.ts`
2. **Environment Variables**: Use `.env` files for different environments
3. **Parallel Execution**: Tests run in parallel by default for faster execution
4. **Retries**: Configure retries in `playwright.config.ts` for flaky tests
5. **Custom Matchers**: Create custom expect matchers for repeated validations

## 🚦 Next Steps

To adapt this POC for your own API:

1. Update the `baseURL` in `playwright.config.ts`
2. Add authentication headers if required
3. Create new test files based on your API endpoints
4. Add environment-specific configurations
5. Implement data fixtures for test data management

## 📄 License

ISC

## 👤 Author - Lohit K.

Created as a POC for API testing with TypeScript and Playwright

