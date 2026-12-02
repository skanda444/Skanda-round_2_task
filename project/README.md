# Loan EMI Calculator

A responsive, browser-based calculator for estimating a loan's equated monthly
installment (EMI) and total cost. Enter a loan amount, annual interest rate, and
repayment tenure to see the estimate update immediately.

## Features

- Calculates the monthly EMI, total interest, and total amount payable.
- Shows the principal as a percentage of the total payment.
- Formats amounts as Indian rupees (INR) using Indian number grouping.
- Validates the input values and explains invalid or out-of-range entries.
- Displays the tenure in years and months when applicable.
- Provides a reset button to restore the example values.
- Adapts its layout for small and larger screens.

### Input ranges and starting values

| Input | Starting value | Allowed values |
| --- | ---: | --- |
| Loan amount | ₹500,000 | ₹1,000 to ₹100,000,000 |
| Annual interest rate | 8.5% | 0.1% to 100% |
| Tenure | 60 months | 1 to 360 whole months |

## EMI calculation

The calculator uses the standard fixed-rate EMI formula:

```text
EMI = P × r × (1 + r)^n / ((1 + r)^n − 1)
```

Where:

- `P` is the principal loan amount.
- `r` is the monthly interest rate (annual rate divided by 12 and by 100).
- `n` is the repayment tenure in months.

Total payment is calculated as `EMI × n`; total interest is total payment minus
the principal.

These figures are estimates, not a loan offer. A lender's actual schedule may
differ due to fees, payment dates, rate changes, rounding, or other loan terms.

## Requirements

- Node.js (20.19+ or 22.12+)
- npm

## Getting started

Open a terminal in this project directory and install the locked dependencies:

```powershell
npm.cmd ci
```

Start the development server:

```powershell
npm.cmd run dev
```

Open the local URL printed by Vite, usually `http://localhost:5173/`. In
PowerShell, use `npm.cmd` if the `npm` command is blocked by the script
execution policy. In other terminals, use `npm ci` and `npm run dev`.

Stop the development server with **Ctrl+C**.

## Available commands

Run these commands from the project directory:

| Command | Description |
| --- | --- |
| `npm.cmd run dev` | Start the Vite development server. |
| `npm.cmd run build` | Create a production build in `dist/`. |
| `npm.cmd run preview` | Preview the production build locally. Run the build first. |
| `npm.cmd run lint` | Run ESLint. |
| `npm.cmd run typecheck` | Type-check the application TypeScript. |

Use `npm` instead of `npm.cmd` in shells where the `npm` command works
directly.

## Technology

- React 18
- TypeScript
- Vite
- Tailwind CSS
- Lucide React icons

The calculator currently performs its calculations in the browser and does not
require a backend or external API.

## Project structure

```text
project/
├── index.html                    # HTML entry point
├── package.json                  # Dependencies and npm scripts
├── package-lock.json             # Locked dependency versions
├── vite.config.ts                # Vite configuration and @ source alias
├── tailwind.config.js            # Tailwind CSS configuration
└── src/
    ├── main.tsx                  # React application bootstrap
    ├── App.tsx                   # Root application component
    ├── index.css                 # Tailwind CSS directives
    └── components/
        └── EmiCalculator.tsx     # Inputs, validation, and EMI results
```
