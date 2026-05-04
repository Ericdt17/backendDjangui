## Njangui monorepo

- `server/`: API Node.js (Express), PostgreSQL, Drizzle, auth JWT (cookie HTTP-only)
- `client/`: React + Vite front-end

### Quick start

```bash
npm install

# Terminal 1
npm run dev:server

# Terminal 2
npm run dev:client
```

### Docker (backend dev)

```bash
docker compose -f server/docker-compose.dev.yml up --build
```

See `server/README.md` and `client/README.md` for details.

