import { StravaAuth } from './dist/auth.js';

const auth = new StravaAuth();
console.log('Starting Strava authorization...\n');
const token = await auth.getToken();
console.log('\nAuthorization complete! Token saved to ~/.strava-mcp/tokens.json');
console.log('You can now use the MCP server normally.');
process.exit(0);
