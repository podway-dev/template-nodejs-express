# Node.js Express — Podway Template

A minimal Express.js API pre-configured to deploy on Podway.

## What's included

- Express.js 4.x
- `/health` endpoint (required by Podway for health checks)
- Listens on port 8080 (Podway default)
- Production-ready Dockerfile

## Getting started

1. Deploy this template from the Podway dashboard
2. Podway will fork this repo to your GitHub account
3. Your first build will trigger automatically

## Customizing

Add your routes in `src/index.js` or split them into separate files:

```js
app.get('/api/users', (req, res) => {
  res.json({ users: [] });
});
```

## Environment variables

Set environment variables in Podway's dashboard under your environment's **Configuration** tab.

Access them in your app:

```js
const DB_URL = process.env.DATABASE_URL;
```

## Health check

Podway uses `GET /health` to verify your app is running. Keep this endpoint returning a 200 response.
