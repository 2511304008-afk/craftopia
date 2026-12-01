# Craftopia — Production Deployment Guide

This guide walks through deploying the **Craftopia** full-stack application:
- **Database:** MongoDB Atlas
- **Backend (Node.js + Express):** Render
- **Frontend (React + Vite):** Cloudflare Pages
- **Frontend ↔ Backend Connection:** CORS + `VITE_API_URL` + SPA `_redirects`

---

## 1. Repository Structure

```text
craftopia/
├── .env                  # Local unified environment file (ignored by Git)
├── .env.example          # Safe environment variable reference
├── .gitignore            # Ignores node_modules, dist, .env, logs
├── DEPLOYMENT.md         # This guide
├── backend/              # Node.js + Express + Mongoose API
│   ├── config/db.js      # MongoDB connection module
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── seed/
│   ├── mongo-init.js
│   ├── package.json
│   └── server.js
└── frontend/             # React + Vite + Tailwind CSS app
    ├── public/_redirects # Cloudflare Pages SPA routing rule
    ├── src/
    ├── package.json
    └── vite.config.js
```

---

## 2. Database Setup (MongoDB Atlas)

1. Sign in to [MongoDB Atlas](https://www.mongodb.com/atlas) and create a **Free M0 Cluster**.
2. Go to **Database Access** → Add a Database User (e.g., `craftopia_admin`) with **Read and write to any database** permissions and save the password.
3. Go to **Network Access** → Click **Add IP Address** → Select **Allow Access from Anywhere (`0.0.0.0/0`)** so Render's dynamic outbound IPs can connect.
4. Go to **Database** → **Connect** → **Drivers** → Copy the connection string:
   ```text
   mongodb+srv://craftopia_admin:<YOUR_PASSWORD>@cluster0.xxxxx.mongodb.net/craftopia?retryWrites=true&w=majority&appName=Craftopia
   ```
5. Note: On first server boot, `backend/server.js` automatically runs `seedDatabaseIfEmpty()` so all products, craft kits, DIY tutorials, workshops, and the demo maker account are created in MongoDB automatically.
   - Optional: You can also run `node backend/mongo-init.js` via `mongosh` or `npm run seed` inside `backend/`.

---

## 3. Backend Deployment (Render)

1. Push your repository to GitHub (make sure `.env` is **not** committed — `.gitignore` already excludes it).
2. Sign in to [Render](https://render.com) → Click **New +** → **Web Service**.
3. Connect your GitHub repository and configure:
   - **Name:** `craftopia-api`
   - **Region:** Choose closest to your MongoDB Atlas region (e.g., Singapore or Oregon)
   - **Root Directory:** `backend`
   - **Runtime:** `Node`
   - **Build Command:** `npm install`
   - **Start Command:** `npm start`
4. Under **Environment Variables**, add:

   | Key | Value |
   | --- | --- |
   | `NODE_ENV` | `production` |
   | `PORT` | `10000` (or leave Render's default) |
   | `MONGODB_URI` | `mongodb+srv://craftopia_admin:<PASSWORD>@cluster0.xxxxx.mongodb.net/craftopia?retryWrites=true&w=majority` |
   | `JWT_SECRET` | `<generate-a-long-random-64-char-string>` |
   | `JWT_EXPIRES_IN` | `7d` |
   | `CORS_ORIGIN` | `https://craftopia.pages.dev` *(update after Step 4 with your exact Cloudflare URL)* |

5. Click **Create Web Service**.
6. Once deployed, verify the health endpoint in your browser:
   ```text
   https://craftopia-api.onrender.com/api/health
   ```
   You should see:
   ```json
   { "ok": true, "database": "connected", "timestamp": "..." }
   ```

---

## 4. Frontend Deployment (Cloudflare Pages)

1. Sign in to [Cloudflare Dashboard](https://dash.cloudflare.com/) → **Workers & Pages** → **Create** → **Pages** → **Connect to Git**.
2. Select your GitHub repository and configure **Build settings**:
   - **Production branch:** `master` (or `main`)
   - **Framework preset:** `None` (or `Vite`)
   - **Root directory:** `frontend`
   - **Build command:** `npm run build`
   - **Build output directory:** `dist`
3. Under **Environment variables (Production & Preview)**, add:

   | Variable Name | Value |
   | --- | --- |
   | `VITE_API_URL` | `https://craftopia-api.onrender.com/api` *(use your exact Render URL + `/api`)* |
   | `VITE_APP_NAME` | `Craftopia` |

   > **Important:** Vite bakes `VITE_*` variables into the static bundle at build time. If you change `VITE_API_URL`, you must trigger a new Cloudflare Pages deployment.

4. SPA Routing on Cloudflare Pages:
   - `frontend/public/_redirects` is already included with `/* /index.html 200`, ensuring deep links like `/craft-shop`, `/diy-tutorials`, `/workshops`, and `/contact` work seamlessly on direct refresh.
5. Click **Save and Deploy**. Cloudflare will provide a URL like `https://craftopia.pages.dev` (or a custom domain).

---

## 5. Connecting Frontend & Backend

After both services are live:

1. **Copy your exact Cloudflare Pages URL** (e.g., `https://craftopia.pages.dev` or `https://your-custom-domain.com`).
2. **Update Render Backend `CORS_ORIGIN`**:
   - Open your Render Web Service → **Environment**.
   - Set `CORS_ORIGIN` to:
     ```text
     https://craftopia.pages.dev,http://localhost:5173
     ```
   - *(Note: `backend/server.js` also allows `*.pages.dev` preview URLs automatically, and passes `x-session-id` & `Authorization` headers.)*
3. **Verify `VITE_API_URL` on Cloudflare Pages**:
   - Confirm `VITE_API_URL` points to `https://<your-render-service>.onrender.com/api` (no trailing slash).
4. **End-to-End Verification Checklist**:
   - Visit your Cloudflare Pages URL.
   - Open **Craft Shop** → Verify all 11 products load from MongoDB.
   - Click **Add to Cart** → Verify the Cart Drawer opens and persists across page refreshes.
   - Open **DIY Tutorials** → Click **View Tutorial** and **Downloadable PDF Instructions**.
   - Open **Workshops** → Book a seat and verify the remaining seat count decrements in real time.
   - Open **Contact** → Submit an inquiry and verify confirmation.
   - Subscribe via the **Newsletter** form in Home or Footer.

---

## 6. Local Development Quick Start

1. Ensure MongoDB is running locally (or put your Atlas URI in the root `.env` file).
2. Install dependencies and start the backend:
   ```powershell
   cd backend
   npm install
   npm run dev
   ```
3. In a second terminal, install dependencies and start the frontend:
   ```powershell
   cd frontend
   npm install
   npm run dev
   ```
4. Open `http://localhost:5173`. Vite automatically proxies `/api` to `http://localhost:5000` and reads variables from the single root `.env`.
