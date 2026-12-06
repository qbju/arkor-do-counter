import { durableObject } from '@stayingupwind/sdk';
import type { Counter } from '../../../src/objects/counter';

function ns() {
  return durableObject<Counter>('COUNTERS');
}
export async function GET() {
  const c = ns();
  if (!c) return new Response('Binding unavailable', { status: 503 });
  return Response.json({ count: await c.getByName('visits', { locationHint: 'apac' }).current() });
}
export async function POST() {
  const c = ns();
  if (!c) return new Response('Binding unavailable', { status: 503 });
  return Response.json({ count: await c.getByName('visits', { locationHint: 'apac' }).increment() });
}
