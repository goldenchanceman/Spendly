# Spendly backend

Express + TypeScript + PostgreSQL + Prisma API.

## Setup (PowerShell)
1. Open terminal in this `server` folder and run `npm install`.
2. Create a PostgreSQL database named `spendly` (for example: `CREATE DATABASE spendly;`).
3. Copy `.env.example` to `.env`, then replace `YOUR_PASSWORD` with your PostgreSQL password. Keep `.env` private.
4. Run `npx prisma generate` and `npx prisma migrate dev --name init`.
5. Run `npm run dev`.

API base: `http://localhost:4000/api`  
Health: `GET /api/health`

## Endpoints
- `GET /api/transactions` list; optional `type=INCOME|EXPENSE`, `category`, `search`, `from`, `to`, `sort=asc|desc`
- `GET /api/transactions/:id` get one
- `POST /api/transactions` create
- `PATCH /api/transactions/:id` update provided fields
- `DELETE /api/transactions/:id` delete
- `GET /api/dashboard/summary` income, expenses, balance, count, expenses by category

### POST body example
```json
{
  "title": "Coffee", "amount": 4.5, "type": "EXPENSE",
  "category": "Food", "date": "2026-12-19T12:00:00.000Z",
  "description": "Coffee with a friend"
}
```

Responses wrap records in `{ "data": ... }`; amounts are converted to JavaScript numbers. For the frontend, set `.env.local` to `NEXT_PUBLIC_API_URL=http://localhost:4000/api` and fetch `${API_URL}/transactions`.

This starter intentionally has no login/authentication or user-level data separation. Add those before allowing multiple real users or deploying private financial data.
