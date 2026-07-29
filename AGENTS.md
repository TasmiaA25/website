# CHRONO Watch Store — Bangladesh Landing Page

## Setup

```bash
npm install
npm start
```

Open http://localhost:3000 in your browser.

## How it works

- **Frontend**: Single-page `index.html` with embedded CSS + JS. Mobile-first, dark theme with gold accents. All prices in ৳ BDT.
- **Backend**: `server.js` (Express) serves static files and captures orders via POST `/api/orders`. Orders are saved to `orders.json`.
- **Form validation**: Bangladeshi phone (01XXXXXXXXX), required fields, real-time price calc.
- **Orders**: View saved orders at `http://localhost:3000/api/orders` or check `orders.json`.

## File structure

```
index.html    — Landing page (all sections + styles + JS)
server.js     — Express backend
package.json  — Dependencies
orders.json   — Saved orders (auto-created)
AGENTS.md     — This file
```
