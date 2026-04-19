# 🗳 Electoral Analytics — Predictive Political Strategy Matrix

A multi-dimensional electoral analytics tool that compares political candidates and forecasts their **Probability of Win (PoW)** using OSINT data, demographic mapping, and weighted scoring.

## Features

- **Candidate Comparison Matrix** — Score 2–4 candidates across 6 key factors
- **Weighted PoW Forecasting** — Probability of Win with adjustable factor weights
- **Swing Voter Modeling** — Real-time PoW adjustment based on undecided voter %
- **Turnout Scenario Analysis** — Base / Low / High turnout forecasts
- **Demographic Mapping** — Constituency-level religious & caste base pie charts
- **OSINT Profiles** — Legislative record, fund utilization, social media, victory margins
- **Multi-Factor Radar Chart** — Visual head-to-head comparison
- **Export** — CSV download + PDF/Print report

## Factors Analyzed

| Factor | Description |
|---|---|
| Incumbency Effect | Positive/negative impact of being the sitting MP |
| Party Strength | National vs regional party presence |
| Past Work (OSINT) | Legislative record, fund utilization |
| Personal Base | Previous victory margins, local influence |
| Religious/Caste Base | Community voting block strength |
| Digital Sentiment | Social media & public perception |

## Tech Stack

- **React 18 + TypeScript**
- **Vite** (build tool)
- **Recharts** (radar, bar, pie charts)

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173)

## Problem Statement

Built for **Problem Statement 5: Multi-Dimensional Matrix for Predictive Electoral Analytics** — helping political strategists synthesize OSINT into actionable insights using a unified comparative matrix.
