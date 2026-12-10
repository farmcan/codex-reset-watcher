import { afterEach, expect, it, vi } from 'vitest';
import { fetchXPostsByIds, fetchXQuery } from '../src/x-source';
import { QUERY_SPECS } from '../src/config';
afterEach(()=>vi.unstubAllGlobals());

it('falls back to a bounded overlapping search once the last post ages out', async () => {
  const fetch = vi.fn(async (_url: URL) => Response.json({meta:{result_count:0}}));
  vi.stubGlobal('fetch',fetch);
  const cursor = {since_id:'2128395632465576043',last_success_at:'2026-12-10T07:30:04.000Z'};
  await expect(fetchXQuery(QUERY_SPECS[0]!,'test-secret',cursor,Date.parse('2026-12-10T10:40:04Z'))).resolves.toMatchObject({resultCount:0});
  expect(fetch).toHaveBeenCalledTimes(1);
  const params = fetch.mock.calls[0]![0].searchParams;
  expect(params.has('since_id')).toBe(false);
  expect(params.get('start_time')).toBe('2026-12-10T07:10:04.000Z');
});

it('keeps an in-window cursor and clamps a long outage to the search window', async () => {
  const fetch = vi.fn(async (_url: URL) => Response.json({meta:{result_count:0}}));
  vi.stubGlobal('fetch',fetch);
  const cursor = {since_id:'2128395632465576043',last_success_at:'2026-12-03T07:50:00.000Z'};
  await fetchXQuery(QUERY_SPECS[0]!,'test-secret',cursor,Date.parse('2026-12-04T10:40:04Z'));
  await fetchXQuery(QUERY_SPECS[0]!,'test-secret',cursor,Date.parse('2026-12-12T10:40:04Z'));
  const [recent,expired] = fetch.mock.calls.map(([url]) => url.searchParams);
  expect(recent?.get('since_id')).toBe(cursor.since_id);
  expect(recent?.has('start_time')).toBe(false);
  expect(expired?.get('start_time')).toBe('2026-12-05T10:42:04.000Z');
  expect(expired?.has('since_id')).toBe(false);
});

it('retains verified parent text and restricts imports to the configured first-party author',async()=>{
  vi.stubGlobal('fetch',vi.fn(async()=>Response.json({data:[{id:'2115330127886463244',author_id:'official',text:"And it's done.",created_at:'2026-10-28T06:29:00Z',referenced_tweets:[{id:'2115273064481218829',type:'replied_to'}]}],includes:{users:[{id:'official',username:'thsottiaux'},{id:'other',username:'someone'}],tweets:[{id:'2115273064481218829',author_id:'official',text:'Today is a reset.',created_at:'2026-10-28T02:42:00Z'},{id:'9999999999999999999',author_id:'other',text:'My account reset.',created_at:'2026-10-28T03:00:00Z'}]}})));
  const result=await fetchXPostsByIds(QUERY_SPECS[0]!,'test-secret',['2115330127886463244']);
  expect(result.posts).toHaveLength(2);
  expect(result.posts[0]?.raw).toMatchObject({reset_context:[{postId:'2115273064481218829',author:'thsottiaux',text:'Today is a reset.'}]});
  expect(result.posts.every(post=>post.author==='thsottiaux')).toBe(true);
});
