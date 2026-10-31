# Run the project

## Local (without Docker)

```bash
npm install
npm run dev
```

## With Docker

```bash
docker compose up --build
```

Then open `http://localhost:5173`.

## Update workflow (Docker)

- For normal code changes (`src`, `public`), just save files; Vite reloads automatically.
- If changes do not appear, restart containers:

```bash
docker compose restart
```

- If you changed `package.json`, `Dockerfile`, or `docker-compose.yml`, rebuild:

```bash
docker compose down
docker compose up --build
```

- If you pulled new code from git:

```bash
git pull
docker compose up --build
```
