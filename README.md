# Couple Canvas

A Next.js couples web app built in small, reviewable parts. This first part adds simple email/password authentication and a protected dashboard.

## Tech stack

- Next.js App Router with TypeScript
- React 19
- Prisma ORM
- PostgreSQL, ready for local Docker or AWS RDS later
- HttpOnly cookie sessions backed by a SQL `Session` table
- bcrypt password hashing

## Getting started

1. Install dependencies:

   ```bash
   npm install
   ```

2. Copy environment variables:

   ```bash
   cp .env.example .env
   ```

3. Start local Postgres:

   ```bash
   docker compose up -d
   ```

4. Run the database migration:

   ```bash
   npm run prisma:migrate
   ```

5. Start the app:

   ```bash
   npm run dev
   ```

Open http://localhost:3000, create an account, and visit the protected dashboard.

## Auth behavior in this part

- Users sign up with name, email, and password.
- Passwords are hashed before storage.
- Login creates a random session token stored in an HttpOnly cookie.
- The database only stores a SHA-256 hash of the session token.
- `/dashboard` redirects unauthenticated visitors to `/login`.

## Planned next parts

1. Partner invite code and couple connection model.
2. Real-time drawing canvas shared between partners.
3. Optional two-canvas layout with one canvas per partner.
4. AWS deployment setup with RDS Postgres and a container deployment target.
