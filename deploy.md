# Deploying CampusCollab (UniHub)

This guide walks through deploying the monorepo to **Vercel** (client) and **Render or Railway** (server). The repository uses npm workspaces, so deployments reuse the same codebase.

---

## 1. Prerequisites

- Node.js 18+ locally (for building/testing).
- MongoDB Atlas cluster (recommended) or another reachable MongoDB instance.
- Access to Vercel and Render/Railway accounts.
- Production-ready secrets: JWT keys, SMTP credentials (optional), S3/Cloudinary keys if using external storage.

---

## 2. Environment Variables

### Server (`server/.env`)

| Variable | Description |
| --- | --- |
| `NODE_ENV` | `production` in deployed environments |
| `PORT` | Typically `10000` on Render/Railway |
| `MONGO_URI` | MongoDB Atlas connection string |
| `CLIENT_URL` | Deployed Vercel URL (e.g., `https://campuscollab.vercel.app`) |
| `JWT_ACCESS_SECRET` / `JWT_REFRESH_SECRET` | Strong random strings |
| `JWT_ACCESS_EXPIRES` | e.g., `15m` |
| `JWT_REFRESH_EXPIRES` | e.g., `7d` |
| `EMAIL_*` | SMTP settings if you want real emails (otherwise leave blank for console logging) |
| `STORAGE_DRIVER` | `local`, `s3`, or `cloudinary` |
| `CLOUDINARY_URL` or `AWS_*` | Credentials for cloud storage if enabled |

### Client (`client/.env`)

| Variable | Description |
| --- | --- |
| `VITE_APP_NAME` | Display name (default `CampusCollab`) |
| `VITE_API_URL` | Server API root (e.g., `https://campuscollab-api.onrender.com/api`) |

---

## 3. Deploy the Server (Render or Railway)

1. **Create a new Web Service**
   - Repository: `CampusCollab`
   - Root Directory: `server`
   - Build Command: `npm install && npm run build` *(no build step but keeps deps up to date)*
   - Start Command: `npm run start`
2. **Environment**
   - Set all variables listed above.
   - Enable persistent storage or S3/Cloudinary if you need durable uploads.
3. **MongoDB**
   - Use MongoDB Atlas; add its connection string to `MONGO_URI`.
   - Whitelist the deployment’s IP or enable “Allow access from anywhere”.
4. **File uploads**
   - For production, prefer `STORAGE_DRIVER=s3` or `cloudinary`.
   - Provide AWS or Cloudinary credentials accordingly.
5. **Health check**
   - After deploy, hit `/api/health` to verify connectivity.

---

## 4. Deploy the Client (Vercel)

1. **Create Project**
   - Import the same Git repo.
   - Framework preset: **Vite**.
   - Root Directory: `client`.
2. **Build Settings**
   - Install Command: `npm install`
   - Build Command: `npm run build`
   - Output Directory: `dist`
3. **Environment Variables**
   - `VITE_APP_NAME`
   - `VITE_API_URL` pointing to the deployed server (`https://<render-app>.onrender.com/api`).
4. **Redeploy**
   - Trigger redeploy after every backend URL change so the client picks up the new API root.

---

## 5. CI/CD Workflow

GitHub Actions (`.github/workflows/ci.yml`) handles:
- Installing dependencies (`npm install`)
- Linting (`npm run lint`)
- Building the client (`npm run build`)
- Running backend tests (`npm run test --workspace server`)
- Running frontend tests (`npm run test --workspace client`)

Ensure the workflow is green before deploying to keep production stable.

---

## 6. Post-Deployment Checklist

- [ ] Update DNS or configure custom domains on Vercel/Render.
- [ ] Seed sample data using `npm run seed --workspace server`.
- [ ] Verify registration/login, project CRUD, invite flow, and PDF export.
- [ ] Confirm file uploads reach your chosen storage backend.
- [ ] Monitor logs for errors (Render/Railway dashboards + Vercel).
- [ ] Set up uptime monitoring + alerting (e.g., UptimeRobot, PagerDuty).

---

## 7. Rollback Strategy

- Keep previous successful deployments available (Vercel + Render both support rollbacks).
- Tag releases in Git so you can redeploy a known-good commit quickly.
- Maintain a recent database backup or enable Atlas continuous backup.

---

With these steps, CampusCollab (UniHub) can be deployed end-to-end using Vercel for the client and Render/Railway for the server while keeping CI/CD guardrails in place.


