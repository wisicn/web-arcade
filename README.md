# Web Arcade

A small retro-style game arcade hosted on Cloudflare Workers. Static HTML games are served from `./public` via Workers Static Assets, with a thin Worker entrypoint in `src/index.js`.

## Games

- **Tank Battle** (`/tank`) — a Battle City–style tank game rendered on canvas.

## Project structure

```text
web-arcade/
├── README.md        # This file
├── public/          # Static assets (HTML games)
│   ├── index.html   # Arcade home page
│   └── tank.html    # Tank Battle game
├── src/
│   └── index.js     # Worker entrypoint (forwards requests to assets)
├── wrangler.jsonc   # Wrangler / Workers configuration
├── LICENSE          # MIT license
└── package.json
```

## Run locally

Requires [Node.js](https://nodejs.org) and npm.

```bash
# 1. Install dependencies (wrangler)
npm install

# 2. Start the dev server
npm run dev
```

`wrangler dev` runs the Worker in a local `workerd` runtime and serves the static assets from `./public` with hot reload. Open the printed URL (default: <http://localhost:8787>).

Useful variants:

```bash
npx wrangler dev --remote      # run on Cloudflare's edge instead of locally
npx wrangler dev --port 3000   # use a different port
```

## Deploy

```bash
npm run deploy
```

`wrangler deploy` uploads the Worker and static assets to Cloudflare. You may be prompted to log in on first use:

```bash
npx wrangler login
```

## Credits

Made by a local LLM — **AtomicChat/Qwen4-35B-A3B-Uncensored-GGUF:AD-Q4_K_M** — running in [Splash](https://github.com/incoai/splash).

## License

[MIT](LICENSE)
