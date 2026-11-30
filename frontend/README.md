# NEXUS Frontend

A custom light-theme enterprise support workspace built with React, TypeScript, Vite, Tailwind CSS v4, React Router, Axios, Recharts and Lucide.

## Requirements
- Node.js 22+
- NEXUS Spring Boot backend running at `http://localhost:8080`

## Setup
```bash
cd frontend
cp .env.example .env
npm install
npm run dev
```
Open http://localhost:5173.

## Production build
```bash
npm run build
npm run preview
```

## Backend integration
The frontend expects these existing endpoints:
- `POST /api/auth/login`
- `POST /api/users` (public registration)
- `GET /api/users`, `GET /api/users/{id}`, `PUT /api/users/{id}`, `DELETE /api/users/{id}`
- `GET /api/tickets`, `GET /api/tickets/{id}`, `POST /api/tickets`, `PUT /api/tickets/{id}`, `DELETE /api/tickets/{id}`
- `GET /api/tickets/{ticketId}/comments`
- `POST /api/tickets/{ticketId}/comments`

During local development, Vite proxies `/api` requests to `http://localhost:8080`, avoiding a browser CORS dependency. Set `VITE_API_BASE_URL` in `.env` only when deploying the frontend separately from the backend.

## Important integration notes
- JWT is stored in browser localStorage and sent as `Authorization: Bearer <token>` by the Axios request interceptor.
- A 401 response clears the local session and redirects to login.
- Ticket comment creation currently sends `{ "content": "..." }`. If the existing `TicketCommentRequest` DTO uses a different property name, update the payload in `src/api/nexus.ts` (`addComment`) to match that DTO.
- Dashboard metrics are derived from live ticket and user API responses. The six-month chart groups ticket records by `createdAt`; it is not fabricated analytics.
- The current backend registration endpoint assigns the CUSTOMER role. Role assignment controls should only be added when backend authorization supports them.
- UI route protection is a usability layer. The backend remains the security boundary.
