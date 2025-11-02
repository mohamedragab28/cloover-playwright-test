Energy Savings Calculator – Playwright Automation Suite
End-to-end automated testing project built with Playwright to validate the full workflow of an Energy Savings Calculator — from page navigation to real-time savings calculation verification.
This test simulates real user interactions and ensures that the calculator behaves as expected across every step.
🚀 Tech Stack
Tool	Purpose
Node.js	Runtime environment
Playwright	Browser automation & testing
Chromium / Chrome	Browser under test
VS Code	Recommended IDE for editing & debugging
🧩 Test Scenario Overview
The automated suite performs the following real-world actions:
Open landing page → ensures the site loads successfully.
Navigate to the Energy page → verifies correct URL and heading.
Scroll to the “Your Savings” calculator → focuses on the interactive section.
Fill out inputs:
Postal Code → 10115
Base Fee → 20.00
Electricity Price → 0.40
Select Energy System → EV
Enable toggles:
✅ Dynamic Tariff
✅ Energy Manager
Wait for calculation results → confirms “Savings per month” is visible.
Validate results format → checks for value & percentage (e.g., €28.41 (52%)).
Parse numeric result → ensures amount ≥ 0.
⚙️ Setup & Installation
🧠 Before starting, make sure Node.js, npm, and Chrome are installed.
# 1️⃣ Clone or unzip the project
git clone <your_repo_url>
cd energy-calculator-test

# 2️⃣ Install dependencies
npm install

# 3️⃣ Install Playwright browsers
npx playwright install
▶️ Running the Tests
Run in headless mode (faster):
npm test
Run in headed mode (visible browser for debugging):
npx playwright test --headed
To watch step-by-step interactions, use:
npx playwright test --debug
🧭 Implementation Notes
Selectors:
Combination of text-based and relative locators (getByRole, getByText, locator(..)) for consistent element targeting.
Wait Strategies:
Explicit waits (expect(locator).toBeVisible()) ensure stability before interacting with any element.
Dynamic Toggles:
The Dynamic Tariff and Energy Manager buttons are custom Bubble.io components — not standard checkboxes — so they’re triggered via force clicks and parent-relative locators to ensure activation.
Assertions:
Validates that:
“Savings per month” is visible.
Text includes a euro amount and percentage.
Extracted numeric value is ≥ 0.
🧠 Example Output
When the test runs successfully, you’ll see:
✅ Navigated to Energy page
✅ Inputs filled successfully
✅ Toggles enabled
✅ Savings per month: €28.41 (52%)
✅ Test completed without errors

🧑‍💻 Author Notes
Built with ❤️ for automation excellence and clarity.
Designed to demonstrate strong QA automation fundamentals — clean code, structured waits, meaningful assertions, and developer-friendly documentation.
