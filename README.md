# Call Credit Calculator

Interactive calculator for demonstrating how Leel call credits are consumed and
shared.

## Billing model

- Invited children form the family-call billing pool.
- Only children with credits receive a positive billing share.
- Their shares are fixed from the balances available before the call.
- Connected children and parents determine consumption during each call phase.
- Joining, leaving, reconnecting, or changing video usage can be represented by
  adding another phase.
- Parents increase consumption but do not pay for an internal family call.

## Files

- `index.html` is the GitHub Pages entry point.
- `public/call-credit-calculator.html` is the standalone file served by the app.
- `source/call-credit-calculator.fragment.html` is the editable calculator
  source.
- `app/page.tsx` redirects the app root to the standalone calculator.

## Development

Requires Node.js `>=22.13.0`.

```bash
npm install
npm run dev
npm test
```

GitHub Pages publishes the `main` branch from the repository root.
