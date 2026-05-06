import type { StravaClient } from '../strava.js';

export const activityTools = [
  {
    name: 'list_activities',
    description: 'List the authenticated athlete activities, newest first',
    inputSchema: {
      type: 'object' as const,
      properties: {
        before: { type: 'number', description: 'Unix timestamp — return activities before this time' },
        after: { type: 'number', description: 'Unix timestamp — return activities after this time' },
        page: { type: 'number', description: 'Page number (default 1)' },
        per_page: { type: 'number', description: 'Items per page (default 30, max 200)' },
      },
    },
  },
  {
    name: 'get_activity',
    description: 'Get a specific activity by ID',
    inputSchema: {
      type: 'object' as const,
      properties: {
        id: { type: 'number', description: 'Activity ID' },
        include_all_efforts: { type: 'boolean', description: 'Include all segment efforts' },
      },
      required: ['id'],
    },
  },
  {
    name: 'create_activity',
    description: 'Create a manual activity',
    inputSchema: {
      type: 'object' as const,
      properties: {
        name: { type: 'string', description: 'Activity name' },
        sport_type: { type: 'string', description: 'e.g. Run, Ride, Swim, Walk, Hike' },
        start_date_local: { type: 'string', description: 'ISO 8601 datetime (e.g. 2024-01-01T10:00:00Z)' },
        elapsed_time: { type: 'number', description: 'Elapsed time in seconds' },
        description: { type: 'string' },
        distance: { type: 'number', description: 'Distance in meters' },
        trainer: { type: 'number', description: '1 if trainer activity' },
        commute: { type: 'number', description: '1 if commute' },
      },
      required: ['name', 'sport_type', 'start_date_local', 'elapsed_time'],
    },
  },
  {
    name: 'update_activity',
    description: 'Update a specific activity',
    inputSchema: {
      type: 'object' as const,
      properties: {
        id: { type: 'number', description: 'Activity ID' },
        name: { type: 'string' },
        sport_type: { type: 'string' },
        description: { type: 'string' },
        gear_id: { type: 'string' },
        trainer: { type: 'boolean' },
        commute: { type: 'boolean' },
        hide_from_home: { type: 'boolean' },
      },
      required: ['id'],
    },
  },
  {
    name: 'delete_activity',
    description: 'Delete an activity',
    inputSchema: {
      type: 'object' as const,
      properties: {
        id: { type: 'number', description: 'Activity ID' },
      },
      required: ['id'],
    },
  },
  {
    name: 'get_activity_comments',
    description: 'List comments on an activity',
    inputSchema: {
      type: 'object' as const,
      properties: {
        id: { type: 'number', description: 'Activity ID' },
        page_size: { type: 'number' },
        after_cursor: { type: 'string' },
      },
      required: ['id'],
    },
  },
  {
    name: 'get_activity_kudoers',
    description: 'List athletes who kudosed an activity',
    inputSchema: {
      type: 'object' as const,
      properties: {
        id: { type: 'number', description: 'Activity ID' },
        page: { type: 'number' },
        per_page: { type: 'number' },
      },
      required: ['id'],
    },
  },
  {
    name: 'get_activity_laps',
    description: 'Get laps for an activity',
    inputSchema: {
      type: 'object' as const,
      properties: {
        id: { type: 'number', description: 'Activity ID' },
      },
      required: ['id'],
    },
  },
  {
    name: 'get_activity_zones',
    description: 'Get heart rate and power zones breakdown for an activity',
    inputSchema: {
      type: 'object' as const,
      properties: {
        id: { type: 'number', description: 'Activity ID' },
      },
      required: ['id'],
    },
  },
  {
    name: 'get_activity_streams',
    description: 'Get raw data streams for an activity (time, distance, heartrate, watts, cadence, etc.)',
    inputSchema: {
      type: 'object' as const,
      properties: {
        id: { type: 'number', description: 'Activity ID' },
        keys: {
          type: 'string',
          description: 'Comma-separated stream keys: time,distance,latlng,altitude,velocity_smooth,heartrate,cadence,watts,temp,moving,grade_smooth',
        },
        key_by_type: { type: 'boolean', description: 'Index result by stream type (default true)' },
      },
      required: ['id', 'keys'],
    },
  },
];

export async function handleActivityTool(name: string, args: Record<string, unknown>, client: StravaClient) {
  const { id, ...rest } = args;
  switch (name) {
    case 'list_activities': return client.get('/athlete/activities', args);
    case 'get_activity': return client.get(`/activities/${id}`, rest);
    case 'create_activity': return client.post('/activities', args);
    case 'update_activity': return client.put(`/activities/${id}`, rest);
    case 'delete_activity': return client.delete(`/activities/${id}`);
    case 'get_activity_comments': return client.get(`/activities/${id}/comments`, rest);
    case 'get_activity_kudoers': return client.get(`/activities/${id}/kudos`, rest);
    case 'get_activity_laps': return client.get(`/activities/${id}/laps`);
    case 'get_activity_zones': return client.get(`/activities/${id}/zones`);
    case 'get_activity_streams': return client.get(`/activities/${id}/streams`, {
      keys: rest.keys,
      key_by_type: rest.key_by_type ?? true,
    });
    default: throw new Error(`Unknown tool: ${name}`);
  }
}
