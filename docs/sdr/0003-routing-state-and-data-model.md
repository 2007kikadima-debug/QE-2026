# SDR-0003: Routing, State, and Data Model

## Status
Accepted

## Date
2026-05-07

## Context
The app needs to manage habits, completions, and derived statistics (streaks) in a vanilla JS environment.

## Decision
- **Routing**: Single Page Application (SPA) using hidden/visible sections.
- **State Management**: A global `state` object synchronized with `localStorage`. UI updates triggered by a `render()` function.
- **Data Model**:
  ```javascript
  {
    habits: [
      {
        id: string,
        name: string,
        createdAt: string, // ISO
        completions: string[] // ["2026-05-07", ...]
      }
    ]
  }
  ```

## Options considered
- **Multiple HTML files**: Harder to share state.
- **SPA with sections**: Chosen for smooth transitions and easier state sharing.

## Consequences
- Manual DOM updates.
- Centralized logic for streak calculation.

## Requirements touched
- Statistics and progress.
- Search and filtering.
- Automatic counting of streaks.

## Rejected options and rationale
- **Framework state management**: Unavailable without NPM.
