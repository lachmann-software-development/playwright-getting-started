# Playwright Demo

Ett "Hello World"-repo för att testa Playwright end-to-end tester.

---

## Installation

#### Klona repot

   ```bash
   git clone https://github.com/lachmann-software-development/playwright-getting-started
   ```
   alternativt hämta hem projektet som en zip fil

#### Setup

kräver npm och nodejs installerat

```bash
cd playwright-demo
npm install
```

Installera Playwrights webbläsare (behövs enbart göras första gången)

```bash
npx playwright install
```

#### Kör test

```bash
npm test
```

Kör tester i UI-läge

```bash
npm run test:ui
```

#### Skapa egna tester med codegen

```bash
npm run codegen
```

1. Klicka runt på sajten →
2. Playwright kod som genereras visas i terminalen.

Kopiera in den kod som genereras i en ny .spec.ts-fil under `tests/`
