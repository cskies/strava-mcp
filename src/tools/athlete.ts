import type { StravaClient } from '../strava.js';

export const athleteTools = [
  {
    name: 'get_athlete',
    description: 'Get the authenticated athlete profile',
    inputSchema: { type: 'object' as const, properties: {} },
  },
  {
    name: 'update_athlete',
    description: 'Update the authenticated athlete weight and/or FTP',
    inputSchema: {
      type: 'object' as const,
      properties: {
        weight: { type: 'number', description: 'Weight in kg' },
        ftp: { type: 'number', description: 'Functional threshold power' },
      },
    },
  },
  {
    name: 'get_athlete_stats',
    description: 'Get activity stats for an athlete (totals for recent, YTD, all-time)',
    inputSchema: {
      type: 'object' as const,
      properties: {
        id: { type: 'number', description: 'Athlete ID' },
      },
      required: ['id'],
    },
  },
  {
    name: 'get_athlete_zones',
    description: 'Get heart rate and power zones for the authenticated athlete',
    inputSchema: { type: 'object' as const, properties: {} },
  },
];

export async function handleAthleteTool(name: string, args: Record<string, unknown>, client: StravaClient) {
  const { id, ...rest } = args;
  switch (name) {
    case 'get_athlete': return client.get('/athlete');
    case 'update_athlete': return client.put('/athlete', args);
    case 'get_athlete_stats': return client.get(`/athletes/${id}/stats`);
    case 'get_athlete_zones': return client.get('/athlete/zones');
    default: throw new Error(`Unknown tool: ${name}`);
  }
  void rest;
}
