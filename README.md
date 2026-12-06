# Sentinel Test Playground

A deterministic synthetic browser fixture for **authorized automated testing**.
This independent repository contains plain HTML/CSS/JavaScript only. It contains
no Sentinel backend source, database, configuration, credentials or internal artifacts.

## Safety and authorization

The owner authorizes discovery, navigation, synthetic form interactions,
assertions, screenshot generation and controlled repeated testing of these pages.
No API integration, analytics, trackers, cookies, browser storage or form delivery
is present. `connect-src 'none'` and `form-action 'none'` enforce no data submission.
Use invented values only; never enter a real password or personal information.
Login accepts fictional `.example` email addresses and clears password input.
Nothing here is actual authentication. Do not submit credentials from another system.

All assets are local. GitHub Pages serves the files over HTTPS; no DNS change,
paid service, external font, dependency build or custom domain is required.
Only static page/asset GET requests are expected. Client-side actions do not
send HTTP requests. Optional browser password-manager behavior is outside this app.

## Page and element inventory

| Page | Stable IDs / data-testid | Expected behavior |
| --- | --- | --- |
| `index.html` | `explore-forms`, `open-dialog`, `help-dialog`, `close-dialog` | Fixed dashboard, six-page navigation, modal opens/closes |
| `login.html` | `login-email`, `login-password`, `remember-demo`, `login-submit`, `login-status` | `.example` email + invented8-character password; success message; password cleared |
| `register.html` | `registration-name`, `registration-email`, `registration-role`, `registration-terms`, `wizard-next`, `wizard-back`, `wizard-submit`, `wizard-progress`, `registration-status` | Three-step wizard; terms confirmation required; no account created |
| `forms.html` | `fixture-title`, `fixture-notes`, `environment-select`, `engine-chromium`, `engine-firefox`, `feature-toggle`, `controls-submit`, `controls-summary`, `keyboard-input`, `keyboard-status` | Native text/textarea/select/radio/checkbox; deterministic summary; Enter checkpoint |
| `data.html` | `project-search`, `status-filter`, `sort-projects`, `project-rows`, `results-count`, `empty-state`, `clear-filters` | Six fixed synthetic records; passed/failed/queued each2; case-insensitive filtering; deterministic sort |
| `async.html` | `render-delayed`, `delayed-result`, `assertion-probe`, `start-work`, `cancel-work`, `reset-work`, `work-progress`, `work-status` | Delayed element after1.2s; fixed assertion mismatch; cancellable60-second timer |

Navigation IDs: `nav-index`, `nav-login`, `nav-register`, `nav-forms`, `nav-data`,
`nav-async`. Every fixture control has a matching `data-testid`. HTML labels,
semantic table headers, status live regions and native dialog/keyboard behavior
support accessible automation. Static screenshots have no random data or clock.

## Deterministic scenarios

1. **Discovery:** start at `index.html`; follow only same-origin relative HTML
   links. Suggested bound: six pages, depth1. Header/sidebar links are intentional.
2. **Login:** fictional `demo@team.example`, invent any8+-character password;
   submit, assert `#login-status` contains `Simulation complete.`; assert password empty.
3. **Registration:** fill fictional name/email, next; select reviewer; confirm
   synthetic-data checkbox, next; submit; assert no-account-created message.
4. **Controls:** title `Synthetic checkpoint`; select preview, choose Firefox,
   enable checkbox; submit; summary contains `Environment: preview`, `Engine: firefox`.
5. **Data:** initial6rows; status passed →2rows; search Aurora →1row; unmatched
   search →0rows and visible empty state; clear →6rows. `/` focuses search.
6. **Modal/keyboard:** open dialog, press Escape, assert closed; controls keyboard
   input + Enter → `Keyboard checkpoint passed.`
7. **Delayed:** click render, wait for `#delayed-result` visible and assert
   `Ready for assertion`. Wait on DOM assertions rather than arbitrary sleeps.
8. **Intentional failure:** on async page assert probe contains `violet`;
   actual is always `Actual: amber`. This assertion must fail predictably.
9. **Long interaction/cancellation:** click `#start-work`, assert running status,
   observe progress; click cancel, assert `Cancelled safely.`; reset →idle0.
   For a worker cancellation scenario use navigate→click start→wait25seconds (within Sentinel's default30-second step timeout);
   request job cancellation only after its actual running state is observed.
10. **Screenshot:** home dashboard desktop1440×1000 and mobile390×844; async
    probe is a stable failure screenshot target. No sensitive content is present.

## Local validation

Run a static server from this directory:

```bash
python3 -m http.server 4173 --bind 127.0.0.1
```

Open `http://127.0.0.1:4173/`. Local standalone fixture checks do not authorize
changing Sentinel's public-network URL policy. Sentinel live acceptance uses
only the verified published public HTTPS URL. No localhost SSRF exception is needed.

## Hosting

Publish `main` branch root using free GitHub Pages with `.nojekyll`. Relative
asset/page URLs support a project subpath. No custom DNS or backend configuration.
The actual URL and deployment commit must be verified after publishing; a local
build or Git push alone is not deployment evidence. Infrastructure cost:0.
