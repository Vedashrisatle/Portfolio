# Vedashri Satle — Developer Portfolio + Hidden Admin CMS

A full-stack MERN portfolio starter built from scratch. Public content is API-driven; `/admin/login` is the only admin entry point and no admin link is rendered publicly.

## Stack
- Client: React, Vite, React Router, Tailwind CSS, Axios, Framer Motion, Lucide React
- Server: Node.js, Express, Mongoose, JWT in HTTP-only cookies, bcrypt, Helmet, rate limiting, express-validator
- Media: Cloudinary (images and PDFs)

## Requirements
Node.js 20+, npm, MongoDB Atlas/local MongoDB, and a Cloudinary account.

## 1. Configure the backend
```bash
cd server
cp .env.example .env
npm install
```
Fill in `MONGODB_URI`, `JWT_SECRET` (32+ random characters), `CLIENT_URL`, and Cloudinary credentials. Create the initial admin account:
```bash
npm run seed:admin
```
The script reads `ADMIN_NAME`, `ADMIN_EMAIL`, and `ADMIN_PASSWORD` from `.env`, hashes the password, and refuses to overwrite an existing admin.

## 2. Configure the frontend
```bash
cd ../client
npm install
cp .env.example .env
```
Set `VITE_API_URL=http://localhost:5000/api`.

## 3. Run locally
Terminal 1:
```bash
cd server && npm run dev
```
Terminal 2:
```bash
cd client && npm run dev
```
Public site: http://localhost:5173 · Admin: http://localhost:5173/admin/login

## Security notes
- Admin sessions use signed JWTs in `HttpOnly`, `SameSite=Lax` cookies. Production cookies are `Secure`.
- No public registration route exists. Admin creation is a backend-only seed script.
- Login is rate-limited; API uses Helmet, CORS allowlisting, request validation, upload limits and MIME checks.
- Set a strong unique JWT secret. Use HTTPS in production. If frontend and API are on different sites, configure `COOKIE_SAME_SITE=none`, `COOKIE_SECURE=true`, and review CSRF protections before deployment. Keep frontend/API same-site where possible.
- Cloudinary credentials and MongoDB URI must never be exposed through `VITE_` variables.
- Add a production CSRF token strategy if you change cookie policy or host the app cross-site. Do not disable origin checks.

## Content management
The admin dashboard supports overview, projects, certifications, skills, experience, achievements, education, About, resume, messages and website settings. Public pages read from `/api/public/*`; updates made in admin appear after the next query/refetch.

## Deployment
Deploy `server` and `client` separately. Set server `NODE_ENV=production`, `CLIENT_URL` to the deployed frontend origin, `COOKIE_SECURE=true`, and all secrets in the hosting provider's secret manager. Set client `VITE_API_URL` to the deployed API `/api` URL and rebuild. Configure Cloudinary and MongoDB network access. Never commit `.env` files.

## Notes / next steps
This is a working foundation, not a substitute for deployment-specific security review. Before public launch, add automated tests, a CSRF strategy appropriate to the final hosting topology, monitoring/backups, and verify every upload format and role boundary in the deployed environment.
