<p align="center">
  <img src="./assets/readme-hero.svg" width="100%" alt="final-code-hvac — Project Banner" />
</p>

# CRPF IT System Log Analyzer (legacy repo name: final-code-hvac)

## Detailed Summary

Full-stack IT log analysis and threat-detection platform (built originally as the CRPF IT Log Analysis System despite the legacy `final-code-hvac` repository name). Combines an Express backend with blockchain integrity anchoring (Ganache/Truffle) and Moralis IPFS storage, a Next.js admin panel (`admin/`), a Vite/React demo app (`demoapp/`), and a regression-based ML threat-detection notebook (`ml/threat-detection.ipynb`).

## Architecture / Flow Diagram

```mermaid
flowchart LR
  DEMO["Demo App (Vite + React)"] --> API["Express Backend (backend/index.js)"]
  ADMIN["Admin Portal (Next.js)"] <--> API
  API --> ENC["Encrypt / Decrypt (encrypt-decrypt.js)"]
  API --> IPFS["Moralis IPFS Storage"]
  API --> CHAIN["Blockchain (Ganache + Truffle)"]
  API --> ML["ML Threat Model (ml/threat-detection.ipynb)"]
```

## Process Flow

```mermaid
flowchart TD
  A["1. IT log events submitted from units / demo app"] --> B["2. Backend validates, encrypts & parses log metadata"]
  B --> C["3. Log payload pinned to IPFS (Moralis) & hash anchored on Ganache/Truffle"]
  C --> D["4. ML regression scores risk from IP, User, Device, EventType & Severity"]
  D --> E["5. Admin Next.js dashboard displays logs, integrity proof & risk probability"]
```

## Tech Stack

| Layer | Technology |
| :--- | :--- |
| **Backend** | Node.js, Express.js, Luxon, custom encryption module |
| **Blockchain & Storage** | Ganache, Truffle, Moralis IPFS |
| **Admin Frontend** | Next.js, Tailwind CSS |
| **Demo Frontend** | React, Vite, Tailwind CSS |
| **Machine Learning** | Python, Jupyter Notebook (`ml/threat-detection.ipynb`) |

## Repository Structure

- `backend/` — Express API, `routes/`, `encrypt-decrypt.js`, `data.js`, `utils.js`
- `admin/` — Next.js admin interface (`main.csv`, Tailwind)
- `demoapp/` — React + Vite client demo
- `ml/` — threat-detection regression notebook & Kaggle link

## Getting Started

Install dependencies inside each sub-project (`backend/`, `admin/`, `demoapp/`) and consult `backend/Readme.md` and `ml/Readme.md`.
