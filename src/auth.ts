import fs from 'fs';
import path from 'path';
import http from 'http';
import { execSync } from 'child_process';
import axios from 'axios';

const TOKEN_PATH = path.join(process.env.HOME ?? '/tmp', '.strava-mcp', 'tokens.json');
const REDIRECT_URI = 'http://localhost:3000/callback';
const SCOPE = 'read,read_all,profile:read_all,profile:write,activity:read_all,activity:write';

interface Tokens {
  access_token: string;
  refresh_token: string;
  expires_at: number;
}

export class StravaAuth {
  private clientId: string;
  private clientSecret: string;
  private tokens: Tokens | null = null;

  constructor() {
    this.clientId = process.env.STRAVA_CLIENT_ID ?? '';
    this.clientSecret = process.env.STRAVA_CLIENT_SECRET ?? '';
    if (!this.clientId || !this.clientSecret) {
      throw new Error('STRAVA_CLIENT_ID and STRAVA_CLIENT_SECRET must be set');
    }
  }

  async getToken(): Promise<string> {
    if (!this.tokens) this.tokens = this.load();
    if (!this.tokens) this.tokens = await this.authorize();
    if (Date.now() / 1000 > this.tokens.expires_at - 300) {
      this.tokens = await this.refresh(this.tokens.refresh_token);
    }
    return this.tokens.access_token;
  }

  private load(): Tokens | null {
    try {
      if (fs.existsSync(TOKEN_PATH)) return JSON.parse(fs.readFileSync(TOKEN_PATH, 'utf-8'));
    } catch {}
    return null;
  }

  private save(tokens: Tokens): void {
    fs.mkdirSync(path.dirname(TOKEN_PATH), { recursive: true });
    fs.writeFileSync(TOKEN_PATH, JSON.stringify(tokens, null, 2));
  }

  private authorize(): Promise<Tokens> {
    return new Promise((resolve, reject) => {
      const server = http.createServer(async (req, res) => {
        if (!req.url?.startsWith('/callback')) return;
        const code = new URL(req.url, 'http://localhost:3000').searchParams.get('code');
        res.writeHead(200, { 'Content-Type': 'text/html' });
        res.end('<h1>Strava authorization successful! You can close this tab.</h1>');
        server.close();
        try {
          const tokens = await this.exchange(code!);
          this.save(tokens);
          resolve(tokens);
        } catch (e) { reject(e); }
      });

      server.listen(3000, () => {
        const url = `https://www.strava.com/oauth/authorize?client_id=${this.clientId}&response_type=code&redirect_uri=${encodeURIComponent(REDIRECT_URI)}&approval_prompt=force&scope=${SCOPE}`;
        process.stderr.write(`\nOpen this URL to authorize Strava:\n${url}\n\n`);
        try {
          execSync(`xdg-open "${url}" 2>/dev/null || open "${url}" 2>/dev/null || true`);
        } catch {}
      });
    });
  }

  private async exchange(code: string): Promise<Tokens> {
    const { data } = await axios.post('https://www.strava.com/oauth/token', {
      client_id: this.clientId,
      client_secret: this.clientSecret,
      code,
      grant_type: 'authorization_code',
    });
    return { access_token: data.access_token, refresh_token: data.refresh_token, expires_at: data.expires_at };
  }

  private async refresh(refreshToken: string): Promise<Tokens> {
    const { data } = await axios.post('https://www.strava.com/oauth/token', {
      client_id: this.clientId,
      client_secret: this.clientSecret,
      refresh_token: refreshToken,
      grant_type: 'refresh_token',
    });
    const tokens: Tokens = { access_token: data.access_token, refresh_token: data.refresh_token, expires_at: data.expires_at };
    this.save(tokens);
    return tokens;
  }
}
