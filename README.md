# Money Mind (Firebase project: money-mind-claude)
- `/` multi-user edition: every account has private books. `/company/` company edition: one shared workspace (first account = admin, shows an invite code bottom-right; staff sign up with it).
- `dashboard.html` needs no login: scan the QR from the main page. The link works for 30 minutes and shows live numbers.

## Setup
1. Firebase console > money-mind-claude > Authentication > Sign-in method > Email/Password > Enable.
2. Realtime Database > Rules > paste `database.rules.json` > Publish.
3. Authentication > Settings > Authorized domains > Add `v10turbogearsjoe-collab.github.io`.
4. GitHub: New repository (public) > "uploading an existing file" > drag everything from this folder > Commit.
5. Repo > Settings > Pages > Deploy from branch `main` / root > Save.
6. Open `https://v10turbogearsjoe-collab.github.io/<repo-name>/` and create your account. ss
