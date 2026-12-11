# User Web Application (GitHub Pages Ready)

Standalone user-facing mobile & desktop responsive web application connected to Supabase Cloud Database (`db-sync.js`) so all actions sync live with the separate Admin Panel.

## Included Files (19)
- `index.html` — User Login (GitHub Pages entry point)
- `register.html` — User Registration with invitation code support
- `home.html` — Welcome dashboard with 10+ swipeable banner photos, dynamic Honor Roll, quick actions, and live announcement ticker
- `recharge.html` — 3-step Deposit flow (`Bank Deposit`, `USDT Deposit`, `Agent Deposit`) with proof upload
- `withdrawal.html` — Dynamic Withdrawal form (`CBE`/`Telebirr`/`Awash`, `BNB`/`Polygon`, `Agent name`) & live `Processing` → `Completed` records
- `grab.html` & `order.html` — Order grabbing with dynamic commission rate & `Pending` / `Completed` / `Settlement` / `Frozen` tabs
- `spin.html` — Lucky Spin wheel with reward types & win history
- `account.html`, `profile.html`, `address.html`, `invite-task.html`, `team-report.html` — Account & Service Center pages
- `message.html` & `direct-message.html` — Notification inbox and Direct Message support chat
- `db-sync.js` & `i18n.js` — Pre-configured Supabase Cloud Database sync & 23 alphabetical languages
- `.nojekyll` — GitHub Pages static deployment config
