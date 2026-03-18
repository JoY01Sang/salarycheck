# SalaryCheck Kenya — True Take-Home Calculator

A free, accurate salary calculator for Kenyan working professionals. Enter your gross salary and instantly see your real take-home after all statutory deductions — PAYE, NHIF, NSSF, and Housing Levy — plus your truly spendable income after fixed expenses.

**Live demo →** *(https://salarycheck-seven.vercel.app/)*

---

## The Problem

Every working professional in Kenya earns a gross salary but spends their life confused about what they actually take home. Offer letters show one number, bank accounts show another — and nobody explains what happened in between.

Most people don't know their effective tax rate, their real hourly rate, or how much they actually have left after rent, transport, and loan repayments. SalaryCheck makes all of this instantly visible.

---

## Features

- PAYE calculation using 2024 Kenya Revenue Authority tax bands
- NHIF contribution lookup (income-based rates)
- NSSF Tier I & II calculation (2024 new rates)
- Housing Levy (1.5% of gross)
- Voluntary pension/provident fund input
- Fixed expenses breakdown (rent, transport, utilities, loans, insurance)
- Real take-home vs gross visualisation
- Financial runway score
- Real hourly rate calculation
- Daily / weekly / monthly / annual breakdown
- Full payslip summary view
- Mobile responsive

---

## Tax Rates Used (2024)

| Deduction | Rate / Basis |
|---|---|
| PAYE | KRA progressive bands: 10%, 25%, 30%, 35% |
| Personal Relief | KSh 2,400/month |
| NHIF | Income-based table (KSh 150 – KSh 1,700) |
| NSSF Tier I | 6% up to KSh 7,000 |
| NSSF Tier II | 6% on KSh 7,001 – KSh 36,000 |
| Housing Levy | 1.5% of gross |

---

## Design Decisions

### Why this problem?
Salary confusion is universal for Kenyan professionals. The gap between gross and net is significant — often 25–40% — yet no tool explains it clearly. This project turns a payslip into something you can actually understand.

### Aesthetic direction
Dark hero section for authority and contrast, warm off-white content area for readability. Monospace font for all numbers — financial data deserves precision typography. Bold, confident layout that feels like a professional tool, not a student project.

### UX patterns
- Two-screen flow: input → results. No clutter on entry.
- Tabbed results (Overview, Deductions, Breakdown) let users go as deep as they want
- Financial runway score gives an instant gut-check on financial health
- "Where your salary goes" bar chart makes the abstraction visual

---

## Tech Stack

| Tool | Purpose |
|---|---|
| React 18 | UI framework |
| CSS Modules | Scoped styling |
| Outfit + DM Mono | Typography |
| Vite | Build tool |

No external dependencies beyond React. Tax logic is pure JavaScript.

---

## Getting Started

```bash
git clone https://github.com/JoY01Sang/salarycheck.git
cd salarycheck
npm install
npm run dev
```

---

## Disclaimer

This calculator is for reference purposes only. Tax calculations are based on publicly available KRA, NHIF, and NSSF rates for 2024. For personalised tax advice, consult a certified tax professional or the Kenya Revenue Authority.

---

## Author

**Joy Chepkorir Sang**
[GitHub](https://github.com/JoY01Sang) · [joysang525@gmail.com](mailto:joysang525@gmail.com)

---

## License

MIT