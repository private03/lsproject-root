# Frontend

Next.js frontend for the project.

## Local setup

Install dependencies and create a local environment file:

```bash
cd frontend
npm install
cp .env.example .env.local
```

Review `.env.local`, then start the development server:

```bash
npm run dev
```

The application is available at [http://localhost:3000](http://localhost:3000).

## Environment variables

| Variable | Required | Visibility | Purpose |
| --- | --- | --- | --- |
| `NEXT_PUBLIC_API_URL` | Yes | Browser and server | Base URL used for frontend API requests, such as `http://localhost:8000` |

`NEXT_PUBLIC_` values are included in the browser bundle and must never contain
secrets. Next.js captures them when the application is built, so provide the
correct value in each deployment's build environment and rebuild after changing
it.

Local `.env*` files are ignored by Git. Keep `frontend/.env.example` updated with
safe example values whenever a required frontend variable is added. Because this
project uses `src/`, environment files belong in `frontend/`, not `frontend/src/`.

## Checks

Run the static checks before opening a pull request:

```bash
npm run lint
npm run typecheck
npm run build
```
