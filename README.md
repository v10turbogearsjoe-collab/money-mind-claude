# Money Mind (Firebase project: money-mind-claude)
- `/` multi-user edition: every account has private books. `/company/` company edition: one shared workspace (first account = admin, shows an invite code bottom-right; staff sign up with it).
- `dashboard.html` needs no login: scan the QR from the main page. The link works for 30 minutes and shows live numbers.

## Setup
1. Firebase console > money-mind-claude > Authentication > Sign-in method > Email/Password > Enable.
2. Realtime Database > Rules > paste `database.rules.json` > Publish.
3. Authentication > Settings > Authorized domains > Add `v10turbogearsjoe-collab.github.io`.
4. GitHub: New repository (public) > "uploading an existing file" > drag everything from this folder > Commit.
5. Repo > Settings > Pages > Deploy from branch `main` / root > Save.
6. Open `https://v10turbogearsjoe-collab.github.io/<repo-name>/` and create your account.

## Architecture (read this before editing)
One codebase, two editions. The edition is chosen by the `data-edition` attribute on the `mm-cloud.js` script tag (`multi` at the root, `company` in `/company/`). All logic is shared: both editions load the same `app.js` / `dashboard.js` / `mm-cloud.js` code, so a fix is made once. The HTML files are just page structure; the company copies differ only in relative paths (`../`) and the edition attribute.

| File | Role |
|---|---|
| `index.html` + `app.js` | The app: journal, ledger, trial balance, income statement, balance sheet, dashboard, chart of accounts. Page structure in the HTML; accounting logic in `app.js` (`computeAccountingState`, the `render*` functions), shared by both editions. |
| `dashboard.html` + `dashboard.js` | Read-only QR visitor page. Contains only the dashboard / income statement / balance sheet views — no journal, no editing code. |
| `mm-cloud.js` | The only file that talks to Firebase: login, email verification, cloud sync, company join/invite, QR sharing. To self-host, this is the one file to rewrite. |
| `database.rules.json` | Server-side permission rules. The file does nothing until published in the Firebase console. |
| `assets/` | Self-hosted fonts and libraries (Tailwind, Chart.js, QRCode, Font Awesome, Inter, Firebase SDK). No third-party requests when the page loads. |
| `privacy.html` / `terms.html` | Privacy policy and terms; linked from the signup form. |

### Data model
- Multi edition: `users/<uid>/data` — private per account.
- Company edition: `company/data` — shared by members; `company/admin` is first-claim and cannot be overwritten; `company/inviteCode` is admin-only to read, checked by the server when a member joins.
- QR sharing: `shared/<token>` — publicly readable only until its server-enforced `expiresAt` (30 minutes); only the owner can write or delete it.
- Each company type (trading / service / manufacturing) keeps its own books in `booksByType`; switching type and back restores that type's data. QR shares contain only the current type.

### Security rules of thumb
- Security is enforced by `database.rules.json` on the server, not by hiding things in the UI. Default is deny; every path must explicitly allow, and authenticated paths require a verified email.
- Never weaken a rule to unblock a problem without understanding what it protects — fix the app side instead (that's why the app has a verify-email screen).
- All user-entered text is escaped (`esc()`) before going into `innerHTML`. Keep it that way for any new render code.
- The Firebase web `apiKey` in `mm-cloud.js` is a public project identifier, not a password. It is restricted by HTTP referrer to the hosting domain; protection comes from the rules above.
