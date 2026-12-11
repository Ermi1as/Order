# Mobile Web App (GitHub Pages Ready)

Complete multi-screen mobile web application with client-side authentication, wallet recharge/withdrawal, order grabbing, and order history synced via `localStorage`.

## Included Pages
- `index.html` — Login screen (GitHub Pages entry point)
- `register.html` — Registration screen with phone, password, 6-digit payment PIN, and referral link support (`?invite=CODE`)
- `home.html` — Welcome dashboard with banner, quick actions, live balance summary, and Honor Roll
- `recharge.html` — Top-up screen with preset amounts (`100`, `300`, `800`) and payment method selection
- `grab.html` — Order matching & 20% commission screen (`Auto - Grab` / `Stop Grab`)
- `order.html` — Order records filtered by `Pending`, `Completed`, and `Settlement`
- `account.html` — Account Details (`Bill` tab) with referral link copy, balance card, withdrawal modal, and sign-out

## Deploy on GitHub Pages
1. Create a new repository on GitHub and upload all files from this folder to the root of the `main` branch (`.nojekyll` is included so GitHub Pages serves static HTML immediately).
2. Open **Settings → Pages** in your GitHub repository.
3. Under **Build and deployment**, set **Source** to **Deploy from a branch**, select **`main`** and **`/ (root)`**, and click **Save**.
4. Open your published GitHub Pages URL (`https://<username>.github.io/<repo-name>/`).
