import { describe, expect, it } from "vitest";
import history from "../data/reset-events.json";
import app from "../public/app.js?raw";
import english from "../public/en/index.html?raw";
import chinese from "../public/index.html?raw";

describe("public bilingual dashboard", () => {
  it("keeps the requested homepage copy and language switches", () => {
    expect(chinese).toContain("找到重置机会，<br>站起来猛蹬。");
    expect(chinese).not.toContain("找到 Reset 机会");
    expect(chinese).toContain('href="en/"');
    expect(english).toContain("Catch the Reset window.<br>Keep building.");
    expect(english).toContain('href="../" lang="zh-CN"');
    for (const page of [chinese, english]) {
      expect(page).toContain('class="github-star"');
      expect(page).toContain('href="https://github.com/farmcan/codex-reset-watcher"');
      expect(page).toContain("GitHub Star");
      expect(page).toContain('href="https://chatgpt.com/codex/settings/usage"');
      expect(page).toContain('target="_blank" rel="noreferrer noopener"');
    }
    expect(chinese).toContain("查看我的 Codex 额度");
    expect(english).toContain("Check my Codex usage");
    expect(chinese).toContain('class="hero-visual"');
    expect(chinese).toContain('src="brand-zh.png"');
    expect(english).toContain('class="hero-visual"');
    expect(english).toContain('src="../brand-en.png"');
    expect(chinese).toContain("距离上次已确认重置权益的时间");
    expect(english).toContain("Time since the last confirmed reset benefit");
  });

  it("renders the cadence context on both pages", () => {
    for (const page of [chinese, english]) {
      expect(page).toContain('id="reset-clock-phase"');
      expect(page).toContain('id="reset-clock-progress"');
      expect(page).toContain('id="reset-progress-fill"');
      expect(page).toContain('id="reset-clock-context"');
    }
    expect(app).toContain("context, not a forecast");
    expect(app).toContain("不预测下次重置");
  });

  it("keeps an open dashboard synchronized with live status", () => {
    expect(app).toContain("const LIVE_REFRESH_MS = 60_000");
    expect(app).toContain("async function refreshLive()");
    expect(app).toContain('document.addEventListener("visibilitychange"');
    expect(app).toContain("更新于");
    expect(app).toContain("Auto-refresh failed · showing last data");
    expect(app).toContain('signal.evidence_basis === "account_observation" || personalSignal(signal)');
  });

  it("derives a stable historical median across all reset benefits", () => {
    const outcomes = history.events
      .map((event) => Date.parse(event.outcome_at))
      .sort((left, right) => left - right);
    const gaps = outcomes.slice(1).map((timestamp, index) => timestamp - outcomes[index]!).sort((left, right) => left - right);
    const middle = Math.floor(gaps.length / 2);
    const median = gaps.length % 2 ? gaps[middle]! : (gaps[middle - 1]! + gaps[middle]!) / 2;
    const medianHours = median / 3_600_000;
    expect(medianHours).toBeCloseTo(52.14, 1);
  });
});

describe('reset event boundaries', () => {
  const group = new Function(app.slice(app.indexOf('function groupResetSignals('), app.indexOf('const eventOpenState')) + '; return groupResetSignals;')();
  const signal = (post_id: string, created_at: string, extra: Record<string, unknown> = {}) => ({post_id,created_at,event_type:'scheduled_reset',reset_mode:'hard_reset',source_tier:'A1', ...extra});
  it('separates two reset announcements and attaches a referenced report', () => {
    const a=signal('a','2026-09-07T10:00:00Z',{effective_time:'2026-09-07T12:00:00Z'});
    const b=signal('b','2026-09-08T10:00:00Z',{effective_time:'2026-09-08T12:00:00Z'});
    const report=signal('c','2026-09-08T12:20:00Z',{source_tier:'D',event_type:'community_observation',referenced_post_ids:'["b"]'});
    const groups=group([report,b,a]);
    expect(groups).toHaveLength(2);
    expect(groups[0].signals.map((s: {post_id:string})=>s.post_id)).toContain('c');
    expect(groups[0].signals.map((s: {post_id:string})=>s.post_id)).not.toContain('a');
  });
  it('does not merge banked resets with hard resets',()=>{
    expect(group([signal('a','2026-09-08T10:00:00Z'),signal('b','2026-09-08T10:10:00Z',{reset_mode:'banked_reset'})])).toHaveLength(2);
  });
  it('leaves ambiguous reports unassigned',()=>{
    const groups=group([signal('a','2026-09-08T02:00:00Z'),signal('b','2026-09-08T10:00:00Z'),signal('c','2026-09-08T06:00:00Z',{source_tier:'D',event_type:'community_observation'})]);
    expect(groups.some((g:{id:string,signals:Array<{post_id:string}>})=>g.id.startsWith('unassigned:')&&g.signals.some(s=>s.post_id==='c'))).toBe(true);
  });

  it('counts an official completion of unspecified type without calling it a hard reset', () => {
    const select = new Function(app.slice(app.indexOf('function collapseResetCandidates('), app.indexOf('function formatElapsed(')) + '; return latestConfirmedReset;')();
    const previous = '2026-12-02T04:44:12Z';
    const latest = '2026-12-03T07:47:17Z';
    const status = {live:{signals:[
      signal('previous',previous,{event_type:'explicit_reset'}),
      signal('latest',latest,{event_type:'explicit_reset',reset_mode:'unknown'}),
      signal('superseded','2026-12-04T07:47:17Z',{event_type:'explicit_reset',superseded_by_post_id:'latest'}),
    ]}};
    expect(select(status,{})).toMatchObject({timestamp:Date.parse(latest),kind:'unknown'});
    expect(select(status,{},'hard_reset')).toMatchObject({timestamp:Date.parse(previous),kind:'hard_reset'});
  });
});

