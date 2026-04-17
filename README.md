# ALBERT Test Automation Framework

A comprehensive Playwright-based test automation framework for the ALBERT application, supporting both web UI and API testing with enterprise-grade features.

## 🚀 Features

- **Web UI Testing** - Complete end-to-end test coverage
- **API Testing** - RESTful API validation and integration
- **Page Object Model** - Clean, maintainable test architecture
- **Multi-Environment Support** - Dev and Stage configurations
- **Allure Reporting** - Beautiful, detailed test reports
- **Automated Authentication** - Seamless login handling
- **Data Management** - Dynamic test data generation and cleanup
- **CI/CD Ready** - Jenkins and CircleCI integration

## 📋 Prerequisites

- **Node.js** (v18 or higher)
- **npm** package manager
- **Git** for version control

## 🛠️ Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd albert_invent_poc
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment configuration**
   ```bash
   # Copy and configure environment files
   cp config/stage_config.env.example config/stage_config.env
   cp config/dev_config.env.example config/dev_config.env
   ```

## 🏗️ Project Structure

```
albert_invent_poc/
├── api/                    # API testing layer
│   ├── clients/           # API client classes (Auth, Project, etc.)
│   ├── context/           # API context management
│   ├── payloads/          # Request payload templates
│   └── headers/           # Request headers
├── pageobjects/           # Page Object Model
│   ├── pages/            # Page classes with business logic
│   └── locators/         # Element locators (separated from logic)
├── tests/                # Test specifications
│   ├── web/              # UI tests (Login, Project, Worksheet, etc.)
│   └── api/              # API tests (CRUD operations)
├── fixture/              # Test fixtures and setup
│   ├── web.fixture.js    # UI test authentication setup
│   └── api.fixture.js    # API test setup with data creation
├── utils/                # Utility functions
│   ├── authHelper.js     # Authentication utilities
│   ├── env.util.js       # Environment management
│   └── uiHelper.js       # UI interaction helpers
├── config/               # Environment configurations
│   ├── stage_config.env  # Staging environment
│   └── dev_config.env    # Development environment
├── testdata/             # Test data files
│   ├── testdata.json     # Static test data
│   └── fechedCreatedData.json # Dynamic test data
└── specs/                # Additional test specifications
```

## ⚙️ Configuration

### Environment Setup

1. **Configure environment variables** in `config/stage_config.env`:

```env
# WEB DATA
BASE_URL=https://albertinvent.com/
email=your-email@domain.com
CODE=your-auth-code

# API DATA
BASE_URL_API=https://albertinvent.com/api
API_USERNAME=your-api-username
API_PASSWORD=your-api-password
COMPANY_ID=your-company-id
```

2. **Environment switching** - Set the `ENV` environment variable:

```bash
# Default: stage
export ENV=stage

# Use development environment
export ENV=dev
```

## 🧪 Running Tests

### Web UI Tests

```bash
# Run all web tests
npx playwright test tests/web/

# Run specific test file
npx playwright test tests/web/LoginLogout.spec.js

# Run with specific tags
npx playwright test --grep "@smoke"

# Run in headed mode (visible browser)
npx playwright test --headed

# Run with specific browser
npx playwright test --project=chromium
```

### API Tests

```bash
# Run all API tests
npx playwright test tests/api/

# Run specific API test
npx playwright test tests/api/projectCreation.spec.js

# Run with debug output
DEBUG=* npx playwright test tests/api/
```

### Test Categories

- **@smoke** - Critical functionality tests
- **@regression** - Full regression suite
- **@TCxxx** - Specific test case identifiers

## 📊 Reporting

### Allure Reports

```bash
# Generate Allure report
npm run allure:generate

# Open Allure report
npm run allure:open

# Serve Allure report (live updates)
npm run allure:serve

# Clean old reports
npm run allure:clean

# Clean all test artifacts
npm run clean:all
```

### Playwright HTML Report

```bash
# Open Playwright HTML report
npx playwright show-report
```

## 🔧 Development Guidelines

### Page Object Model Rules

1. **Separation of Concerns**
   - Locators in `locators/` directory
   - Page logic in `pages/` directory
   - No inline locators in page methods

2. **Method Organization**
   - **Action Methods**: `clickButton()`, `selectOption()`
   - **Verification Methods**: `verifyElementVisible()`
   - **Business Methods**: `completeBusinessFlow()`

3. **Test File Standards**
   - Tests call only business-level methods
   - Use descriptive test names
   - Include proper test tags

### Code Example

```javascript
// ✅ GOOD: Business-level method in test
webTest('Create and verify project', { tag: ['@smoke'] }, async ({ page }) => {
  const basePage = new BasePage(page);
  await basePage.Project.createProjectWithTemplate();
  await basePage.Project.verifyProjectCreated();
});

// ❌ BAD: Direct locator access in test
webTest('Bad example', async ({ page }) => {
  await page.locator('#button').click();
  await page.locator('#input').fill('text');
});
```

## 🎯 Test Coverage Areas

### Web UI Tests
- **Authentication** - Login/Logout flows
- **Project Management** - Create, edit, delete projects
- **Worksheet Operations** - Data entry and calculations
- **Notebook Functionality** - Scientific notebook features
- **Report Generation** - Create and export reports
- **Inventory Management** - Material and equipment tracking
- **Dashboard Interactions** - Overview and analytics
- **E-Signature Workflows** - Digital signature processes

### API Tests
- **Authentication** - JWT token management
- **Project CRUD** - Complete project lifecycle
- **Report Operations** - Generation and deletion
- **Inventory Management** - Material tracking
- **Location Management** - Geographic and facility data

## 🐛 Debugging

### Debug Mode

```bash
# Run with Playwright Inspector
npx playwright test --debug

# Run with trace viewer
npx playwright test --trace on

# Run with specific timeout
npx playwright test --timeout=60000
```

### Common Issues

1. **Authentication Failures**
   - Check environment configuration
   - Verify credentials in config files
   - Ensure proper JWT token handling

2. **Element Not Found**
   - Verify locators in locators files
   - Check for dynamic content loading
   - Use proper wait strategies

3. **API Test Failures**
   - Verify API base URL configuration
   - Check authentication tokens
   - Validate payload structures

## 🔄 CI/CD Integration

### CircleCI Configuration

`.circleci/` directory contains CircleCI configuration with:
- Multi-browser testing
- Artifact collection
- Report publishing

## 📝 Test Data Management

### Dynamic Web Test Data
- Located in `testdata/testdata.json`
- Environment-specific configurations
- Reusable test scenarios

### Dynamic API Test Data
- Generated using Faker.js
- Automatically cleaned up after tests
- Stored in `testdata/fechedCreatedData.json`

### File Upload Tests
- Sample files in `testdata/` directory
- Support for images, documents, and text files

## 🤝 Contributing

1. **Follow coding standards** defined in `AI_RULES.md`
2. **Create atomic methods** in page objects
3. **Add proper test tags** for categorization
4. **Update documentation** for new features
5. **Run full test suite** before submitting

## 📚 Key Dependencies

- **@playwright/test** (v1.58.1) - Test runner
- **allure-playwright** (v3.4.5) - Reporting
- **@faker-js/faker** (v10.3.0) - Test data generation
- **dotenv** (v17.2.4) - Environment management

## 📞 Support

For framework-related issues:
1. Check `AI_RULES.md` for coding guidelines
2. Review existing test patterns in the codebase
3. Consult Allure reports for test failure details
4. Verify environment configurations

---

**Last Updated**: March 2026  
**Framework Version**: 1.0.0  
**Maintained by**: ALBERT QA Team
