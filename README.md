# strava-mcp

A [Model Context Protocol](https://modelcontextprotocol.io) (MCP) server that connects Claude (or any MCP-compatible AI) directly to the Strava API. Ask questions about your training, analyse activities, explore segments, and manage your data — all through natural language, without leaving your AI assistant.

## Motivation

Strava holds a rich history of athletic data — runs, rides, swims, power curves, heart rate zones, segment PRs — but accessing it means switching to the app or writing custom scripts against the REST API. This project bridges that gap: by exposing Strava as MCP tools, an AI assistant can query, reason about, and act on your training data inline, in the same conversation where you're already working.

Practical use cases:

- "How many kilometers did I run last month?"
- "What was my average power on my last 5 rides?"
- "Find cycling segments near São Paulo and show me the leaderboard."
- "Log a manual recovery walk from this morning."
- "Which gear have I been using the most this year?"

## Stack

| Layer | Technology |
|---|---|
| Runtime | Node.js (ESM) |
| Language | TypeScript 5 |
| MCP SDK | `@modelcontextprotocol/sdk` |
| HTTP client | `axios` |
| Auth | Strava OAuth 2.0 (authorization code flow) |
| Build | `tsc` → `dist/` |

## Tools exposed (29 total)

**Athlete** — profile, stats, heart rate / power zones, weight & FTP update

**Activities** — list, get, create, update, delete; laps, zones, comments, kudos, raw data streams (HR, watts, cadence, GPS, altitude…)

**Segments** — get, star/unstar, leaderboard, explore by bounding box, effort history, raw streams

**Clubs** — list joined clubs, members, admins, recent club activities

**Gear** — bike and shoe details by gear ID

**Routes** — get route, list athlete routes, route streams

## Setup

### 1. Create a Strava API application

Go to [strava.com/settings/api](https://www.strava.com/settings/api) and create an app. Set the **Authorization Callback Domain** to `localhost`.

Copy your **Client ID** and **Client Secret**.

### 2. Install dependencies and build

```bash
npm install
npm run build
```

### 3. Register with Claude Code

Add to `~/.claude/mcp.json`:

```json
{
  "mcpServers": {
    "strava": {
      "command": "node",
      "args": ["/path/to/strava-mcp/dist/index.js"],
      "env": {
        "STRAVA_CLIENT_ID": "<your-client-id>",
        "STRAVA_CLIENT_SECRET": "<your-client-secret>"
      }
    }
  }
}
```

### 4. Authorize

On the first tool call, the server opens a Strava authorization URL in your browser and starts a local callback server on port 3000. After you approve, tokens are cached at `~/.strava-mcp/tokens.json` and refreshed automatically on expiry.

## Development

```bash
npm run dev   # run with tsx (no build step)
npm run build # compile TypeScript to dist/
npm start     # run compiled output
```

## Project structure

```
src/
  index.ts      # MCP server entry point
  auth.ts       # OAuth 2.0 flow and token management
  strava.ts     # Axios wrapper over Strava API v3
  tools/
    athlete.ts
    activities.ts
    segments.ts
    clubs.ts
    gear.ts
    routes.ts
    index.ts    # tool registry and dispatcher
```