it('uses first-party source health even when notifications are degraded', () => {
  const sourceHealth = new Function('PAGES_SNAPSHOT', app.slice(app.indexOf('function sourceHealth('), app.indexOf('function renderHealth(')) + '; return sourceHealth;');
  const live = {overall:'degraded',source_status:'healthy',generated_at:new Date(Date.now() - 21 * 60_000).toISOString()};
  expect(sourceHealth(false)({live})).toBe('healthy');
  expect(sourceHealth(false)({live:{overall:'degraded'}})).toBe('healthy');
  expect(sourceHealth(false)({live:{...live,source_status:'stale'}})).toBe('stale');
  expect(sourceHealth(false)({live:{...live,source_status:'down'}})).toBe('down');
  expect(sourceHealth(true)({live})).toBe('stale');
});

it('shows an alert on the homepage only when DingTalk needs attention', () => {
  const nodes = new Map(['#health-dot', '#health-label', '#notification-capability'].map(id => [id, {className:'',textContent:''}]));
  const render = new Function('PAGES_SNAPSHOT','ENGLISH','ui','document',
    app.slice(app.indexOf('function sourceHealth('), app.indexOf('function renderCurrent(')) + '; return renderHealth;')(
    false, false, (zh: string) => zh, {querySelector:(id: string) => nodes.get(id)},
  );
  const live = {source_status:'healthy',overall:'degraded',qq:{status:'degraded'},dingtalk:{status:'healthy'}};
  render({live});
  expect(nodes.get('#health-label')?.textContent).toBe('动态已更新');
  expect(nodes.get('#health-dot')?.className).toBe('status-dot healthy');
  render({live:{...live,dingtalk:{status:'healthy',session:{status:'degraded'}}}});
  expect(nodes.get('#health-label')?.textContent).toBe('动态已更新 · 钉钉提醒异常');
  expect(nodes.get('#health-dot')?.className).toBe('status-dot degraded');
});

it('keeps an official event anchor visible during a flood of delivery reports',()=>{
  const select=new Function('monitorRelevant',app.slice(app.indexOf('function monitorSignals('),app.indexOf('function signalLevel('))+'; return monitorSignals;')(()=>true);
  const signals=Array.from({length:80},(_,i)=>({post_id:String(i),created_at:'2026-09-08T02:00:00Z',source_tier:'D'}));
  signals.push({post_id:'official',created_at:'2026-09-07T19:24:57Z',source_tier:'A1'});
  expect(select({live:{signals}}).some((s:{post_id:string})=>s.post_id==='official')).toBe(true);
});


describe('useful token maxxing tasks', () => {
  it('links concrete outputs and reviewed projects in both languages', () => {
    const repositories = ['peteromallet/desloppify', 'TheGreenCedar/codex-autoresearch', 'uditgoenka/autoresearch', 'danielmiessler/Fabric', 'ravsau/token-maxxing-prompts', 'omribz156/oss-supporter', 'Nitjsefnie/burn-usage-skill', 'LuizPiccini/spare-tokens', 'Jia-wei-cui/TokenHunt', 'yzfly/TokenCode', 'Eunho-J/timework-skill'];
    for (const page of [chinese, english]) {
      const section = page.slice(page.indexOf('<section id="pedal"'), page.indexOf('<aside class="boundary"'));
      expect(section.match(/class="source-card pedal-card"/g)).toHaveLength(15);
      for (const repository of repositories) expect(section).toContain(`href="https://github.com/${repository}"`);
      expect(section.match(/class="token-task"/g)).toHaveLength(15);
      expect(section).toContain('docs/research-pedaling-workflows.md');
      for (const entry of ['https://opire.dev/', 'https://up-for-grabs.net/', 'https://docs.opire.dev/rewards/pricing']) expect(section).toContain(entry);
      expect(section).not.toContain('superset-sh/superset');
      expect(page).toContain('join/dingtalk.svg');
    }
    expect(chinese).toContain('Token maxxing：剩余额度做什么');
    expect(chinese).toContain('回归测试');
    expect(english).toContain('A baseline, experiment log');
  });
});


it('prioritizes public evidence and keeps optional token workflows at the bottom',()=>{
  for(const page of [chinese,english]) {
    expect(page).not.toContain('id="cycles"');
    expect(page).not.toContain('vis-timeline.min.css');
    expect(page).not.toContain('class="pedal-entry"');
    expect(page.indexOf('<section id="signals"')).toBeLessThan(page.indexOf('<section id="subscribe"'));
    const pedal=page.indexOf('<section id="pedal"');
    expect(pedal).toBeGreaterThan(page.indexOf('<section id="system"'));
    expect(pedal).toBeGreaterThan(page.indexOf('id="history"'));
  }
  expect(app).not.toContain('renderCycleTimeline');
  expect(app).not.toContain('fetchJson("arrival-observations")');
});
