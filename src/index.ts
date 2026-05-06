import { Server } from '@modelcontextprotocol/sdk/server/index.js';
import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js';
import {
  CallToolRequestSchema,
  ListToolsRequestSchema,
  ErrorCode,
  McpError,
} from '@modelcontextprotocol/sdk/types.js';
import { StravaAuth } from './auth.js';
import { StravaClient } from './strava.js';
import { allTools, dispatch } from './tools/index.js';

const auth = new StravaAuth();
const stravaClient = new StravaClient(auth);

const server = new Server(
  { name: 'strava-mcp', version: '1.0.0' },
  { capabilities: { tools: {} } }
);

server.setRequestHandler(ListToolsRequestSchema, async () => ({ tools: allTools }));

server.setRequestHandler(CallToolRequestSchema, async (request) => {
  try {
    const result = await dispatch(
      request.params.name,
      (request.params.arguments ?? {}) as Record<string, unknown>,
      stravaClient,
    );
    return {
      content: [{ type: 'text', text: JSON.stringify(result, null, 2) }],
    };
  } catch (err: unknown) {
    const e = err as { response?: { status: number; data: unknown }; message?: string };
    if (e.response) {
      throw new McpError(
        ErrorCode.InternalError,
        `Strava API ${e.response.status}: ${JSON.stringify(e.response.data)}`,
      );
    }
    throw new McpError(ErrorCode.InternalError, e.message ?? String(err));
  }
});

const transport = new StdioServerTransport();
await server.connect(transport);
