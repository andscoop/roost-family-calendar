# Roost

A family info screen for an iPad: today's events from Google Calendar, weather, and later a kids chore chart. Self-hosted on the home network.

## Develop

Requires Node 20+.

```
npm run dev
```

Open `http://<host-ip>:3000` on the iPad or any browser. Edits to `public/` reload connected browsers. Edits to `server/` restart the server (`node --watch`).

## Layout

- `public/`: the PWA front end
- `server/`: small Node server (later: Google Calendar proxy, chores storage)

## Tracking

Work is tracked in GitHub Issues. Use the templates in `.github/ISSUE_TEMPLATE/`.
