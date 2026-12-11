# Mobile Web App + Admin Control Panel (GitHub Pages Ready)

Complete multi-screen mobile web application paired with an **Admin Control Panel** (`admin.html`), synced via `localStorage` for instant deployment on GitHub Pages.

## Included Files
- `index.html` — User Login screen (GitHub Pages entry point)
- `register.html` — User Registration screen with referral code support (`?invite=CODE`)
- `home.html` — Welcome dashboard with 10+ swipeable banner photos, dynamic non-repeating Honor Roll, quick actions, and live announcement ticker
- `recharge.html` — User Recharge screen (submits top-up requests to Admin approval queue)
- `grab.html` — Order Grabbing screen with dynamic commission rate & non-repeating live commission ticker
- `order.html` — User Order Records (`Pending`, `Completed`, `Settlement`)
- `account.html` — User Account Details (`Bill` tab) with withdrawal request submission & referral link copy
- `admin.html` — **Admin Control Panel** (`admin` / `admin123`) to approve/reject recharges & withdrawals, adjust user balances, suspend users, manage 10+ home banner photos, and configure commission rates and home announcements.

## Deploy on GitHub Pages
1. Upload all files to the root of your repository's `main` branch (`.nojekyll` is included so GitHub Pages serves static HTML immediately).
2. Open **Settings → Pages** in your GitHub repository.
3. Under **Build and deployment**, select **Deploy from a branch** → **`main`** → **`/ (root)`**, and click **Save**.
