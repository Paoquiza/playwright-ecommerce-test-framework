# Playwright E-Commerce Test Framework

[![Playwright Tests](https://github.com/Paoquiza/playwright-ecommerce-test-framework/actions/workflows/playwright.yml/badge.svg)](https://github.com/Paoquiza/playwright-ecommerce-test-framework/actions/workflows/playwright.yml)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.7-blue.svg)](https://www.typescriptlang.org/)
[![Playwright](https://img.shields.io/badge/Playwright-1.49-green.svg)](https://playwright.dev/)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

A production-grade E2E test automation framework built with **Playwright** and **TypeScript**, demonstrating best practices in test architecture, Page Object Model, custom fixtures, and CI/CD integration.

## Architecture

```
┌─────────────────────────────────────────────────────┐
│                    Test Specs                       │
│  (login, inventory, cart, checkout, navigation)     │
├─────────────────────────────────────────────────────┤
│                  Custom Fixtures                    │
│          (base.fixture + auth.fixture)              │
├──────────────┬──────────────┬───────────────────────┤
│  Page Objects│  Components  │    Test Data          │
│  (8 classes) │  (3 classes) │  (users, products,    │
│              │              │   checkout, messages) │
├──────────────┴──────────────┴───────────────────────┤
│              Utils & Helpers                        │
│        (toKebabCase, formatPrice, etc.)             │
├─────────────────────────────────────────────────────┤
│            Playwright Test Runner                   │
│     (Chromium, Firefox, WebKit, Mobile)             │
└─────────────────────────────────────────────────────┘
```

## Tech Stack

| Technology | Purpose |
|---|---|
| [Playwright](https://playwright.dev/) | Browser automation & testing |
| [TypeScript](https://www.typescriptlang.org/) | Type-safe test development |
| [GitHub Actions](https://github.com/features/actions) | CI/CD pipeline |
| [ESLint](https://eslint.org/) | Code linting |
| [Prettier](https://prettier.io/) | Code formatting |

## Features

- **Page Object Model** with abstract base class and `data-test` attribute selectors
- **Custom Playwright Fixtures** for dependency injection and pre-authentication
- **Typed Test Data** with const assertions for compile-time safety
- **Cross-Browser Testing** across Chromium, Firefox, WebKit + 2 mobile viewports
- **Test Tagging** with `@smoke`, `@regression`, and `@e2e` for selective execution
- **CI/CD Pipeline** with matrix strategy and artifact uploads
- **Nightly Regression** with scheduled runs and manual trigger
- **Auto Screenshots** on failure + Trace Viewer on first retry

## Test Coverage

| Feature | Tests | Tags |
|---|---|---|
| Login - Positive | 4 | `@smoke` |
| Login - Negative | 8 | `@regression` |
| Login - User Types | 5 | `@regression` |
| Inventory - Listing | 7 | `@smoke` |
| Inventory - Sorting | 5 | `@regression` |
| Inventory - Detail | 4 | `@regression` |
| Cart - Add | 4 | `@smoke` |
| Cart - Remove | 4 | `@regression` |
| Cart - Badge | 4 | `@regression` |
| Cart - Persistence | 5 | `@regression` |
| Checkout - Info | 7 | `@regression` |
| Checkout - Overview | 7 | `@regression` |
| Checkout - Complete | 5 | `@smoke` |
| Checkout - E2E | 2 | `@e2e` `@smoke` |
| Navigation - Sidebar | 6 | `@regression` |
| Navigation - Footer | 5 | `@regression` |
| Navigation - Routing | 4 | `@regression` |
| **Total** | **~86** | |

## Quick Start

### Prerequisites

- Node.js >= 18
- npm >= 9

### Installation

```bash
# Clone the repository
git clone https://github.com/Paoquiza/playwright-ecommerce-test-framework.git
cd playwright-ecommerce-test-framework

# Install dependencies
npm install

# Install Playwright browsers
npx playwright install --with-deps
```

### Running Tests

```bash
# Run all tests
npm test

# Run by browser
npm run test:chromium
npm run test:firefox
npm run test:webkit

# Run by tag
npm run test:smoke        # Quick validation
npm run test:regression   # Full regression
npm run test:e2e          # End-to-end flows

# Run mobile tests
npm run test:mobile

# Debug mode
npm run test:debug

# UI mode (interactive)
npm run test:ui

# Headed mode
npm run test:headed
```

### Viewing Reports

```bash
npm run report
```

## Project Structure

```
playwright-ecommerce-test-framework/
├── .github/workflows/          # CI/CD pipelines
├── src/
│   ├── pages/                  # Page Object Model (8 classes)
│   ├── components/             # Reusable UI components (3 classes)
│   ├── fixtures/               # Custom Playwright fixtures
│   ├── data/                   # Typed test data constants
│   └── utils/                  # Helper functions
├── tests/
│   ├── login/                  # Authentication tests
│   ├── inventory/              # Product catalog tests
│   ├── cart/                   # Shopping cart tests
│   ├── checkout/               # Checkout flow tests
│   └── navigation/             # Navigation & routing tests
├── playwright.config.ts        # Playwright configuration
└── tsconfig.json               # TypeScript configuration
```

## Target Application

Tests run against [SauceDemo](https://www.saucedemo.com/), a demo e-commerce application by Sauce Labs designed for testing practice.

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.
