# 🤖 AI Agent Testing Framework

An AI-powered test automation framework built using **Playwright, TypeScript, and Stagehand**. This framework combines traditional browser automation with AI-driven browser interactions to create flexible, maintainable, and intelligent automated tests.

The goal is to explore how AI agents can complement traditional automation by understanding natural-language instructions and interacting with web applications dynamically.

## 🚀 Project Overview

This framework supports two approaches to web application testing:

- **Traditional Automation:** Playwright-based automation using TypeScript, reusable page objects, and structured test cases.
- **AI Agent Automation:** Stagehand-based browser automation using natural-language instructions and AI-powered browser interactions.

Both approaches can be maintained within the same automation framework.

## 🛠️ Technology Stack

| Technology | Purpose |
|---|---|
| Playwright | Browser automation |
| TypeScript | Programming language |
| Stagehand | AI-powered browser automation |
| Gemini | AI model integration |
| Playwright Test | Test execution and assertions |
| Node.js | Runtime environment |
| dotenv | Environment configuration |
| Zod | Schema validation |
| GitHub Actions | CI/CD workflow integration |

## 📁 Project Structure

```text
Stagehand_AI/
│
├── .cursor/
│   └── rules/
│
├── .github/
│   └── workflows/
│
├── config/
│   └── stagehand.config.ts
│
├── pages/
│   └── Page Object Models
│
├── tests/
│   ├── Agent/
│   │   └── AI Agent test cases
│   │
│   └── UI/
│       └── Playwright test cases
│
├── utils/
│   └── stagehandManager/
│
├── .gitignore
├── package.json
├── package-lock.json
├── playwright.config.ts
├── tsconfig.json
└── README.md
```

## ✨ Key Features

### 1. Traditional Playwright Automation
- Browser automation using Playwright and TypeScript.
- Page Object Model (POM) architecture.
- Reusable page classes and methods.
- Locator-based interactions.
- Assertions and test validations.
- Cross-browser testing support through Playwright projects.

### 2. AI Agent Automation with Stagehand
- Natural-language-based browser interactions.
- AI-powered element identification.
- Dynamic web page interaction.
- Browser observation using Stagehand `observe()`.
- AI-driven browser actions using Stagehand capabilities.
- Reduced dependency on manually maintained locators for suitable scenarios.

### 3. Shared Agent Session Management
- Centralized Stagehand initialization.
- Reusable browser and page instances.
- Common session management.
- Centralized configuration.
- Proper browser session cleanup.

### 4. AI-Assisted Test Development
- Cursor AI for test code generation.
- Framework-specific Cursor rules.
- Reusable test generation guidelines.
- Human-reviewed test code before execution.

### 5. Test Reporting
- Playwright HTML reporting.
- Execution results and failure details.
- Screenshots, traces, and videos when configured.

## ⚙️ Installation and Setup

### Prerequisites

- Node.js and npm
- Git
- Visual Studio Code or another code editor
- Google Gemini API key

### Step 1: Clone the repository

```bash
git clone https://github.com/NidheeSharma/Stagehand_AI.git
```

### Step 2: Navigate to the project

```bash
cd Stagehand_AI
```

### Step 3: Install dependencies

```bash
npm install
```

### Step 4: Configure environment variables

Create a `.env` file in the project root.

```env
GEMINI_API_KEY=your_gemini_api_key
```

Replace the placeholder with your own API key.

**Security:** Never commit `.env` or expose API keys in GitHub.

## ▶️ Test Execution

### Traditional Playwright Tests

Run all configured Playwright tests:

```bash
npx playwright test
```

Run tests in headed mode:

```bash
npx playwright test --headed
```

Run tests using Chromium:

```bash
npx playwright test --project=chromium
```

Run a specific test file:

```bash
npx playwright test tests/UI/example.spec.ts
```

### AI Agent Tests

Run the Stagehand agent script through TSX:

```bash
npx tsx tests/Agent/first-agent.ts
```

Use the actual agent script path available in your project.

## 🧠 Traditional Automation vs AI Agent Automation

| Area | Playwright | Stagehand AI Agent |
|---|---|---|
| Interaction | Locators and selectors | Natural-language instructions and AI capabilities |
| Element identification | Explicit locators | AI-assisted observation |
| Test development | Code-based | Prompt-assisted |
| Execution | Deterministic scripts | AI-assisted browser actions |
| Maintenance | Locator updates may be needed | AI can adapt to some UI changes |
| Validation | Playwright assertions | Playwright assertions and application checks |

**Note:** AI-driven interactions do not guarantee deterministic results. Important business validations should use explicit assertions and controlled test data.

## 🎯 Application Under Test

The framework uses Automation Exercise as a sample application for exploring browser automation.

Application: https://automationexercise.com/

Potential testing areas:

- Homepage navigation
- User registration and login
- Product search
- Product details
- Cart management
- Checkout workflows
- Order placement

## 🔐 Security Guidelines

- Store API keys in environment variables.
- Keep `.env` excluded from Git.
- Never hardcode credentials in test scripts.
- Use `.env.example` for documenting required variables without actual secrets.

## 🔮 Future Enhancements

- AI-powered test case generation.
- Hybrid Playwright and Stagehand test execution.
- AI-assisted failure analysis.
- Intelligent locator recovery.
- API automation integration.
- Mobile automation integration.
- CI/CD execution with GitHub Actions.
- Enhanced reporting and test analytics.

## 👩‍💻 Author

**Nidhee Sharma**

QA Engineer | Automation Testing | Playwright | TypeScript | AI Agent Testing

GitHub: https://github.com/NidheeSharma

---

⭐ If you find this project useful, feel free to explore, fork, and contribute.

**Building the next generation of test automation with AI.**
