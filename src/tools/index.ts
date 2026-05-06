import type { StravaClient } from '../strava.js';
import { athleteTools, handleAthleteTool } from './athlete.js';
import { activityTools, handleActivityTool } from './activities.js';
import { segmentTools, handleSegmentTool } from './segments.js';
import { clubTools, handleClubTool } from './clubs.js';
import { gearTools, handleGearTool } from './gear.js';
import { routeTools, handleRouteTool } from './routes.js';

export const allTools = [
  ...athleteTools,
  ...activityTools,
  ...segmentTools,
  ...clubTools,
  ...gearTools,
  ...routeTools,
];

const toolMap: Record<string, (name: string, args: Record<string, unknown>, client: StravaClient) => Promise<unknown>> = {};

for (const t of athleteTools) toolMap[t.name] = handleAthleteTool;
for (const t of activityTools) toolMap[t.name] = handleActivityTool;
for (const t of segmentTools) toolMap[t.name] = handleSegmentTool;
for (const t of clubTools) toolMap[t.name] = handleClubTool;
for (const t of gearTools) toolMap[t.name] = handleGearTool;
for (const t of routeTools) toolMap[t.name] = handleRouteTool;

export async function dispatch(name: string, args: Record<string, unknown>, client: StravaClient) {
  const handler = toolMap[name];
  if (!handler) throw new Error(`Unknown tool: ${name}`);
  return handler(name, args, client);
}
