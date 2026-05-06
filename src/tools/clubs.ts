import type { StravaClient } from '../strava.js';

export const clubTools = [
  {
    name: 'list_athlete_clubs',
    description: 'List clubs the authenticated athlete belongs to',
    inputSchema: {
      type: 'object' as const,
      properties: {
        page: { type: 'number' },
        per_page: { type: 'number' },
      },
    },
  },
  {
    name: 'get_club',
    description: 'Get a specific club by ID',
    inputSchema: {
      type: 'object' as const,
      properties: {
        id: { type: 'number', description: 'Club ID' },
      },
      required: ['id'],
    },
  },
  {
    name: 'get_club_activities',
    description: 'List recent activities by club members',
    inputSchema: {
      type: 'object' as const,
      properties: {
        id: { type: 'number', description: 'Club ID' },
        page: { type: 'number' },
        per_page: { type: 'number' },
      },
      required: ['id'],
    },
  },
  {
    name: 'get_club_members',
    description: 'List members of a club',
    inputSchema: {
      type: 'object' as const,
      properties: {
        id: { type: 'number', description: 'Club ID' },
        page: { type: 'number' },
        per_page: { type: 'number' },
      },
      required: ['id'],
    },
  },
  {
    name: 'get_club_admins',
    description: 'List admins of a club',
    inputSchema: {
      type: 'object' as const,
      properties: {
        id: { type: 'number', description: 'Club ID' },
        page: { type: 'number' },
        per_page: { type: 'number' },
      },
      required: ['id'],
    },
  },
];

export async function handleClubTool(name: string, args: Record<string, unknown>, client: StravaClient) {
  const { id, ...rest } = args;
  switch (name) {
    case 'list_athlete_clubs': return client.get('/athlete/clubs', args);
    case 'get_club': return client.get(`/clubs/${id}`);
    case 'get_club_activities': return client.get(`/clubs/${id}/activities`, rest);
    case 'get_club_members': return client.get(`/clubs/${id}/members`, rest);
    case 'get_club_admins': return client.get(`/clubs/${id}/admins`, rest);
    default: throw new Error(`Unknown tool: ${name}`);
  }
}
