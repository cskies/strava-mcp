import type { StravaClient } from '../strava.js';

export const routeTools = [
  {
    name: 'get_route',
    description: 'Get a specific route by ID',
    inputSchema: {
      type: 'object' as const,
      properties: {
        id: { type: 'number', description: 'Route ID' },
      },
      required: ['id'],
    },
  },
  {
    name: 'list_athlete_routes',
    description: 'List routes created by an athlete',
    inputSchema: {
      type: 'object' as const,
      properties: {
        id: { type: 'number', description: 'Athlete ID' },
        page: { type: 'number' },
        per_page: { type: 'number' },
      },
      required: ['id'],
    },
  },
  {
    name: 'get_route_streams',
    description: 'Get data streams for a route (latlng, distance, altitude, smooth_velocity)',
    inputSchema: {
      type: 'object' as const,
      properties: {
        id: { type: 'number', description: 'Route ID' },
      },
      required: ['id'],
    },
  },
];

export async function handleRouteTool(name: string, args: Record<string, unknown>, client: StravaClient) {
  const { id, ...rest } = args;
  switch (name) {
    case 'get_route': return client.get(`/routes/${id}`);
    case 'list_athlete_routes': return client.get(`/athletes/${id}/routes`, rest);
    case 'get_route_streams': return client.get(`/routes/${id}/streams`);
    default: throw new Error(`Unknown tool: ${name}`);
  }
}
