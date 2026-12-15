# EverydayDeals — Frontend MVP

A **mobile-first, guest-only shopping deals aggregator** built for shoppers outside instant quick-commerce delivery zones (non-metro, semi-urban, and rural areas in India).

Instead of hiding shipping charges until checkout or forcing users to create accounts and hop between apps, **EverydayDeals** shows the **true landed cost** (`Item Price + Shipping Fee`) and **next-day delivery eligibility** (`Order Today -> Deliver Tomorrow`) upfront before you click through to the partner store.

---

## What Has Been Built So Far

All **4 core MVP screens** from the PRD are built as a lightweight, zero-dependency static frontend (`HTML` + `CSS` + `JavaScript`):

| Screen | Files | What It Does |
| :--- | :--- | :--- |
| **1. Home View (`/`)** | `index.html`, `app.js` | Guest header (`Hello, Guest`), search bar with **Deliver Tomorrow** quick toggle, **Highlights of the day** swipe carousel, category filter strip, **Today’s low-shipping picks** 2-column grid, landed-cost preview sheet, and `[=]` menu to preview loading/error states. |
| **2. Search & Product List (`/search`)** | `search.html`, `search.js` | Sticky search bar with clear (`x`) button, quick filter pills (`All`, `Deliver Tomorrow`, `Low Ship`), live result counter, 2-column product grid with `Tomorrow` / `Live` / `Upcoming` / `Sold out` states, and empty-search recovery chips. |
| **3. Deal Details (`/deal/:id`)** | `deal.html`, `deal.js` | Single-deal decision view showing last verification time, **Refresh (`R`)** button + keyboard shortcut, partner store badge, itemized landed-cost breakdown (`Item Price + Shipping Fee = Total Landed Cost`), delivery cutoff callout, and floating **Visit site** CTA (disabled when sold out). |
| **4. Track & Live Feed (`/track`)** | `track.html`, `track.js` | Combines **My visited deals** (saved locally in browser `localStorage` with no login required) and a **Live deal & stock feed (15-min sync)** showing newly live drops, upcoming deals, and sold-out alerts. |
| **Shared Design System** | `tokens.css`, `styles.css` | Centralized CSS variables (`#FFFFFF` paper, `#F4F5F1` soft surfaces, `#111210` ink, `#A8E828` / `#B8FF01` lime accent), `Space Grotesk` + `Plus Jakarta Sans` typography, responsive `430px` mobile shell, and floating 3-tab bottom dock. |

---

## Key Features Implemented

- **Zero-Auth Guest Flow:** No login or sign-up walls. Anonymous guest session IDs and recently visited deals are stored locally in `localStorage`.
- **Transparent Landed Cost:** Every deal clearly separates item price and shipping fee (or `Free ship`) before you leave the app.
- **Sold-Out Guardrail:** Sold-out deals are muted with strikethrough pricing and a disabled `Sold out on partner site` button to prevent wasted clicks.
- **Resilient UI States:** Includes skeleton loading placeholders, empty-search recovery chips, and a non-blocking refresh timeout banner.

---

## How to Run Locally

No build step or package installation is needed:

1. Open `index.html` directly in any browser, **or**
2. Serve the folder locally (e.g. with VS Code Live Server or `npx serve .`) and open `http://localhost:3000`.

---
