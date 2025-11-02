# Cloover Playwright Test

## 📋 Prerequisites
- Node.js >= 18
- npm >= 9
- Playwright >= 1.43
- Chrome/Chromium browser installed

## ⚙️ Setup & Installation
```bash
npm install
npx playwright install
```

## ▶️ Run Tests
```bash
npm test
```

## 🧭 Notes
- Selectors use text-based + relative locators for robustness.
- Waits include explicit waits to ensure visibility before interaction.
- Dynamic toggles are handled using parent-relative locators to the text label.
