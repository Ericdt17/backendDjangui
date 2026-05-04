## Njangui monorepo

- `backend/`: API Node.js (Express), PostgreSQL, Drizzle, auth JWT (cookie HTTP-only)
- `client/`: React + Vite front-end

### Quick start

```bash
npm install

# Terminal 1
npm run dev:backend

# Terminal 2
npm run dev:client
```

### Docker (backend dev)

```bash
docker compose -f backend/docker-compose.dev.yml up --build
```

See `backend/README.md` and `client/README.md` for details.

