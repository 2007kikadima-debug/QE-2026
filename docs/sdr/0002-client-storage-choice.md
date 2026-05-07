# SDR-0002: Client Storage Choice

## Status
Accepted

## Date
2026-05-07

## Context
The app needs to persist habits and completion history locally in the user's browser, as it will be hosted on GitHub Pages without a backend.

## Decision
Use **localStorage**.

## Options considered
- **sessionStorage**: Rejected because data must persist across browser sessions.
- **localStorage**: Selected for its simplicity and adequacy for small to medium amounts of habit data.
- **IndexedDB**: Considered for more complex data, but current requirements (one main entity) don't justify the complexity.

## Consequences
- Data is limited to the specific browser and device.
- Simple synchronous API.
- Storage limit is around 5MB, which is plenty for thousands of habit logs.

## Requirements touched
- Persistence expectations.
- CRUD operations.

## Rejected options and rationale
- **IndexedDB**: Overkill for simple daily logs. `localStorage` is easier to implement and debug for this scale.
- **External Database**: Not appropriate for a pure GitHub Pages app without a backend.
