# Roast My Search History 🔥

A funny, dark-themed web application built with **HTML5**, **CSS3**, and **Vanilla JavaScript** where users manually enter up to 10 recent search queries and get hilariously roasted by a local rule-based pattern engine.

> **Privacy First:** We never access your actual browser history. Everything runs 100% locally in your browser with zero backend or tracking.

## Features

- **Manual Search Input (Up to 10 Queries):** Add, remove, and clear individual search queries with full validation (empty input, duplicates, length, and 10-query limit).
- **Random Sample Packs:** One-click demo button to load curated funny search packs, plus clickable category cards.
- **Local Rule-Based Roast Engine:** Matches specific phrases, category keywords across 8 archetypes, and cross-category combos, with multiple roast variations when clicking **Roast Again**.
- **Animated Results Dashboard:**
  - Animated Roast Score counter and radial ring (`0–100`)
  - Personalized Search Personality & Top Search Category breakdown
  - 3 to 5 personalized roast cards
  - Funny Final Verdict
- **Share & Export:**
  - Web Share API support (with automatic fallback)
  - Copy formatted roast text to clipboard
  - Render & download a high-res **PNG Roast Card** generated via HTML5 `<canvas>`
- **Responsive Dark UI:** Mobile-friendly navigation drawer, smooth animations, and modern purple/orange dark styling.

## Project Structure

```text
roast-my-search-history/
  index.html
  style.css
  script.js
  README.md
```

## How to Run Locally

Because this project uses pure HTML, CSS, and JavaScript with no build step:

1. **Direct Open:** Double-click `index.html` (or open it in Chrome, Edge, Firefox, or Safari).
2. **Local Dev Server (Recommended):**
   - With VS Code: Right-click `index.html` and select **Open with Live Server**.
   - With Python:
     ```bash
     cd roast-my-search-history
     python -m http.server 8080
     ```
     Then visit `http://localhost:8080`.

## How the JavaScript Roast Engine Works

1. **Phrase & Regex Matching:** Each query is checked against specific high-humor regex patterns (e.g., `"how to become rich overnight"`, `"does she like me?"`, `"lose belly fat in 7 days"`).
2. **Keyword Scoring:** Unmatched queries are scored against keyword dictionaries across 8 categories (`Relationship Detective ❤️`, `Overthinker Pro Max 🧠`, `Health Anxiety Champion 🏥`, `Broke But Dreaming 💸`, `Future Billionaire Loading 💰`, `Certified Procrastinator 😴`, `Random Search Legend 🤡`, and `Tech Genius Wannabe 💻`).
3. **Combo Detection & Variations:** Cross-category combinations trigger bonus roasts, and a round counter rotates variations whenever you click **Roast Again**.
4. **Score & Profile Calculation:** A deterministic heuristic scores urgency terms, query count, and category variety out of 100 to assign your Search Personality and Final Verdict.

---

*Disclaimer: All roasts are generated locally purely for entertainment.*
