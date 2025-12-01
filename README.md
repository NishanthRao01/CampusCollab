# CampusCollab (UniHub)

CampusCollab — also known as **UniHub** — is a full-stack collaboration hub that connects students across universities. It enables them to publish portfolio-ready projects, invite collaborators, manage assets, and showcase public work, all while keeping authentication, file uploads, and PDF exports in one place.

![CampusCollab screenshot](./client/public/vite.svg)

---

## ✨ Key Features

- **JWT Auth + Refresh Tokens** with secure cookies, password reset, and email verification stubs.
- **Rich project management**: CRUD, visibility controls, tags, tech stack, file uploads (Multer + pluggable storage), and PDF exports via Puppeteer.
- **Collaboration tools**: Invite flows with signed tokens, email notifications (nodemailer stub), and collaborator management.
- **Search & discovery**: Query public projects by text, university, tags, stack, and visibility filters.
- **Dashboards**: Personalized “My Projects”, public Explore gallery, and detailed project pages with invite/export actions.
- **Seed data & scripts**: 3 universities, 6 student accounts, 8 sample projects via `npm run seed --workspace server`.
- **Quality gates**: Jest + Supertest (backend), Vitest + React Testing Library (frontend), Playwright E2E flow.
- **CI/CD ready**: GitHub Actions pipeline (lint → build → backend tests → frontend tests), deploy guide for Vercel + Render/Railway.

---

## 🏗️ Tech Stack

| Layer | Tools |
| --- | --- |
| Frontend | Vite + React 18, React Router, Tailwind CSS, Axios, React Hook Form |
| Backend | Node.js 20, Express.js, Mongoose (MongoDB), Multer, Puppeteer |
| Auth & Files | JWT access/refresh, bcrypt hashing, nodemailer stub, pluggable storage drivers (local/S3/Cloudinary) |
| Testing | Jest + Supertest (server), Vitest + RTL (client), Playwright E2E |
| DevEx | npm workspaces, ESLint + Prettier, GitHub Actions, seed scripts |

---

## 📁 Monorepo Layout

```
.
├── client/              # React + Vite + Tailwind app
├── server/              # Express API + MongoDB
├── e2e/                 # Playwright specs
├── .github/workflows/   # CI pipeline
├── deploy.md            # Deployment playbook (Vercel + Render/Railway)
├── SECURITY.md          # Vulnerability disclosure policy
└── README.md            # You are here
```

Each workspace has its own `package.json`, ESLint config, and test suite. Shared scripts live in the root `package.json`.

---

## 🚀 Getting Started

### 1. Prerequisites

- Node.js **18+**
- npm **9+**
- MongoDB running locally (`mongodb://127.0.0.1:27017/campus-collab`) or MongoDB Atlas

### 2. Install dependencies

```bash
npm install
```

### 3. Environment variables

- `server/.env.example` – copy to `server/.env` and fill JWT secrets, Mongo URI, etc.
- `client/.env.example` – copy to `client/.env` and set `VITE_API_URL`.

### 4. Development servers

In two terminals (or use `npm run dev:server` / `npm run dev:client`):

```bash
npm run dev:server   # starts Express + Mongo connection on :4000
npm run dev:client   # starts Vite dev server on :5173
```

### 5. Seeding sample data

```bash
npm run seed --workspace server
```

This creates 3 universities, 6 users, and 8 projects. Default credentials:

| Email | Password | University |
| --- | --- | --- |
| `student1@campus.test` | `Password123!` | Northbridge University |
| `student2@campus.test` | `Password123!` | Summit Tech |
| `student3@campus.test` | `Password123!` | Coastal Arts College |
| … | `Password123!` | (see `server/scripts/seed.js`) |

Use any of the `student{N}@campus.test` accounts with the same password.

---

## 🔐 Authentication & Security

- Passwords hashed with **bcrypt**.
- Access/refresh tokens issued per login; refresh tokens rotate and are stored per user.
- Cookies are HTTP-only and SameSite Lax, with Secure enabled automatically in production.
- Password reset + email verification tokens delivered via the `email` utility (nodemailer stub logs to console if SMTP not configured).
- Profile updates allow editing `name`, `university`, `bio`, `skills`, `avatar`, and `resumeUrl`.

---

## 🗂️ Projects & Collaboration

- **Fields**: title, summary, description, owner, collaborators, university, visibility, tags, tech stack, screenshots, attachments, pdfExportUrl.
- **Filters**: `q`, `university`, `tags`, `stack`, `visibility`.
- **Uploads**: Multer handles local disk storage by default; `config/cloud.js` abstracts S3/Cloudinary drivers.
- **PDF Export**: `/api/projects/:id/pdf` renders a project summary via Puppeteer and saves it under `/uploads`.
- **Invites**: Owners can send email invites with tokens (`/api/invites`). Invitees accept tokens via authenticated POST to `/api/invites/accept`, adding them as collaborators.

---

## 🧪 Testing

| Suite | Command |
| --- | --- |
| Backend unit/integration | `npm run test --workspace server` |
| Frontend unit/component | `npm run test --workspace client` |
| All workspaces | `npm run test` |
| Playwright E2E (optional) | `RUN_E2E=true npm run test:e2e` |

> ⚠️ The Playwright spec (`e2e/project-flow.spec.js`) expects both client and server to be running against a real Mongo database. It automatically skips unless `RUN_E2E=true` is set to avoid CI flakes.

---

## 🧰 Useful Scripts

| Command | Description |
| --- | --- |
| `npm run dev:client` / `npm run dev:server` | Start each workspace |
| `npm run lint` | ESLint for both client & server |
| `npm run build` | Build Vite client |
| `npm run format` | Prettier format (client + server) |
| `npm run seed --workspace server` | Seed Mongo with demo data |
| `npm run test:e2e` | Run Playwright specs (requires `RUN_E2E=true`) |

---

## 🌐 Deployment

1. **Backend** → Render or Railway  
   - Root: `server`  
   - Start: `npm run start`  
   - Ensure environment variables + MongoDB Atlas.
2. **Frontend** → Vercel  
   - Root: `client`  
   - Build: `npm run build`  
   - Set `VITE_API_URL` to your backend URL.

See [`deploy.md`](./deploy.md) for detailed steps, environment mappings, and post-deploy checklist.

---

## 🔄 CI/CD

GitHub Actions workflow (`.github/workflows/ci.yml`) runs on every push/PR:

1. Install dependencies
2. Lint (client + server)
3. Build the Vite client
4. Run backend Jest suite
5. Run frontend Vitest suite

Keep the pipeline green before merging or deploying.

---

## 🛡️ Security & Reporting

Security guidelines and disclosure process live in [`SECURITY.md`](./SECURITY.md). Highlights:

- No real secrets in git; use the `.env.example` files as references.
- Report vulnerabilities privately to `security@campuscollab.dev`.
- Dependencies should be updated via `npm audit` + Dependabot.

---

## 🙌 Contributing

1. Fork & clone the repo.
2. Install deps with `npm install`.
3. Create a feature branch.
4. Add tests + docs for any new functionality.
5. Run `npm run lint && npm run test`.
6. Submit a PR and ensure CI passes.

---

## 📄 License

This project is MIT-licensed. See `LICENSE` (add your preferred license if needed).

Happy collaborating! 🎓🚀

