import type { StravaClient } from '../strava.js';

export const segmentTools = [
  {
    name: 'get_segment',
    description: 'Get a specific segment by ID',
    inputSchema: {
      type: 'object' as const,
      properties: {
        id: { type: 'number', description: 'Segment ID' },
      },
      required: ['id'],
    },
  },
  {
    name: 'list_starred_segments',
    description: 'List segments starred by the authenticated athlete',
    inputSchema: {
      type: 'object' as const,
      properties: {
        page: { type: 'number' },
        per_page: { type: 'number' },
      },
    },
  },
  {
    name: 'star_segment',
    description: 'Star or unstar a segment',
    inputSchema: {
      type: 'object' as const,
      properties: {
        id: { type: 'number', description: 'Segment ID' },
        starred: { type: 'boolean', description: 'true to star, false to unstar' },
      },
      required: ['id', 'starred'],
    },
  },
  {
    name: 'get_segment_leaderboard',
    description: 'Get the top efforts leaderboard for a segment',
    inputSchema: {
      type: 'object' as const,
      properties: {
        id: { type: 'number', description: 'Segment ID' },
        gender: { type: 'string', description: 'M or F' },
        age_group: { type: 'string', description: '0_19, 20_24, 25_34, 35_44, 45_54, 55_64, 65_69, 70_74, 75_plus' },
        weight_class: { type: 'string' },
        following: { type: 'boolean', description: 'Only show following athletes' },
        club_id: { type: 'number' },
        date_range: { type: 'string', description: 'this_year, this_month, this_week, today' },
        context_entries: { type: 'number' },
        page: { type: 'number' },
        per_page: { type: 'number' },
      },
      required: ['id'],
    },
  },
  {
    name: 'explore_segments',
    description: 'Find segments within a bounding box (up to 10 results)',
    inputSchema: {
      type: 'object' as const,
      properties: {
        bounds: { type: 'string', description: 'SW lat,SW lng,NE lat,NE lng — e.g. "37.7,-122.5,37.8,-122.4"' },
        activity_type: { type: 'string', description: 'running or riding' },
        min_cat: { type: 'number', description: 'Min climb category 0-5' },
        max_cat: { type: 'number', description: 'Max climb category 0-5' },
      },
      required: ['bounds'],
    },
  },
  {
    name: 'get_segment_streams',
    description: 'Get data streams for a segment (distance, latlng, altitude)',
    inputSchema: {
      type: 'object' as const,
      properties: {
        id: { type: 'number', description: 'Segment ID' },
        keys: { type: 'string', description: 'Comma-separated: distance,latlng,altitude' },
        key_by_type: { type: 'boolean' },
      },
      required: ['id', 'keys'],
    },
  },
  {
    name: 'list_segment_efforts',
    description: 'List efforts on a segment by the authenticated athlete',
    inputSchema: {
      type: 'object' as const,
      properties: {
        segment_id: { type: 'number', description: 'Segment ID' },
        start_date_local: { type: 'string', description: 'ISO 8601 start datetime' },
        end_date_local: { type: 'string', description: 'ISO 8601 end datetime' },
        per_page: { type: 'number' },
      },
      required: ['segment_id'],
    },
  },
  {
    name: 'get_segment_effort',
    description: 'Get a specific segment effort by ID',
    inputSchema: {
      type: 'object' as const,
      properties: {
        id: { type: 'number', description: 'Segment effort ID' },
      },
      required: ['id'],
    },
  },
];

export async function handleSegmentTool(name: string, args: Record<string, unknown>, client: StravaClient) {
  const { id, ...rest } = args;
  switch (name) {
    case 'get_segment': return client.get(`/segments/${id}`);
    case 'list_starred_segments': return client.get('/segments/starred', args);
    case 'star_segment': return client.put(`/segments/${id}/starred`, { starred: rest.starred });
    case 'get_segment_leaderboard': return client.get(`/segments/${id}/leaderboard`, rest);
    case 'explore_segments': return client.get('/segments/explore', args);
    case 'get_segment_streams': return client.get(`/segments/${id}/streams`, {
      keys: rest.keys,
      key_by_type: rest.key_by_type ?? true,
    });
    case 'list_segment_efforts': return client.get('/segment_efforts', args);
    case 'get_segment_effort': return client.get(`/segment_efforts/${id}`);
    default: throw new Error(`Unknown tool: ${name}`);
  }
}
