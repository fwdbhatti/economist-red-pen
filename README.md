# The Economist Red Pen

A rigorous editor for economic writing, powered by Claude Opus 5.5.

## Stack

- Next.js 15 (App Router) · TypeScript · React 18
- Tailwind CSS 3
- Anthropic TypeScript SDK, default model `claude-opus-5-5` (`lib/claude.ts`)

## Local dev

```bash
cp .env.example .env.local   # add your ANTHROPIC_API_KEY
npm install
npm run dev
```

Open <http://localhost:3000/economist>.

## API

`POST /economist/api/evaluate`: multipart form with `draft` (file), optional `sources` (files) and `rules` (JSON).
`POST /economist/api/graph`: JSON with `draft`, `sources` and `mistakes`.

## Model notes

- Default: `claude-opus-5-5`. Set `ANTHROPIC_MODEL=claude-fable-5-2` to use Fable 5.2 (about twice the token price).
- Effort: `medium` for the three editorial checks and graph links, `low` for concept extraction.

## Deploy

Hosted on Vercel. Set `ANTHROPIC_API_KEY` (and optionally `ANTHROPIC_MODEL`) in the Vercel project settings, then redeploy.
