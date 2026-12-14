# CalcCore — implemented design

The [original SZ-01 brief](CODEX_PROMPT_01.md) called for vintage calculator geometry, an olive LCD and restrained metallic reflections. The implementation uses CSS Modules for the graphite shell, brushed highlights, scanline overlay and tactile keys. Shared tokens in [global.css](../frontend/src/global.css) set the background to `#171a19`, LCD to `#b8c49a` and LCD ink to `#243322`. The visible keyboard legend was removed in SZ-06. Keyboard controls remain available, and the browser loads a 32×32 pixel-art favicon.

The December 14 portfolio branding changes the visible heading and browser title to CalcCore without redesigning the device. Previously captured screenshots depict the original title; updated visual evidence is pending.

## Calculator state

[Calculator transitions](../frontend/src/calculator.ts) distinguish typed input from a backend result and keep the pending binary operator separate. Operations execute left to right, retaining the full returned number for the next request. A new operator replaces a pending operator until a second operand is entered. Equals needs a second operand, backspace edits typed input, and unary operations act on the current operand. Percentage divides that operand by 100.

Input is limited to 15 digits, including a leading zero before a decimal. The display rounds results to up to 12 significant digits. Go and JavaScript use binary64, so decimal values can round internally. Sign editing and formatting happen in the frontend. Go performs the seven arithmetic operations.

## Requests and delivery

The [typed HTTP client](../frontend/src/api.ts) sends finite numeric operands, checks successful response shape, translates known errors and applies a 10-second timeout. The keypad prevents overlapping requests during a calculation. Clear and unmount abort outstanding requests, and a request-identity guard prevents late results from overwriting newer state.

The Go standard-library service validates HTTP input independently of React, delegates arithmetic to a separate package and keeps no persistent state. The browser uses relative URLs. Vite proxies API calls in development, Nginx proxies them in Compose, and the single-service image serves the compiled UI and REST endpoints from Go. [API](API.md) · [Deployment](DEPLOYMENT.md)

## Responsive and accessible interaction

A centered four-column grid fits a narrow viewport, with compact spacing at heights of 740 CSS px or less. Very short or zoomed viewports can scroll naturally. Semantic buttons have accessible names, visible keyboard focus and live status or error announcements. Reduced-motion preferences disable key transitions. Browser checks and manual validation limits are recorded in [Verification](VERIFICATION.md).
