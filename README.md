# MANGAUD Age Calculator

**Live demo: [agecalculator-mangaud.netlify.app](https://agecalculator-mangaud.netlify.app/)**

A premium, feature-rich age calculator with interactive animations, real-time live counters, planetary age conversions, easter eggs, and an interactive share-card generator.

## Tech Stack

- HTML5 + CSS3 (custom properties, Glassmorphism, keyframe animations, responsive grid)
- Vanilla JavaScript (IIFE pattern, no framework)
- GSAP 3.12.5 (ScrollTrigger, TextPlugin, ScrollToPlugin)
- Canvas API (card generation, Matrix rain, fireworks)
- Web Speech API (SpeechSynthesis)
- localStorage + History API

## Project Structure

- `index.html` — App layout, result cards, modals, easter egg canvases
- `style.css` — Full design system (~1800 lines), glass surfaces, animations, responsive
- `script.js` — Core logic (~1700 lines), all features, easter eggs

## Features

| Feature | Description |
|---|---|
| **Live age ring** | SVG circle fills progressively as you age, updating in real time |
| **Total seconds counter** | Live-updating seconds-alive ticker |
| **Life stats** | Heartbeats, breaths, earth orbits, years slept |
| **Age identity** | Life stage + Generation + Western zodiac + Chinese zodiac + Born-on day |
| **Life milestones** | Past milestone + next milestone with live countdown |
| **Planetary ages** | Your age on Mercury, Venus, Mars, Jupiter, Saturn, Uranus, Neptune |
| **Custom as-of date** | Calculate age at any specific date (past or future) |
| **Next birthday countdown** | Live months/days/hours/minutes/seconds |
| **4-language voice** | English, Hindi, Marathi, Awadhi — language-aware pitch/rate |
| **Interactive share card** | Modal with live Canvas preview, custom message, 4 color themes, PNG download |
| **Enhanced clipboard** | Emoji-formatted age summary with one click |
| **Keyboard shortcuts** | `S` speak, `C` copy, `R` reset, `Esc` clear |
| **Easter eggs** | Party mode, Matrix rain, fireworks, earthquake, midnight mode, logo spree, secret name responses |
| **Scroll animations** | GSAP ScrollTrigger reveals on all result sections |
| **Mouse parallax** | Floating orbs follow cursor + dynamic spotlight |
| **Persistence** | localStorage saves your data; URL `#YYYY-MM-DD` hash for sharing |
| **PWA-ready** | Installable via manifest.json |

## Easter Eggs

| Trigger | Effect |
|---|---|
| `↑↑↓↓←→←→BA` (Konami code) | Party mode: rainbow ring + confetti + hue rotation |
| Click age number 5 times fast | Party mode |
| Type `party` anywhere on page | Party mode |
| Name `matrix` / `neo` / `trinity` | Matrix digital rain (katakana) overlay for 8s |
| Double-click seconds counter | Matrix rain |
| Name `quake` / `earthquake` | Screen earthquake shake |
| Click "Heartbeats" 3 times | Fireworks burst |
| Visit on your birthday | Auto fireworks + badge |
| Reach 1M / 10M / 100M / 1B seconds alive | Milestone fireworks |
| Click MG logo 7 times | Secret "Mangaud Prime" reveal |
| Born on Feb 29 | Leap Year Born badge |
| Born on Jan 1, 2000 | Millennium Baby badge |
| Midnight (12–5am) | Night owl mode activates automatically |
| Click ⌨ hint icon | Cycles through all easter egg hints |

## Run Locally

```
git clone <repo-url>
cd age-calculator
# Open index.html in your browser
# Or use a local server:
npx serve .
```

## Browser Compatibility

Best on latest Chrome, Edge, Brave. Canvas card download and voice output vary by browser.

## Author

MANGAUD — [github.com/mangalam-gaud](https://github.com/mangalam-gaud)

## License

MIT
