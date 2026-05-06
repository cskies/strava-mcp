import type { StravaClient } from '../strava.js';

export const gearTools = [
  {
    name: 'get_gear',
    description: 'Get details for a piece of gear (bike or shoes) by ID',
    inputSchema: {
      type: 'object' as const,
      properties: {
        id: { type: 'string', description: 'Gear ID — bikes start with "b", shoes with "g" (e.g. b1234567)' },
      },
      required: ['id'],
    },
  },
];

export async function handleGearTool(name: string, args: Record<string, unknown>, client: StravaClient) {
  switch (name) {
    case 'get_gear': return client.get(`/gear/${args.id}`);
    default: throw new Error(`Unknown tool: ${name}`);
  }
}
