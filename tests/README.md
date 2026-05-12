# OrangeHRM Playwright Automation Suite

A beginner-friendly end-to-end test automation project using **Playwright** and **JavaScript**, built to demonstrate QA automation skills on a real-world HR web application.

---

## 🌐 Application Under Test
**OrangeHRM Demo** — https://opensource-demo.orangehrmlive.com  
A publicly available HR Management System demo used for QA practice.

---

## 🧪 Test Cases Covered

| Test ID | Module      | Test Scenario                              |
|---------|-------------|---------------------------------------------|
| TC01    | Login       | Valid login with correct credentials        |
| TC02    | Login       | Invalid login with wrong password           |
| TC03    | Login       | Invalid login with wrong username           |
| TC04    | Login       | Empty fields validation                     |
| TC05    | Login       | Login page elements visibility check        |
| TC06    | Login       | Logout functionality after login            |
| TC07    | Dashboard   | Dashboard loads with key widgets            |
| TC08    | Navigation  | Navigate to Employee List via PIM menu      |
| TC09    | Search      | Employee search by name                     |
| TC10    | Navigation  | Navigate to My Info page                    |

---

## 🛠️ Tech Stack

- **Playwright** — Automation framework
- **JavaScript** — Programming language
- **Node.js** — Runtime environment
- **HTML Reporter** — Built-in Playwright test reporting

---

## 🚀 How to Run

### Prerequisites
- Node.js installed (https://nodejs.org)
- VS Code (recommended)

### Setup Steps

```bash
# Step 1: Clone the repository
git clone https://github.com/YOUR_USERNAME/orangehrm-playwright-tests.git

# Step 2: Go into the project folder
cd orangehrm-playwright-tests

# Step 3: Install dependencies
npm install

# Step 4: Install Playwright browsers
npx playwright install

# Step 5: Run all tests
npm test
```

### View the HTML Report
```bash
npm run test:report
```

---

## 📁 Project Structure

```
orangehrm-playwright/
│
├── tests/
│   ├── login.spec.js        # TC01–TC06: Login module tests
│   └── dashboard.spec.js    # TC07–TC10: Dashboard & navigation tests
│
├── playwright.config.js     # Playwright configuration
├── package.json             # Project dependencies
└── README.md                # This file
```

---

## 👩‍💻 Author
**Harshitha S** — Quality Engineer  
ISTQB Certified | Manual & Automation Testing  
[LinkedIn](https://www.linkedin.com/in/harshitha-s-89760226a)
