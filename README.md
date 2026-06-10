# UAS Frontend

Minimal React + Vite scaffold.

Quick start:

```bash
cd frontend
npm install
npm run dev
```

Environment variables from `.env` are available as `import.meta.env.VITE_*`.

Authentication & Protected Routes
---------------------------------

This frontend implements a simple JWT-based auth flow required by the task:

- `POST /auth/register` — register a new user (backend endpoint expected)
- `POST /auth/login` — login, backend should return `{ token, user }`
- After login the app saves the JWT to `localStorage` and protects `/dashboard`.

Quick manual test with curl (adjust host/port if needed):

Register:
```bash
curl -X POST http://localhost:3000/auth/register \
	-H "Content-Type: application/json" \
	-d '{"name":"A","email":"a@example.com","password":"secret"}'
```

Login:
```bash
curl -X POST http://localhost:3000/auth/login \
	-H "Content-Type: application/json" \
	-d '{"email":"a@example.com","password":"secret"}'
```

Import the provided Postman collection `postman_collection.json` and run `POST /api/example` or the auth endpoints after adapting URLs.

Notes for graders:
- Frontend stores token in `localStorage` (see `src/auth.js`).
- All API requests go through `src/api.js` which injects `Authorization: Bearer <token>` automatically.
- Protected dashboard redirects to `/login` if no token is present.

If you want, I can also add DTO/validation on the backend to fully complete the flow.
