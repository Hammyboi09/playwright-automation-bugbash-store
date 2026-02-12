# Playwright Login Automation Framework

UI automation framework for testing login functionality using Playwright with JavaScript.

## Project Structure

```
syook-playwright/
├── config/
│   └── constants.js          # Configuration constants
├── pages/
│   └── login.page.js          # Login page object model
├── test-data/
│   └── users.json             # Test data for different scenarios
├── tests/
│   ├── test-base.js           # Playwright fixtures
│   └── login.spec.js          # Login test scenarios
├── playwright.config.js       # Playwright configuration
└── package.json               # Project dependencies
```

## Prerequisites

- Node.js (v16 or higher)
- npm

## Installation

```bash
npm install
```

## Test Scenarios

The framework covers 6 comprehensive test scenarios:

### Positive Login (3 tests)
- Login as Admin
- Login as User  
- Login as Guest

### Negative Login (2 tests)
- Login with Invalid Email
- Login with Invalid Password

### Registration Flow (1 test)
- Register new user and login

## Running Tests

### Headless Mode (default)
```bash
npm test
```

### Headed Mode (with browser visible)
```bash
npm run test:headed
```

### UI Mode (interactive)
```bash
npm run test:ui
```

## Viewing Reports

After test execution, view the HTML report:

```bash
npm run report
```

## Features

- **Page Object Model (POM)**: Maintainable and reusable page objects
- **Data-Driven Testing**: Test data externalized in JSON format
- **Cross-Browser Testing**: Runs on Chromium and Firefox
- **Parallel Execution**: Tests run in parallel for faster execution
- **Auto-Waiting**: Playwright's built-in auto-waiting, no hard waits
- **Failure Artifacts**: Screenshots and videos captured on test failures
- **HTML Reports**: Detailed test execution reports

## Configuration

Base URL and other constants can be modified in `config/constants.js`:

```javascript
module.exports = {
  BASE_URL: 'https://bugbash.syook.com'
};
```

## Test Data

Test data is managed in `test-data/users.json` for easy maintenance and updates.
