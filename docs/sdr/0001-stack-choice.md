# SDR-0001: Stack Choice

## Status
Accepted

## Date
2026-05-07

## Context
The application is a Habit Tracker. The host environment lacks Node.js and NPM, making build-based frameworks (like React via Vite) difficult to initialize and maintain in this specific session.

## Decision
Use **Plain HTML5, CSS3, and Vanilla JavaScript (ES6+)**.

## Options considered
- **Vite + React + TS**: Preferred for complexity, but rejected due to missing build tools in the environment.
- **Plain HTML/CSS/JS**: Chosen for zero-dependency portability and perfect compatibility with GitHub Pages and the current environment.

## Consequences
- No build step required.
- Faster initial development.
- UI state management must be handled manually (DOM manipulation).
- "Premium" look will be achieved through advanced CSS (variables, flexbox/grid, transitions).

## Requirements touched
- All functional requirements.

## Rejected options and rationale
- **React/Vue/Angular**: Rejected because they require a build environment (Node/NPM) which is unavailable.
