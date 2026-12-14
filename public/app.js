const TZ = "Asia/Shanghai";
const ENGLISH = document.documentElement.lang.toLowerCase().startsWith("en");
const PAGES_SNAPSHOT = location.hostname.endsWith("github.io") || new URLSearchParams(location.search).has("snapshot");
const endpoint = (name) => PAGES_SNAPSHOT ? `${ENGLISH ? "../" : ""}snapshots/${name}.json` : `/api/${name}`;
const ui = (zh, en) => ENGLISH ? en : zh;
const LIVE_REFRESH_MS = 60_000;

const el = (tag, className, text) => {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
};

const link = (label, url, className = "") => {
  const anchor = el("a", className, label);
  if (/^https:\/\//.test(url) || url.startsWith("/")) anchor.href = url;
  if (/^https:\/\//.test(url)) {
    anchor.target = "_blank";
    anchor.rel = "noreferrer noopener";
  }
  return anchor;
};

function formatTime(value, withYear = false) {
  if (!value) return ui("未知", "Unknown");
  return new Intl.DateTimeFormat(ENGLISH ? "en-GB" : "zh-CN", {
    timeZone: TZ,
    year: withYear ? "numeric" : undefined,
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false
  }).format(new Date(value));
}

function formatDuration(totalMinutes) {
  if (!Number.isFinite(totalMinutes)) return ui("未知", "Unknown");
  const minutes = Math.max(0, Math.round(totalMinutes));
  const days = Math.floor(minutes / 1440);
  const hours = Math.floor((minutes % 1440) / 60);
  const remaining = minutes % 60;
  if (ENGLISH) {
    if (days) return `${days}d ${hours}h ${remaining}m`;
    if (hours) return `${hours}h ${remaining}m`;
    return `${remaining}m`;
  }
  if (days) return `${days} 天 ${hours} 小时 ${remaining} 分`;
  if (hours) return `${hours} 小时 ${remaining} 分`;
  return `${remaining} 分`;
}

function localDay(value) {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: TZ,
    year: "numeric",
    month: "2-digit",
    day: "2-digit"
  }).format(new Date(value));
}

function sourceText(value) {
  // Decode source entities as text only; never interpret source markup as HTML.
  const entities = {amp: "&", lt: "<", gt: ">", quot: '"', "#39": "'"};
  return String(value || "").replace(/&(amp|lt|gt|quot|#39);/g, (_, name) => entities[name]);
}

function compactText(value, maximum = 260) {
  const normalized = sourceText(value).replace(/\s+/g, " ").trim();
  return normalized.length > maximum ? `${normalized.slice(0, maximum - 1)}…` : normalized;
}

function eventLabel(signal) {
  if (scheduledTimePassed(signal)) return ui("官方预告时间已过，待确认到账", "Announced reset time passed; awaiting confirmation");
  if (signal.event_type === "explicit_reset" && signal.reset_mode === "hard_reset") return ui("官方确认：重置已经发生", "Official confirmation: reset completed");
  if (signal.event_type === "scheduled_reset" && signal.reset_mode === "hard_reset") return ui("官方预告：未来全量重置", "Official notice: hard reset ahead");
  if (signal.reset_mode === "banked_reset") return ui("可储存重置消息", "Banked reset update");
  if (signal.event_type === "community_rumor" && signal.severity === "medium") return ui("社区交叉风声", "Corroborated community signal");
  if (signal.event_type === "community_rumor") return ui("单一社区风声", "Single-source community signal");
  if (signal.event_type === "weak_hint") return ui("官方弱暗示", "Weak first-party hint");
  return ui("额度相关动态", "Usage-limit update");
}

function scheduledTimePassed(signal) {
  return signal.event_type === "scheduled_reset" && signal.reset_mode === "hard_reset"
    && signal.effective_time && Date.parse(signal.effective_time) <= Date.now();
}

function actionText(signal) {
  if (scheduledTimePassed(signal)) {
    return ui("预告的重置时间已经过去，请检查自己的 Codex Usage。系统尚未收录一手完成确认，不再建议提前消耗额度。", "The announced reset time has passed. Check your Codex Usage. No first-party completion confirmation has been recorded yet; there is no reason to front-load usage now.");
  }
  if (signal.event_type === "scheduled_reset" && signal.reset_mode === "hard_reset" && String(signal.source_tier).startsWith("A")) {
    return ui("一手来源明确指向未来全量重置。如果本来就有任务，可以考虑提前安排；它仍不是执行保证。", "A first-party source points to an upcoming hard reset. You may want to bring forward work you already planned, but execution is not guaranteed.");
  }
  if (signal.event_type === "explicit_reset" && signal.reset_mode === "hard_reset") {
    return ui("一手来源已经确认。现在更重要的是检查你自己的 Codex Usage 是否实际到账。", "A first-party source has confirmed it. Check your own Codex Usage to see whether the reset has reached your account.");
  }
  if (signal.reset_mode === "banked_reset") return ui("这是可保存或手动使用的重置，不等同自动全量重置。", "This is a reset you can bank or apply manually; it is not an automatic hard reset.");
  if (signal.event_type === "rate_limit_change") return ui("额度规则有调整。查看适用套餐，再核对自己的额度。", "Usage limits have changed. Check the eligible plans and your own allowance.");
  return ui("目前只值得留意，不建议为了风声强行消耗额度。", "Worth watching, but not strong enough to justify burning usage on rumor alone.");
}

function validSignals(status) {
  const seen = new Set();
  return (status.live.signals || []).filter((signal) => {
    if (signal.superseded_by_post_id || signal.event_type === "community_observation" || signal.severity === "none") return false;
    if (signal.event_type === "community_rumor" && Number(signal.confidence) < 0.25) return false;
    if (signal.event_type === "community_rumor" && /no (?:new )?(?:usage )?reset|not an announcement|joke,? not|没有.{0,8}(?:确认|宣布)/i.test(signal.text)) return false;
    const normalizedPrefix = String(signal.text).trim().toLowerCase().replace(/\s+/g, " ").slice(0, 120);
    const key = `${signal.author}|${signal.event_type}|${signal.reset_mode}|${normalizedPrefix}`;
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}

function currentSignals(status) {
  const now = Date.now();
  const maximumAgeHours = {
    explicit_reset: 24,
    scheduled_reset: 72,
    weak_hint: 48,
    rate_limit_change: 24,
    community_rumor: 48
  };
  const completedRefs=new Set();
  for(const signal of status.live.signals || []) {
    if(signal.event_type!=="explicit_reset" || !["A1","A2"].includes(signal.source_tier))continue;
    try {for(const id of JSON.parse(signal.referenced_post_ids || "[]"))completedRefs.add(id);for(const parent of JSON.parse(signal.reset_context || "[]"))completedRefs.add(parent.postId);}catch{}
  }
  return validSignals(status).filter((signal) => {
    if(signal.event_type==='scheduled_reset' && completedRefs.has(signal.post_id))return false;
    const ageHours = (now - Date.parse(signal.created_at)) / 3_600_000;
    return ageHours >= 0 && ageHours <= (maximumAgeHours[signal.event_type] || 24);
  });
}

let resetClockTimer;

function median(values) {
  const sorted = values.filter(Number.isFinite).sort((left, right) => left - right);
  if (!sorted.length) return null;
  const middle = Math.floor(sorted.length / 2);
  return sorted.length % 2 ? sorted[middle] : (sorted[middle - 1] + sorted[middle]) / 2;
}

function historicalMedianGap(history, kind = null) {
  const published = kind ? null : Number(history.summary?.median_all_reset_gap_minutes);
  if (Number.isFinite(published) && published > 0) return published * 60_000;
  const outcomes = (history.events || [])
    .filter((event) => !kind || event.kind === kind)
    .map((event) => Date.parse(event.outcome_at || event.confirmed_at))
    .filter(Number.isFinite)
    .sort((left, right) => left - right);
  return median(outcomes.slice(1).map((timestamp, index) => timestamp - outcomes[index]));
}

function resetPhase(ratio) {
  if (ratio < 0.5) return ["cooling", ui("刚获得重置权益 · 冷却中", "Fresh reset benefit · cooling")];
  if (ratio < 1) return ["warming", ui("节奏升温 · 可以留意", "Cadence warming up")];
  if (ratio < 1.5) return ["window", ui("进入历史常见窗口", "Inside the typical window")];
  return ["overdue", ui("已超出常见节奏", "Beyond the typical cadence")];
}

function collapseResetCandidates(candidates) {
  candidates.sort((left, right) => left.timestamp - right.timestamp);
  const eventStarts = [];
  candidates.forEach((candidate) => {
    const current = eventStarts.at(-1);
    if (current && current.kind === candidate.kind && candidate.timestamp - current.latest <= 2 * 60 * 60 * 1000) {
      current.latest = candidate.timestamp;
      if (candidate.basis === "history") current.basis = candidate.basis;
      return;
    }
    eventStarts.push({ ...candidate, first: candidate.timestamp, latest: candidate.timestamp });
  });
  return eventStarts.at(-1) || null;
}

function isOfficialResetCompletion(signal) {
  return !signal.superseded_by_post_id && signal.event_type === "explicit_reset"
    && ["A1", "A2"].includes(signal.source_tier) && ["hard_reset", "unknown"].includes(signal.reset_mode);
}

function latestConfirmedReset(status, history, kind = null) {
  const candidates = [];
  (status.live.signals || []).forEach((signal) => {
    const isOfficialCompletion = isOfficialResetCompletion(signal);
    const isBankedObservation = signal.event_type === "community_observation"
      && signal.reset_mode === "banked_reset"
      && signal.evidence_basis === "account_observation";
    if (!isOfficialCompletion && !isBankedObservation) return;
    if (kind && signal.reset_mode !== kind) return;
    const timestamp = Date.parse(signal.reset_timing?.reset_at || signal.created_at);
    if (Number.isFinite(timestamp) && timestamp <= Date.now()) {
      candidates.push({ timestamp, kind: signal.reset_mode, basis: isOfficialCompletion ? "first_party" : "account_observation" });
    }
  });
  (history.events || []).forEach((event) => {
    if (kind && event.kind !== kind) return;
    const timestamp = Date.parse(event.outcome_at || event.confirmed_at);
    if (Number.isFinite(timestamp) && timestamp <= Date.now()) candidates.push({ timestamp, kind: event.kind, basis: "history" });
  });
  (history.recent_audit?.events || []).forEach(event=>{
    if(kind && event.kind!==kind) return;
    const timestamp=Date.parse(event.reset_at || event.confirmed_at);
    if(Number.isFinite(timestamp) && timestamp<=Date.now()) candidates.push({timestamp,kind:event.kind,basis:"recent_audit"});
  });
  return collapseResetCandidates(candidates);
}

function formatElapsed(milliseconds) {
  const totalSeconds = Math.max(0, Math.floor(milliseconds / 1000));
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;
  const pad = (value) => String(value).padStart(2, "0");
  return ENGLISH
    ? `${days}d ${pad(hours)}h ${pad(minutes)}m ${pad(seconds)}s`
    : `${days} 天 ${pad(hours)} 小时 ${pad(minutes)} 分 ${pad(seconds)} 秒`;
}

function renderResetClock(status, history) {
  window.clearInterval(resetClockTimer);
  const card = document.querySelector("#reset-clock");
  const value = document.querySelector("#reset-clock-value");
  const anchor = document.querySelector("#reset-clock-anchor");
  const phase = document.querySelector("#reset-clock-phase");
  const progress = document.querySelector("#reset-clock-progress");
  const progressFill = document.querySelector("#reset-progress-fill");
  const context = document.querySelector("#reset-clock-context");
  const resetEvent = latestConfirmedReset(status, history);
  const resetAt = resetEvent?.first || null;
  const latestHardResetAt = latestConfirmedReset(status, history, "hard_reset")?.first || null;
  const medianGap = historicalMedianGap(history);
  const pendingReset = currentSignals(status).find(s => scheduledTimePassed(s) && Date.parse(s.effective_time) > (resetAt || 0));
  if (!resetAt) {
    card.className = "reset-clock error";
    value.textContent = ui("暂无确认记录", "No confirmed reset");
    anchor.textContent = ui("不会用社区传闻代替一手确认", "Community rumors are never used as the clock anchor");
    phase.textContent = "";
    progress.textContent = "";
    progressFill.style.width = "0";
    context.textContent = ui("历史节奏只作参照，不预测下次重置", "Historical cadence is context, not a forecast");
    return;
  }
  card.className = "reset-clock";
  const resetKind = resetEvent.kind === "banked_reset"
    ? ui("可储存重置卡到账", "banked reset delivered")
    : resetEvent.kind === "hard_reset" ? ui("全局全量重置", "global hard reset")
      : ui("原帖未说明重置类型", "reset type unspecified");
  anchor.textContent = ui(`上次确认：${formatTime(new Date(resetAt).toISOString(), true)} · ${resetKind}`, `Last confirmed: ${formatTime(new Date(resetAt).toISOString(), true)} · ${resetKind}`);
  if (resetEvent.basis === "first_party") anchor.textContent += ui(" · 据确认公告计时，精确执行时刻见下方", " · Clock uses the confirmation post; see rollout timing below");
  const hardResetAge = latestHardResetAt ? formatDuration((Date.now() - latestHardResetAt) / 60_000) : null;
  context.textContent = Number.isFinite(medianGap)
    ? ui(
      `全部重置权益的历史中位间隔 ${formatDuration(medianGap / 60_000)}${hardResetAge ? ` · 距上次全量重置 ${hardResetAge}` : ""} · 不预测下次重置`,
      `Median gap across all reset benefits ${formatDuration(medianGap / 60_000)}${hardResetAge ? ` · Last hard reset ${hardResetAge} ago` : ""} · context, not a forecast`
    )
    : ui("历史样本不足，暂不显示节奏", "Not enough history to show cadence");
  const update = () => {
    const elapsed = Date.now() - resetAt;
    value.textContent = formatElapsed(elapsed);
    if (pendingReset) {
      phase.textContent = ui("新一轮预告时间已过", "A newer announced reset is due");
      progress.textContent = ui("待一手完成确认", "Awaiting first-party completion");
      progressFill.style.width = "0";
      context.textContent = ui("此计时仍以旧的确认记录为准；本次预告与到账反馈请看下方独立事件。", "This clock still uses the previous confirmed record; see the separate event below for the new announcement and delivery reports.");
      return;
    }
    if (!Number.isFinite(medianGap) || medianGap <= 0) return;
    const ratio = elapsed / medianGap;
    const percentage = Math.max(0, Math.round(ratio * 100));
    const [phaseKey, phaseLabel] = resetPhase(ratio);
    card.dataset.phase = phaseKey;
    phase.textContent = phaseLabel;
    progress.textContent = ui(`历史节奏 ${percentage}%`, `${percentage}% of median cadence`);
    progressFill.style.width = `${Math.min(100, percentage)}%`;
  };
  update();
  resetClockTimer = window.setInterval(update, 1000);
}

function sourceHealth(status) {
  const snapshotAgeMs = PAGES_SNAPSHOT ? Date.now() - Date.parse(status.live.generated_at) : 0;
  if (PAGES_SNAPSHOT && snapshotAgeMs > 20 * 60_000) return "stale";
  // Older snapshots only expose overall; the API uses degraded for alert issues after a successful source check.
  return status.live.source_status || (status.live.overall === "degraded" ? "healthy" : status.live.overall) || "initializing";
}

function dingTalkNeedsAttention(ding) {
  return ding?.status === "degraded" || ding?.session?.status === "degraded";
}

function renderHealth(status) {
  const health = sourceHealth(status);
  const dingDegraded = dingTalkNeedsAttention(status.live.dingtalk);
  const dot = document.querySelector("#health-dot");
  dot.className = `status-dot ${health === "healthy" && dingDegraded ? "degraded" : health}`;
  const labels = ENGLISH
    ? { healthy: "Up to date", initializing: "Preparing updates", stale: "Updates delayed", down: "Updates unavailable" }
    : { healthy: "动态已更新", initializing: "正在准备动态", stale: "更新延迟", down: "暂时无法获取动态" };
  const prefix = PAGES_SNAPSHOT ? ui("备用快照 · ", "Snapshot · ") : "";
  const alertNote = dingDegraded ? ui(" · 钉钉提醒异常", " · DingTalk alerts need attention") : "";
  const polledAt = status.live.official_last_success_at
    ? ui(` · 更新于 ${formatTime(status.live.official_last_success_at)}`, ` · updated ${formatTime(status.live.official_last_success_at)}`) : "";
  document.querySelector("#health-label").textContent = `${prefix}${labels[health] || ui("状态未知", "Status unknown")}${alertNote}${polledAt}`;
  const capability = document.querySelector("#notification-capability");
  if (capability) capability.textContent = dingDegraded
    ? ui("钉钉提醒暂有异常，可查看下方运行状态。", "DingTalk alerts need attention. See system status below.")
    : ui("重置有消息，钉钉 / 飞书 / QQ 提醒。", "Reset news, straight to DingTalk, Feishu or QQ.");

}

function renderCurrent(status) {
  const card = document.querySelector("#current-card");
  card.replaceChildren();
  const signal = currentSignals(status)[0];
  const body = el("div");
  body.append(el("span", "signal-kicker", ui("最新动态", "Latest update")));
  if (!signal) {
    card.className = "current-card clear";
    const health = sourceHealth(status);
    const titles = {
      healthy: ui("暂未发现新的有效信号", "No new actionable signal"),
      stale: ui("官方动态更新延迟", "First-party updates delayed"),
      down: ui("暂时无法获取官方动态", "First-party updates unavailable"),
    };
    body.append(el("h2", "", titles[health] || ui("正在等待首次官方来源检查", "Waiting for the first source check")));
    const latestConfirmed = (status.live.signals || []).filter(isOfficialResetCompletion)
      .sort((a,b) => Date.parse(b.created_at) - Date.parse(a.created_at))[0];
    if (latestConfirmed) {
      body.append(el("p", "", ui(`最近一次官方确认发布于 ${formatTime(latestConfirmed.created_at)}。`, `The last official confirmation was posted at ${formatTime(latestConfirmed.created_at)}.`)));
      card.append(body, link(ui("打开最近确认原帖 →", "Open the latest confirmation →"), latestConfirmed.url, "primary-link"));
      return;
    }
    card.append(body);
    return;
  }
  card.className = `current-card ${signal.severity || "low"}`;
  body.append(el("h2", "", signalTitle(signal)));
  body.append(el("span", "pill", eventLabel(signal)));
  body.append(el("p", "", actionText(signal)));
  const meta = el("div", "card-meta");

  meta.append(el("span", "pill", formatTime(signal.created_at)));
  body.append(meta);
  card.append(body, link(ui("打开原帖 →", "Open original post →"), signal.url, "primary-link"));
}

function renderHistoryMetrics(history) {
  const container = document.querySelector("#history-metrics");
  const summary = history.summary;
  const metrics = [
    [`${summary.first_party_confirmation}/${summary.events}`, ui("最终一手确认", "First-party confirmations"), ui("用来判断是否真的发生", "Used to determine whether it happened")],
    [`${summary.any_first_party_advance_signal}/${summary.events}`, ui("出现提前线索", "Advance signals"), ui("包含暗语和模糊说法", "Includes ambiguous or coded hints")],
    [`${summary.clear_actionable_advance_signal}/${summary.events}`, ui("清楚、可操作", "Clear and actionable"), ui(`中位提前 ${formatDuration(summary.median_clear_first_party_lead_minutes)}`, `Median lead ${formatDuration(summary.median_clear_first_party_lead_minutes)}`)],
    [`${summary.no_usable_first_party_advance_signal}/${summary.events}`, ui("无可用一手预告", "No usable first-party warning"), ui("只找到单账号社区样本", "Only one community account was found")]
  ];
  container.replaceChildren();
  metrics.forEach(([value, label, note], index) => {
    const card = el("article", index === 2 ? "accent" : "");
    card.append(el("strong", "", value), el("span", "", label), el("small", "", note));
    container.append(card);
  });
  const conclusion = document.querySelector("#history-conclusion");
  if (conclusion) {
    conclusion.textContent = ui(
      `${summary.events} 次都找到一手公告或确认；${summary.any_first_party_advance_signal}/${summary.events} 曾提前出现线索，${summary.clear_actionable_advance_signal}/${summary.events} 清楚可操作，中位提前 ${formatDuration(summary.median_clear_first_party_lead_minutes)}。`,
      `All ${summary.events} events have a first-party announcement or confirmation. ${summary.any_first_party_advance_signal}/${summary.events} had an advance signal; ${summary.clear_actionable_advance_signal}/${summary.events} were clear enough to act on, with a median lead of ${formatDuration(summary.median_clear_first_party_lead_minutes)}.`
    );
  }
}

const EVENT_OUTCOMES_EN = {
  "reset-2026-09-05-banked": "A community account observed the second consecutive Astra-compensation banked reset. The first-party scope had expanded to all Plus, Pro, and Business users.",
  "reset-2026-09-04-banked": "A community account observed the first Astra-rollout compensation reset in its account. This was a bankable benefit, not an automatic hard reset.",
  "reset-2026-08-31-hard": "First-party confirmation: the global usage reset began rolling out to paid ChatGPT Work and Codex users.",
  "reset-2026-08-30-hard": "First-party confirmation: paid-user usage was reset after several usage-consumption fixes.",
  "reset-2026-08-28-hard": "First-party confirmation: ChatGPT Work and Codex users received fresh usage.",
  "reset-2026-08-24-hard": "First-party confirmation: the fix propagated and the global usage reset completed.",
  "reset-2026-08-21-banked": "Community accounts later observed the banked reset. It must be saved or applied manually and is not an automatic hard reset.",
  "reset-2026-08-13-hard": "First-party confirmation: the 15M milestone reset was due to land within the next hour.",
  "reset-2026-08-11-hard": "First-party confirmation: usage had been reset for all paid users.",
  "reset-2026-08-09-hard": "First-party confirmation: the GPT-5.6 Sol celebration reset was executed.",
  "reset-2026-08-01-hard": "First-party confirmation: the efficiency-weekend reset was executed.",
  "reset-2026-07-29-hard": "First-party confirmation: usage was reset after the Sol efficiency fix."
};

const NODE_SUMMARIES_EN = {
  "2095979536043401428": "First promised a banked reset to some Plus and Business users who still lacked Astra by the end of the day.",
  "2096035437299237298": "Expanded the grant to all Plus, Pro, and Business users and said it would land by the end of the day.",
  "2096042415769501778": "Relayed that everyone would receive another banked reset. The post depended on the same first-party announcement.",
  "2096045774505136257": "Observed another banked reset in one account and said it was the third received. This confirms at least one delivery, not simultaneous delivery to everyone.",
  "2095651088502591861": "Promised one banked reset for every day without Astra and said the first would begin landing in about three hours.",
  "2095677033384956221": "Relayed the choice as receiving Astra or one banked reset for each waiting day. It improved discovery without adding independent evidence.",
  "2095692497527734325": "Relayed the first-party promise as a likely incoming delivery. It still depended on the same upstream source.",
  "2095730340065317303": "Reported that the banked reset had landed in one account. This is delivery evidence for that account, not proof of universal delivery.",
  "2093573991965557198": "Mentioned an approaching milestone and told users to “hold on to your Codex.” The direction was right, but no reset time was given.",
  "2094037516391198915": "Inferred a next-day reset from the milestone and reset-button context. This was a derivative inference, not independent evidence.",
  "2094039588113432669": "Relayed the message plainly as “reset tomorrow,” which improved discovery but still depended on the same first-party hint.",
  "2094144275957350900": "A first-party post specified 6pm PST that day, the first point at which the warning became actionable.",
  "2094144533923602740": "Relayed the explicit warning about 61 seconds after the first-party source.",
  "2094251180121854309": "First-party confirmation that the global reset had been executed.",
  "2094254074711732469": "A user reported the reset on their own account. Useful delivery evidence, but not proof of global coverage by itself.",
  "2094255997170630819": "A confirmation relay reporting that execution had been observed.",
  "2093551005711679557": "Said only “soon, but not today.” It may have referred to this reset or the next one, so it was not a clear schedule.",
  "2093592104383512849": "Turned the first-party “soon” into a possible-reset alert, while the event attribution remained ambiguous.",
  "2093594757683613833": "Relayed it as “reset tomorrow.” The wording was clearer, but it added no new first-party evidence.",
  "2093605406719279562": "Amplified the next-day reset claim and added speculation about motive; the motive had no first-party support.",
  "2093667781904679375": "Repeated the reset claim and guessed the milestone count, another amplification of the same upstream source.",
  "2093801758665715784": "First-party confirmation of the fixes and reset.",
  "2092862554632826968": "A first-party reset-button hint. Repeated history made it recognizable, but it was still not a formal schedule.",
  "2092888428392444384": "Converted the hint into “probably reset tomorrow,” improving discovery while explicitly retaining uncertainty.",
  "2093014447833116908": "First-party confirmation that users had received brand-new usage.",
  "2093041141138526615": "A confirmation relay posted 1h 46m after the first-party confirmation.",
  "2093051462834172132": "Posted another incoming-reset alert after this reset had already happened, so it is marked stale.",
  "2091407991736332689": "A first-party source explicitly said a full reset would happen the next day.",
  "2091688655828246890": "First-party confirmation that the fix had propagated and the reset was complete.",
  "2090766694897619318": "Announced a 20M-milestone banked reset for that day.",
  "reset-2026-08-21-banked:1": "Community accounts observed that the banked reset was available. The retained slice has the delivery time but no verifiable post ID.",
  "2087423996115681767": "Promised a surprise the next day. In the prior milestone-and-reset context, this counted as a contextual but clear hint.",
  "2087706104814023111": "Named the 15M milestone and said the reset would land within the next hour.",
  "2086189414292865249": "A reply explicitly said another reset would happen on Monday. This hidden reply was a high-value advance signal.",
  "2086972933566857393": "First-party confirmation that all paid users had been reset.",
  "2085845171363791135": "“Theo needs a reset” was a pun. It proved directionally correct afterward but was not a formal schedule beforehand.",
  "2086188036493344823": "First-party confirmation of the celebration reset.",
  "2083053369351090257": "Listed resets as one of the signs. Directionally right, but without a clear schedule.",
  "2083395449814229287": "First-party confirmation of the efficiency-weekend reset.",
  "2081705220174930026": "A single community account estimated a July 29 reset. It got the date right without first-party support.",
  "2082317452755751098": "First-party confirmation of the Sol fix and reset."
};

const COMMUNITY_NOTES_EN = {
  "reset-2026-09-05-banked": "@hqmank supplied the delivery observation. @argofowl's earlier post relayed the same first-party announcement and is not an independent prediction.",
  "reset-2026-09-04-banked": "@hqmank and @UsageReset both relayed the same first-party promise before delivery. They improved distribution speed but did not provide two independent confirmations.",
  "reset-2026-08-31-hard": "@UsageReset relayed the explicit warning only 61 seconds later; its earlier inference still came from the same first-party clue.",
  "reset-2026-08-30-hard": "@UsageReset relayed the claim about 14 hours early, but attribution to this specific event was ambiguous.",
  "reset-2026-08-28-hard": "@hqmank relayed it about eight hours early; @UsageReset posted an incoming alert after the reset and is marked stale.",
  "reset-2026-08-24-hard": "@UsageReset relayed it about 14 hours early, roughly 4.5 hours after the first-party post.",
  "reset-2026-08-21-banked": "@UsageReset did not cover it; @hqmank later supplied a delivery observation, not an advance prediction.",
  "reset-2026-08-13-hard": "@hqmank relayed it about 14 hours early; @UsageReset was not yet online.",
  "reset-2026-08-11-hard": "@hqmank quickly amplified the hidden reply about 47 hours early, its strongest community-scout example.",
  "reset-2026-08-09-hard": "Most community accounts relayed only after confirmation; the pun must not be upgraded into a schedule.",
  "reset-2026-08-01-hard": "@hqmank first relayed a July 31 reset, then guessed there would be no reset that week: useful discovery, unstable judgment.",
  "reset-2026-07-29-hard": "The community account got the date right, but without first-party evidence or a complete false-positive denominator it remains a weak-signal sample."
};

function zhTerms(value) {
  return String(value || "")
    .replace(/银行化重置/g, "可储存重置")
    .replace(/banked\s+reset/gi, "可储存重置")
    .replace(/hard\s+reset/gi, "全量重置")
    .replace(/full\s+reset/gi, "全量重置")
    .replace(/reset[- ]button/gi, "重置按钮")
    .replace(/\breset(?:s)?\b/gi, "重置");
}

function eventOutcome(event) {
  if (ENGLISH) return EVENT_OUTCOMES_EN[event.id] || "Confirmed reset event.";
  return zhTerms(event.outcome_summary_zh || event.confirmation?.summary_zh);
}

function nodeSummary(event, node, index) {
  if (ENGLISH) return NODE_SUMMARIES_EN[node.post_id || `${event.id}:${index}`] || "Open the original post for the full wording.";
  return zhTerms(node.summary_zh);
}

function communityNote(event) {
  if (ENGLISH) return COMMUNITY_NOTES_EN[event.id] || "Community coverage remains secondary to first-party evidence.";
  return zhTerms(event.community_note_zh);
}

const historicalRoleLabels = ENGLISH ? {
  first_party: "First party",
  scout: "Community scout",
  relay: "Relay",
  rumor: "Community rumor",
  personal_observation: "Personal report"
} : {
  first_party: "一手来源",
  scout: "社区侦察",
  relay: "转发分发",
  rumor: "社区传闻",
  personal_observation: "个人反馈"
};

const historicalStageLabels = ENGLISH ? {
  earliest_signal: "Earliest signal",
  actionable_signal: "Actionable warning",
  community_inference: "Community inference",
  relay: "Fast relay",
  official_announcement: "Official announcement",
  scope_expansion: "Scope expanded",
  official_confirmation: "Official confirmation",
  verification_relay: "Confirmation relay",
  individual_observation: "Personal delivery",
  observed_delivery: "Observed delivery",
  stale_signal: "Stale alert"
} : {
  earliest_signal: "最早线索",
  actionable_signal: "明确预告",
  community_inference: "社区判断",
  relay: "快速转发",
  official_announcement: "官方宣布",
  scope_expansion: "范围扩大",
  official_confirmation: "官方确认",
  verification_relay: "确认转发",
  individual_observation: "个人到账",
  observed_delivery: "观察到账",
  stale_signal: "迟到提醒"
};

function timingLabel(node) {
  if (node.timing === "outcome") return ui("最终结果", "Outcome");
  if (node.timing === "after") return ui(`结果后 ${formatDuration(node.distance_minutes)}`, `${formatDuration(node.distance_minutes)} after outcome`);
  return ui(`提前 ${formatDuration(node.distance_minutes)}`, `${formatDuration(node.distance_minutes)} early`);
}

function renderRecentHistory(audit) {
  const box=document.querySelector("#recent-history");
  box.replaceChildren();
  document.querySelector("#recent-audit-date").textContent=audit ? ui(`最近核验 ${formatTime(audit.reviewed_at,true)} · 北京时间`, `Reviewed ${formatTime(audit.reviewed_at,true)} · Beijing time`) : ui("最近核验记录待同步", "Recent review pending sync");
  for (const event of (audit?.events || []).filter(e => Number.isFinite(Date.parse(e.confirmed_at)) && /^https:\/\/x\.com\/[^/]+\/status\/\d+$/.test(e.confirmation_url || ""))) {
    const card=el("details","recent-reset");
    const summary=el("summary");
    summary.append(el("strong","",formatTime(event.confirmed_at,true)),el("span","",ui("重置已确认","Reset confirmed")),el("span","recent-toggle", "+"));
    card.append(summary,el("p","",ui("这是确认公告时间；精确执行时刻未公布。","This is the confirmation-post time; exact rollout time was not published.")));
    for(const node of event.timeline) {
      const row=el("p","recent-evidence");
      row.append(el("span","",`${formatTime(node.at)} · ${node.stage === 'confirmation' ? ui("确认","Confirmed") : node.stage === 'announcement' ? ui("预告","Announced") : ui("时间补充","Timing update")} · `),link(sourceText(node.quote),node.url));
      card.append(row);
    }
    box.append(card);
  }
  box.append(el("p","reset-time-note",ui("仅列已核实的近期记录，不代表当月全部重置；下方旧样本的回测统计单独保留。","A verified recent subset, not a complete monthly census. Earlier backtest statistics remain separate below.")));
}

function renderHistory(history) {
  renderRecentHistory(history.recent_audit);
  renderHistoryMetrics(history);
  const container = document.querySelector("#history-list");
  container.replaceChildren();
  history.events.forEach((event, index) => {
    const item = el("details", `timeline-item ${event.advance_quality}`);
    if (index === 0) item.open = true;

    const firstNode = event.timeline?.[0];
    const summary = el("summary", "timeline-summary");
    const date = el("div", "timeline-date");
    date.append(el("strong", "", formatTime(event.outcome_at || event.confirmed_at).split(" ")[0]));
    date.append(el("span", "", event.kind === "hard_reset" ? ui("全量重置", "hard reset") : ui("可储存重置", "banked reset")));

    const headline = el("div", "timeline-headline");
    const titleRow = el("div", "timeline-title-row");
    titleRow.append(
      el("span", `pill ${event.advance_quality}`, event.advance_quality === "clear" ? ui("清楚预警", "Clear warning") : event.advance_quality === "weak" ? ui("弱暗示", "Weak hint") : ui("社区补位", "Community-only lead")),
      el("h3", "", eventOutcome(event))
    );
    headline.append(titleRow);
    if (firstNode) {
      const firstText = firstNode.timing === "before"
        ? ui(`@${firstNode.author} 最先出现 · ${timingLabel(firstNode)}`, `@${firstNode.author} appeared first · ${timingLabel(firstNode)}`)
        : ui(`@${firstNode.author} 首次记录`, `First recorded by @${firstNode.author}`);
      headline.append(el("p", "", firstText));
    }
    if (event.actionable_first_party_signal && event.earliest_first_party_signal?.post_id !== event.actionable_first_party_signal.post_id) {
      headline.append(el("small", "", ui(`真正明确的预告：提前 ${formatDuration(event.actionable_first_party_signal.lead_minutes)}`, `First truly actionable warning: ${formatDuration(event.actionable_first_party_signal.lead_minutes)} early`)));
    }
    summary.append(date, headline, el("span", "timeline-toggle", ui("展开 / 收起证据", "Expand / collapse evidence")));

    const body = el("div", "timeline-body");
    const outcome = el("div", "outcome-box");
    outcome.append(el("span", "", ui("最后结果", "Outcome")), el("strong", "", eventOutcome(event)), el("time", "", formatTime(event.outcome_at || event.confirmed_at, true)));
    body.append(outcome);

    const track = el("ol", "evidence-track");
    (event.timeline || []).forEach((node, nodeIndex) => {
      const row = el("li", `evidence-node ${node.role} ${node.signal_quality}`);
      const marker = el("span", "evidence-marker");
      const time = el("time", "evidence-time", formatTime(node.published_at, true));
      const content = el("div", "evidence-content");
      const header = el("div", "evidence-header");
      header.append(
        el("span", `node-stage ${node.role}`, historicalStageLabels[node.stage] || node.stage),
        el("strong", "", `@${node.author}`),
        el("span", "node-role", historicalRoleLabels[node.role] || node.role),
        el("span", `timing-badge ${node.timing}`, timingLabel(node))
      );
      content.append(header, el("p", "", nodeSummary(event, node, nodeIndex)));
      if (node.url) content.append(link(ui("打开原帖 →", "Open original post →"), node.url, "node-link"));
      else content.append(el("small", "evidence-missing", ui("当前切片未保留原帖 ID；不作为强确认。", "This slice has no retained post ID, so it is not treated as strong confirmation.")));
      row.append(marker, time, content);
      track.append(row);
    });
    body.append(track);

    if (event.timeline_gaps?.length) {
      const gaps = el("div", "timeline-gaps");
      gaps.append(el("strong", "", ui("证据缺口", "Evidence gaps")));
      event.timeline_gaps.forEach((gap) => gaps.append(el("p", "", ENGLISH
        ? "Some relay or delivery timestamps could not be verified from retained post IDs, so no synthetic timeline node was added."
        : zhTerms(gap))));
      body.append(gaps);
    }
    body.append(el("p", "community-note", communityNote(event)));
    item.append(summary, body);
    container.append(item);
  });
}

let activeSignalFilter = "all";
let latestMonitorSignals = [];

function personalSignal(signal) {
  const text = String(signal.text || "");
  const accountPattern = /(?:(?:reset|usage|limit).{0,30}for me|my (?:usage|limit|reset)|went from\s+\d+%?\s+to\s+\d+%?|i (?:got|lost|have|had).{0,30}(?:reset|usage|limit)|我的.{0,12}(?:额度|reset)|到账|个人账户)/i;
  return signal.source_tier !== "A1" && accountPattern.test(text);
}

function signalLane(signal) {
  if (String(signal.source_tier).startsWith("A")) return "official";
  if (signal.evidence_basis === "account_observation" || personalSignal(signal)) return "personal";
  if (signal.evidence_basis === "derivative" || signal.event_type === "community_observation") return "relay";
  return "rumor";
}

function monitorRelevant(signal) {
  if (!signal?.post_id || signal.superseded_by_post_id && signal.event_type === "community_observation") return false;
  if (String(signal.source_tier).startsWith("A")) return true;
  if (personalSignal(signal)) return true;
  if (signal.event_type === "community_rumor" && Number(signal.confidence) < 0.2) return false;
  if (["scheduled_reset", "explicit_reset", "weak_hint", "community_rumor", "rate_limit_change"].includes(signal.event_type)) {
    const evidence = String(signal.evidence || "");
    return signal.reset_mode !== "unknown" || /reset|usage|limit|额度/i.test(`${evidence} ${signal.text}`);
  }
  return signal.event_type === "community_observation" && signal.reset_mode !== "unknown";
}

function monitorSignals(status) {
  const seen = new Set();
  const relevant = [...(status.live.signals || [])]
    .filter(monitorRelevant)
    .sort((left, right) => Date.parse(right.created_at) - Date.parse(left.created_at))
    .filter((signal) => {
      if (seen.has(signal.post_id)) return false;
      seen.add(signal.post_id);
      return true;
    });
  // Delivery chatter must not push the event's official anchor out of view.
  const official = relevant.filter(signal => String(signal.source_tier).startsWith("A"));
  const community = relevant.filter(signal => !String(signal.source_tier).startsWith("A")).slice(0, 40);
  return [...official, ...community].sort((a,b) => Date.parse(b.created_at)-Date.parse(a.created_at));
}

function signalLevel(signal) {
  const lane = signalLane(signal);
  if (lane === "personal") return [ui("个人弱观察", "Weak personal observation"), "personal"];
  if (lane === "official" && signal.event_type === "rate_limit_change") return [ui("额度更新", "Limits update"), "low"];
  if (lane === "official" && signal.event_type === "explicit_reset") return [ui("官方确认", "Official confirmation"), "high"];
  if (lane === "official" && signal.event_type === "scheduled_reset") return [ui("明确预告", "Clear warning"), "high"];
  if (lane === "official") return [ui("一手弱暗示", "Weak first-party hint"), "medium"];
  if (lane === "relay") return [ui("同源转述", "Same-source relay"), "relay"];
  return [signal.severity === "medium" ? ui("社区交叉风声", "Corroborated chatter") : ui("单一社区风声", "Single-source chatter"), signal.severity === "medium" ? "medium" : "weak"];
}

function signalTitle(signal) {
  const generated = ENGLISH ? signal.title_en : signal.title_zh;
  if (generated) return ENGLISH ? generated : zhTerms(generated);
  const lane = signalLane(signal);
  if (lane === "personal") {
    return /error|missing|lost|failed|unable|not reset|异常|消失|没到账/i.test(signal.text)
      ? ui("个人账户异常反馈", "Personal account anomaly")
      : ui("个人账户到账反馈", "Personal account delivery report");
  }
  if (lane === "relay") return signal.event_type === "community_observation" ? ui("社区重置反馈转述", "Community reset report relay") : ui("社区侦察 / 转发", "Community scout / relay");
  return eventLabel(signal);
}

function signalMatchesFilter(signal, filter) {
  const lane = signalLane(signal);
  if (filter === "all") return true;
  if (filter === "core") return lane === "official" || signal.severity === "high" || signal.severity === "medium";
  return lane === filter;
}

function renderSignalSummary(status, signals) {
  const container = document.querySelector("#signal-summary");
  const today = localDay(new Date());
  const todaySignals = signals.filter((signal) => localDay(signal.created_at) === today);
  const personal = todaySignals.filter((signal) => signalLane(signal) === "personal").length;
  const scheduled = todaySignals.filter((signal) => signal.event_type === "scheduled_reset" && !scheduledTimePassed(signal) && String(signal.source_tier).startsWith("A")).length;
  const hasCurrentGlobal = currentSignals(status).some((signal) => ["explicit_reset", "scheduled_reset"].includes(signal.event_type) && signal.reset_mode === "hard_reset");
  const cards = [
    [String(todaySignals.length), ui("今日相关节点", "Relevant nodes today"), ui("去重后时间轴记录", "Deduplicated timeline records")],
    [String(personal), ui("个人到账 / 异常", "Personal delivery / anomaly"), ui("默认弱证据，不单独升级", "Weak by default; never upgrades alone")],
    [String(scheduled), ui("一手未来预告", "First-party future warnings"), ui("明确指向尚未发生的重置", "Clearly points to a reset not yet executed")],
    [hasCurrentGlobal ? ui("有", "Yes") : ui("无", "No"), ui("新一轮全局信号", "New global signal"), hasCurrentGlobal ? ui("请回看顶部当前判断", "See the current assessment above") : ui("个人反馈不能替代官方确认", "Personal reports cannot replace official confirmation")]
  ];
  container.replaceChildren();
  cards.forEach(([value, label, note]) => {
    const card = el("article");
    card.append(el("strong", "", value), el("span", "", label), el("small", "", note));
    container.append(card);
  });
}

// Stable boundaries come from audited events, references, or distinct official announcements.
function groupResetSignals(signals, history = { events: [] }) {
  const groups = new Map();
  const membership = new Map();
  const addGroup = (id, kind, at, title) => {
    if (!groups.has(id)) groups.set(id, { id, kind, at, title, signals: [] });
    return groups.get(id);
  };
  for (const event of history.events || []) {
    const id = event.id;
    addGroup(id, event.kind, Date.parse(event.outcome_at || event.confirmed_at), null);
    for (const node of event.timeline || []) if (node.post_id) membership.set(node.post_id, id);
    if (event.confirmation?.post_id) membership.set(event.confirmation.post_id, id);
  }
  const official = signals.filter(s => String(s.source_tier).startsWith("A") && ["scheduled_reset", "explicit_reset"].includes(s.event_type));
  for (const signal of [...official].sort((a,b) => Date.parse(a.created_at)-Date.parse(b.created_at))) {
    if (membership.has(signal.post_id)) continue;
    const at = Date.parse(signal.effective_time || signal.created_at);
    let references=[];let context=[];
    try {references=JSON.parse(signal.referenced_post_ids || "[]");context=JSON.parse(signal.reset_context || "[]");}catch{}
    const referenceId=[...references,...context.map(parent=>parent.postId)].map(id=>membership.get(id)).find(Boolean);
    const linked=referenceId && groups.get(referenceId)?.kind===signal.reset_mode ? groups.get(referenceId) : null;
    const closest = linked || [...groups.values()].filter(g => g.kind === signal.reset_mode && Math.abs(g.at-at) <= 2*3600000)
      .sort((a,b) => Math.abs(a.at-at)-Math.abs(b.at-at))[0];
    const group = closest || addGroup(`event:${signal.post_id}`, signal.reset_mode, at, null);
    membership.set(signal.post_id, group.id);
    if(signal.event_type === "explicit_reset") group.at=at;
  }
  for (const signal of signals) {
    let id = membership.get(signal.post_id);
    let refs = [];
    try { refs = JSON.parse(signal.referenced_post_ids || "[]"); } catch {}
    if (!id) id = refs.map(ref => membership.get(ref)).find(Boolean);
    if (!id && signal.reset_mode !== "unknown") {
      const at = Date.parse(signal.effective_time || signal.created_at);
      const candidates = [...groups.values()].filter(g => g.kind === signal.reset_mode && Math.abs(g.at-at) <= 12*3600000)
        .sort((a,b) => Math.abs(a.at-at)-Math.abs(b.at-at));
      // Ambiguous attribution stays outside reset events.
      if (candidates.length === 1) id = candidates[0].id;
    }
    if (!id) {
      id = `unassigned:${signal.created_at.slice(0,10)}`;
      addGroup(id, "unknown", Date.parse(signal.created_at), null);
    }
    groups.get(id).signals.push(signal);
  }
  return [...groups.values()].filter(g => g.signals.length).sort((a,b) => b.at-a.at);
}

const eventOpenState = new Map();
let showAllSignalGroups=false;

function renderSignalRows() {
  const container = document.querySelector("#signal-list");
  container.replaceChildren();
  const signals = latestMonitorSignals.filter((signal) => signalMatchesFilter(signal, activeSignalFilter));
  if (!signals.length) {
    container.append(el("p", "empty", ui("这个筛选下暂无节点。个人反馈为 0 时，只表示当前监控窗口没有收录，不代表所有账号都正常。", "No nodes match this filter. Zero personal reports only means none were captured in the current window; it does not prove every account is healthy.")));
    return;
  }
  const visibleGroups=groupResetSignals(latestMonitorSignals,cachedHistory).filter(group=>group.signals.some(signal=>signalMatchesFilter(signal,activeSignalFilter)));
  visibleGroups.slice(0,showAllSignalGroups ? undefined : 6).forEach((group, index) => {
    const visible = group.signals.filter(signal => signalMatchesFilter(signal, activeSignalFilter));
    if (!visible.length) return;
    const event = el("details", "reset-event");
    event.open = eventOpenState.has(group.id) ? eventOpenState.get(group.id) : index === 0;
    event.addEventListener("toggle", () => eventOpenState.set(group.id, event.open));
    const summary = el("summary", "reset-event-summary");
    const official = group.signals.filter(s => String(s.source_tier).startsWith("A"))
      .sort((a,b) => Date.parse(b.created_at)-Date.parse(a.created_at));
    const lead = official.find(s => s.event_type === "explicit_reset") || official.find(s => s.event_type === "scheduled_reset") || official.find(s => s.event_type === "rate_limit_change");
    const title = lead ? signalTitle(lead) : group.kind === "unknown" ? ui("尚未归属的消息", "Unassigned updates") : ui("重置相关反馈", "Reset reports");
    const heading = el("div");
    heading.append(el("span", "event-eyebrow", `${formatTime(new Date(group.at).toISOString(), true)} · ${group.kind === "banked_reset" ? ui("重置卡", "Banked reset") : group.kind === "hard_reset" ? ui("全量重置", "Hard reset") : lead && ["scheduled_reset", "explicit_reset"].includes(lead.event_type) ? ui("重置形式未注明", "Reset type unspecified") : ui("额度动态", "Quota update")}`), el("h3", "", title));
    const observations = group.signals.filter(s => s.event_type === "community_observation").length;
    heading.append(el("p", "", `${lead ? eventLabel(lead) : ui("暂无一手确认", "No first-party confirmation")} · ${group.signals.length} ${ui("条证据", "evidence nodes")}${observations ? ` · ${observations} ${ui("条社区反馈", "community reports")}` : ""}`));
    summary.append(heading, el("span", "event-toggle", ui("展开 / 收起", "Expand / collapse")));
    const track = el("div", "event-track");
    event.append(summary, track);
    container.append(event);
    visible.sort((a,b) => Date.parse(a.created_at)-Date.parse(b.created_at)).forEach((signal) => {
    const lane = signalLane(signal);
    const [levelLabel, levelClass] = signalLevel(signal);
    const row = el("article", `monitor-node ${lane}`);
    row.append(el("span", "monitor-marker"));
    const time = el("time", "monitor-time", formatTime(signal.created_at, true));
    const body = el("div", "monitor-body");
    const header = el("div", "monitor-header");
    header.append(el("span", `pill ${levelClass}`, levelLabel), el("h3", "", signalTitle(signal)), el("span", "monitor-author", `@${signal.author}`));
    const summary = ENGLISH ? signal.summary_en : signal.summary_zh && zhTerms(signal.summary_zh);
    body.append(header, el("p", "", summary || compactText(signal.text)));
    const meta = el("div", "monitor-meta");
    meta.append(
      el("span", "", ui(`信源 ${signal.source_tier}`, `Source ${signal.source_tier}`)),
      el("span", "", signal.evidence_basis === "first_party" ? ui("一手来源", "First-party source") : signal.evidence_basis === "derivative" ? ui("来自同一上游", "Same upstream source") : signal.evidence_basis === "account_observation" ? ui("社区账户反馈", "Community account report") : ui("独立说法 / 待核验", "Independent claim / unverified"))
    );
    if (signal.url) meta.append(link(ui("打开原帖 →", "Open original post →"), signal.url));
    if (["scheduled_reset", "explicit_reset"].includes(signal.event_type)) body.append(el("p", "reset-time-note", resetTimeCopy(signal)));
    body.append(meta);
    row.append(time, body);
    track.append(row);
    });
  });
  if(visibleGroups.length>6) {
    const more=el("button","more-signals",showAllSignalGroups ? ui("收起早期动态","Show fewer updates") : ui(`查看更早的 ${visibleGroups.length-6} 组动态`,`Show ${visibleGroups.length-6} earlier updates`));
    more.type="button";more.addEventListener("click",()=>{showAllSignalGroups=!showAllSignalGroups;renderSignalRows();});container.append(more);
  }
}

function setupSignalFilters() {
  const controls = document.querySelector("#signal-filters");
  if (controls.dataset.ready) return;
  controls.dataset.ready = "true";
  controls.addEventListener("click", (event) => {
    const button = event.target.closest("button[data-filter]");
    if (!button) return;
    activeSignalFilter = button.dataset.filter;
    controls.querySelectorAll("button").forEach((candidate) => candidate.classList.toggle("active", candidate === button));
    renderSignalRows();
  });
}

function renderSignals(status) {
  latestMonitorSignals = monitorSignals(status);
  renderSignalSummary(status, latestMonitorSignals);
  setupSignalFilters();
  renderSignalRows();
}

const SOURCE_COPY_EN = {
  thsottiaux: {
    role: "First-party confirmation",
    reliability: "Most reliable for outcomes",
    conclusion: "Use this account to determine whether a reset was announced or confirmed: it covered all 12 events. Eleven had advance signals, and eight were clear enough to act on. The latest two were banked resets, not automatic hard resets.",
    caveat: "Both posts and replies must be monitored. A weak hint is not a schedule."
  },
  hqmank: {
    role: "Community scout",
    reliability: "Often discovers signals early",
    conclusion: "Provided a useful early relay in at least 8 of 12 events and delivery observations for the latest two banked resets. Across four exact samples, the median lead was about 11h 02m.",
    caveat: "The account has produced contradictory judgments, and many posts relay the same official clue. Relay volume is not independent confirmation."
  },
  UsageReset: {
    role: "Automated relay and delivery",
    reliability: "Useful notification backstop",
    conclusion: "Of seven evaluable events since launch, four had useful early alerts. Across four exact samples, the median lead was about 10h 29m. Its strength is rapid distribution, not independent discovery.",
    caveat: "It missed two events and posted one stale incoming alert. Same-source relays do not add independent credibility."
  },
  rezoundous: {
    role: "Community rumor",
    reliability: "Too little evidence to judge",
    conclusion: "One July 29 sample landed about 40h 33m early and filled a first-party warning gap.",
    caveat: "This is one event-day hit with no complete non-event false-positive denominator. It cannot be called 1/1 accurate."
  },
  kimmonismus: { role: "Community amplifier", reliability: "Watch only", conclusion: "Useful for sensing community chatter; dates, reset type, and motive claims remain unstable." },
  TokenGremlin: { role: "Community candidate", reliability: "Watch only", conclusion: "Used only to discover possibly relevant discussion; never triggers a high-confidence alert alone." },
  argofowl: { role: "Community amplifier", reliability: "Watch only", conclusion: "Can amplify news quickly, but the current sample is mostly same-source relaying." }
};

function recordedPostsLabel(source) {
  const value = source.metrics?.recorded_posts;
  if (!Number.isFinite(value)) return ui("不足", "Insufficient");
  return source.metrics.recorded_posts_qualifier?.startsWith("at_least") ? `≥${value}` : String(value);
}

function sourceQualityMetric(source) {
  const metrics = source.metrics;
  if (Number.isFinite(metrics.clear_advance_events)) return [ui("清楚预警", "Clear warnings"), `${metrics.clear_advance_events}/${metrics.evaluated_events}`];
  if (Number.isFinite(metrics.stale_events)) return [ui("漏掉 / 迟到", "Missed / stale"), `${metrics.missed_events || 0} / ${metrics.stale_events}`];
  if (Number.isFinite(metrics.contradiction_events)) return [ui("矛盾样本", "Contradictions"), String(metrics.contradiction_events)];
  return [ui("清楚预警", "Clear warnings"), ui("未完整标注", "Not fully labelled")];
}

function renderSources(scorecard) {
  const method = document.querySelector("#source-method");
  method.replaceChildren();
  method.append(
    el("strong", "", ui("先看两件不同的事", "Separate source reliability from post credibility")),
    el("p", "", ui(`${scorecard.rating_method.source_dimension_zh} ${scorecard.rating_method.content_dimension_zh}`, "Source reliability asks how close an account usually is to the facts. Content strength asks how clearly this specific post speaks.")),
    el("p", "", ui(scorecard.sample_scope.warning_zh, "These are coverage statistics inside events that happened, not prediction accuracy. Without a complete record of false alarms on non-reset days, accuracy cannot be calculated."))
  );

  const container = document.querySelector("#source-list");
  const watchContainer = document.querySelector("#watch-source-list");
  container.replaceChildren();
  watchContainer.replaceChildren();
  scorecard.sources.forEach((source) => {
    const englishCopy = SOURCE_COPY_EN[source.handle] || {};
    if (source.display_group === "watch_only") {
      const watch = el("article", "watch-source");
      watch.append(el("strong", "", `@${source.handle}`), el("span", "", ENGLISH ? englishCopy.role : source.role_label_zh), el("p", "", ENGLISH ? englishCopy.conclusion : zhTerms(source.conclusion_zh)));
      watchContainer.append(watch);
      return;
    }
    const metrics = source.metrics;
    const card = el("article", "source-card");
    const header = el("header");
    const identity = el("div");
    identity.append(el("h3", "", `@${source.handle}`), el("small", "", ENGLISH ? `${englishCopy.role} · ${englishCopy.reliability}` : `${source.role_label_zh} · ${source.reliability_label_zh}`));
    header.append(identity, el("span", `pill ${source.tier}`, source.tier));
    const stats = el("div", "source-stats");
    const [qualityLabel, qualityValue] = sourceQualityMetric(source);
    const usefulAdvanceValue = metrics.false_positive_denominator_complete === false && metrics.evaluated_events === 1
      ? ui("1 个样本", "1 sample")
      : `${metrics.useful_advance_events}/${metrics.evaluated_events}`;
    const metricRows = [
      [ui("收录信号", "Recorded signals"), recordedPostsLabel(source)],
      [ui("有用提前", "Useful advance"), usefulAdvanceValue],
      [qualityLabel, qualityValue],
      [ui("通常提前", "Typical lead"), formatDuration(metrics.median_advance_lead_minutes)]
    ];
    metricRows.forEach(([label, value]) => {
      const metric = el("div");
      metric.append(el("strong", "", value), el("span", "", label));
      stats.append(metric);
    });
    card.append(
      header,
      stats,
      el("p", "source-conclusion", ENGLISH ? englishCopy.conclusion : zhTerms(source.conclusion_zh)),
      el("p", "source-caveat", ENGLISH ? englishCopy.caveat : zhTerms(source.caveat_zh))
    );
    container.append(card);
  });
}

function renderSystem(status) {
  const container = document.querySelector("#system-grid");
  container.replaceChildren();
  const official = (status.live.sources || []).find((source) => source.name === "official-first-party") || {};
  const review = status.live.model_review || {};
  const ding = status.live.dingtalk || {};
  const dingLabel = dingTalkNeedsAttention(ding) ? ui("通知异常", "Delivery needs attention")
    : !ding.configured ? ui("未配置", "Not configured")
    : ding.true_ding ? ui("云端应用内 DING", "Cloud app DING") : ui("云端群消息", "Cloud group messages");
  const cards = [
    [ui("抓取范围", "Polling scope"), ui("仅 Tibo", "Tibo only"), ui("每 20 分钟检查新帖；社区账号和全网搜索已停用。历史记录仍保留。", "New posts checked every 20 minutes; community polling and broad search are disabled. Historical records are preserved.")],
    [ui("Tibo 内容复核", "Tibo content review"), review.configured ? ui(`${Number(review.completed || 0)}/${Number(review.total || 0)} 已完成${Number(review.retrying || 0) ? " · 有失败" : ""}`, `${Number(review.completed || 0)}/${Number(review.total || 0)} completed${Number(review.retrying || 0) ? " · failures" : ""}`) : ui("尚未启用", "Not enabled"), review.configured ? ui(`${review.model} · 模型复核 ${Number(review.model_completed ?? review.completed ?? 0)} 条 · 原文证据复核 ${Number(review.source_reviewed || 0)} 条 · 排队 ${Number(review.pending || 0)} 条 · 失败待重试 ${Number(review.retrying || 0)} 条。仅新内容进入复核。`, `${review.model} · ${Number(review.model_completed ?? review.completed ?? 0)} model reviews · ${Number(review.source_reviewed || 0)} source-evidence reviews · ${Number(review.pending || 0)} queued · ${Number(review.retrying || 0)} failed, awaiting retry. Only unreviewed content is processed.`) : ui("使用规则识别", "Rule-based classification")],
    [ui("整体状态", "Overall status"), status.live.overall === "healthy" ? ui("正常", "Healthy") : status.live.overall === "initializing" ? ui("初始化", "Initializing") : ui("需关注", "Needs attention"), PAGES_SNAPSHOT ? ui(`备用页面约每 10 分钟同步；实时源每 ${status.live.expected_poll_seconds || 120} 秒检查`, `Fallback page syncs about every 10 minutes; live source checks every ${status.live.expected_poll_seconds || 120} seconds`) : ui(`官方源每 ${status.live.expected_poll_seconds || 120} 秒检查`, `First-party source checks every ${status.live.expected_poll_seconds || 120} seconds`)],
    [ui("官方源最后成功", "Last first-party success"), official.last_success_at ? formatTime(official.last_success_at, true) : ui("尚未成功", "No success yet"), official.last_error || ui("没有记录错误", "No recorded error")],
    [ui("邮件提醒", "Email alerts"), status.live.email.configured ? ui("已启用", "Enabled") : ui("未配置", "Not configured"), status.live.email.configured ? ui(`最低 ${status.live.email.minimum_severity} 才发送`, `Sends at ${status.live.email.minimum_severity} severity or above`) : ui("补收件人、发件域名和 Resend Secret 后启用", "Add recipient, verified sender domain, and Resend secret to enable")],
    [ui("钉钉通知", "DingTalk alerts"), dingLabel, (ding.true_ding
      ? ui("每条网页新增信息向已配置的接收者发送 DING，并在群内 @所有人、留档。登录自动刷新；发送失败、积压和缺失任务会显示为异常。", "Every new website update sends DING to configured recipients and mentions everyone in the group. Login refreshes automatically; failed, overdue or missing deliveries surface as errors.")
      : ui("普通群消息，非 DING。", "Group messages, not DING.")) + " " + (ding.delivery_counts || []).map(row => `${row.status}: ${row.count}`).join(" · ")],
    [ui("实时记录", "Live records"), ui(`${(status.live.signals || []).length} 条`, `${(status.live.signals || []).length} items`), ui("页面显示最近 100 条有效信号", "The page shows the latest 100 valid signals")]
  ];
  const channels = [
    [ui('飞书通知', 'Feishu alerts'), status.live.webhook_channels?.feishu],
    [ui('企业微信通知', 'WeCom alerts'), status.live.webhook_channels?.wecom],
    [ui('微信私信', 'WeChat owner alerts'), status.live.weixin],
    [ui('QQ 私信', 'QQ owner alerts'), status.live.qq],
    [ui('QQ 群通知', 'QQ group alerts'), status.live.webhook_channels?.qq_group]
  ];
  for (const [label, channel] of channels) {
    if (!channel?.configured) continue;
    cards.push([label, channel.status === 'degraded' ? ui('通知异常', 'Delivery needs attention') : ui('已启用', 'Enabled'),
      ui(`失败 ${Number(channel.failed || 0)} · 结果未知 ${Number(channel.unknown || 0)} · 排队 ${Number(channel.pending || 0)}`,
        `${Number(channel.failed || 0)} failed · ${Number(channel.unknown || 0)} unknown · ${Number(channel.pending || 0)} pending`)
      + (channel.owner_only ? (channel.credential_lifetime_known === false
        ? ui('。仅本人私信；会话失效需重新绑定。', '. Owner only; rebind if the session expires.')
        : ui('。仅本人私信。', '. Owner only.')) : ui('。群内新动态提醒。', '. New updates in the configured group.'))]);
  }
  cards.forEach(([label, value, note]) => {
    const card = el("article", "system-card");
    card.append(el("span", "", label), el("strong", "", value), el("small", "", note));
    container.append(card);
  });
}

let cachedHistory;
let refreshInFlight = false;
let lastLiveRefreshAt = 0;

async function fetchJson(name) {
  const response = await fetch(endpoint(name), { cache: "no-store" });
  if (!response.ok) {
    const failure = await response.json().catch(()=>({}));
    const error = new Error(failure.error === "storage_daily_limit"
      ? ui("云端数据库今日额度已用完，监控与通知暂时中断；不是没有重置消息。", "Today's database allowance is exhausted. Monitoring and notifications are interrupted; reset coverage is unknown.")
      : `${name} returned ${response.status}`);
    error.storageQuota = failure.error === "storage_daily_limit";
    throw error;
  }
  return response.json();
}

function resetTimeCopy(signal) {
  const t = signal.reset_timing || {};
  if (t.reset_at) return ui(`重置时间：${t.approximate ? "约 " : ""}${formatTime(t.reset_at, true)}`, `Reset time: ${t.approximate ? "about " : ""}${formatTime(t.reset_at, true)}`);
  if (signal.event_type === "explicit_reset" && ["A1", "A2"].includes(signal.source_tier)) return ui("重置时间：原文未公布精确时刻", "Reset time: exact rollout time not published");
  if (t.scheduled_for) return ui(`预计重置：${t.approximate ? "约 " : ""}${formatTime(t.scheduled_for, true)}`, `Scheduled reset: ${t.approximate ? "about " : ""}${formatTime(t.scheduled_for, true)}`);
  return ui("原文未给出精确重置时间", "No precise reset time in the source");
}

function resetTimeCard(kind, signal, health) {
  const confirmed = kind === "confirmed";
  const card = el("article", "reset-time-card");
  card.dataset.kind = kind;
  card.dataset.state = signal ? "ready" : health === "healthy" ? "empty" : "unavailable";
  card.append(el("h3", "", confirmed ? ui("最近一次确认", "Latest confirmation") : ui("下一轮预告", "Next announcement")));
  if (!signal) {
    const values = {
      healthy: confirmed ? ui("暂无确认记录", "No confirmation yet") : ui("暂无官方预告", "No official announcement"),
      stale: ui("来源更新延迟", "Source updates delayed"),
      down: ui("暂时无法读取", "Temporarily unavailable"),
      initializing: ui("等待首次检查", "Waiting for the first check"),
    };
    card.append(el("p", "reset-time-value", values[health] || values.down));
    return card;
  }

  const timing = signal.reset_timing || {};
  const rolloutAt = confirmed ? timing.reset_at : timing.scheduled_for;
  const displayAt = rolloutAt || (confirmed ? signal.created_at : null);
  const published = formatTime(signal.created_at, true);
  const approximate = rolloutAt && timing.approximate ? ui("约 ", "About ") : "";
  if (displayAt) {
    const time = el("time", "reset-time-value", `${approximate}${formatTime(displayAt, true)}`);
    time.dateTime = displayAt;
    card.append(time);
  } else {
    card.append(el("p", "reset-time-value", ui("时间待定", "Time to be announced")));
  }

  let note;
  if (confirmed) {
    note = rolloutAt
      ? ui(`原帖所述重置时间 · 公告发布于 ${published}`, `Reported reset time · confirmation published ${published}`)
      : ui("完成公告发布时间 · 执行时间未公布", "Confirmation published · rollout time undisclosed");
    if (signal.reset_mode === "unknown") note += ui(" · 类型未注明", " · reset type unspecified");
  } else if (rolloutAt && Date.parse(rolloutAt) <= Date.now()) {
    note = ui("预告时间已过 · 等待完成确认", "Announced time passed · awaiting confirmation");
  } else {
    const announcement = ui(`预告发布于 ${published}`, `Announcement published ${published}`);
    note = rolloutAt ? ui(`预计重置时间 · ${announcement}`, `Expected reset time · ${announcement}`) : announcement;
  }
  card.append(el("p", "reset-time-note", note), link(ui("查看原帖 ↗", "Read original post ↗"), signal.url, "reset-time-source"));
  return card;
}

function renderResetTimeCards(announcement, confirmed, health) {
  const container = document.querySelector("#reset-time-summary");
  container.replaceChildren(resetTimeCard("upcoming", announcement, health), resetTimeCard("confirmed", confirmed, health));
  container.setAttribute("aria-busy", "false");
}

function renderResetTiming(status) {
  const signals = (status.live.signals || []).filter(s => !s.superseded_by_post_id && ["A1", "A2"].includes(s.source_tier))
    .sort((a,b) => Date.parse(b.created_at)-Date.parse(a.created_at));
  let confirmed = signals.find(isOfficialResetCompletion);
  const audited=cachedHistory?.recent_audit?.events?.find(event=>event.kind==='hard_reset');
  if(audited && (!confirmed || Date.parse(audited.confirmed_at)>Date.parse(confirmed.created_at))) {
    confirmed={event_type:'explicit_reset',reset_mode:'hard_reset',source_tier:'A1',created_at:audited.confirmed_at,url:audited.confirmation_url,reset_timing:{reset_at:audited.reset_at,confirmed_at:audited.confirmed_at}};
  }
  const announcement = signals.find(s => s.event_type === "scheduled_reset" && (!confirmed || Date.parse(s.created_at) > Date.parse(confirmed.created_at)));
  renderResetTimeCards(announcement, confirmed, sourceHealth(status));
  const query = document.querySelector("#reset-query-status");
  const minutes = Math.round((status.live.expected_poll_seconds || 1200) / 60);
  query.replaceChildren(el("span", "", ui(`X API 每 ${minutes} 分钟检查 · `, `X API checks every ${minutes} minutes · `)),
    link(ui("Tibo 原帖", "Tibo on X"), "https://x.com/thsottiaux"),
    el("span", "", " · "),
    link(ui("连接说明", "Connection notes"), "https://github.com/farmcan/codex-reset-watcher/blob/main/docs/research-reset-task-triggers.md"));
}

function renderLive(status) {
  renderResetTiming(status);
  renderHealth(status);
  renderCurrent(status);
  renderResetClock(status, cachedHistory);
  renderSignals(status);
  renderSystem(status);
  const current = currentSignals(status)[0];
  const confirmations = (status.live.signals || [])
    .filter(s => !s.superseded_by_post_id && s.event_type === "explicit_reset" &&
      ["A1", "A2"].includes(s.source_tier) && Date.parse(s.created_at) <= Date.now())
    .sort((a,b) => Date.parse(b.created_at) - Date.parse(a.created_at));
  const prior = confirmations[0];
  const detail = {
    source: sourceHealth(status), snapshot: PAGES_SNAPSHOT, overall: status.live.overall,
    confirmations, current: current ? eventLabel(current) : null,
    ding: dingTalkNeedsAttention(status.live.dingtalk) ? "degraded" : status.live.dingtalk?.status, feishu: status.live.webhook_channels?.feishu?.status,
    qq: status.live.webhook_channels?.qq_group?.status,
    announcement: current?.event_type === "scheduled_reset" && !scheduledTimePassed(current) &&
      ["A1", "A2"].includes(current.source_tier),
    confirmation: prior
  };
  document.dispatchEvent(new CustomEvent("watcher:status", {detail}));
}

function showLoadFailure(initial, error) {
  document.dispatchEvent(new CustomEvent("watcher:status", { detail: {source: initial ? "down" : "stale"} }));
  document.querySelector("#health-dot").className = `status-dot ${initial ? "down" : "stale"}`;
  document.querySelector("#health-label").textContent = initial
    ? ui("页面无法读取监控 API", "The page cannot read the monitoring API")
    : ui("自动刷新失败 · 保留上次数据", "Auto-refresh failed · showing last data");
  if (initial || error?.storageQuota) {
    renderResetTimeCards(null, null, "down");
    document.querySelector("#reset-query-status").textContent = ui("暂时无法检查来源，请稍后刷新。", "Source status is unavailable. Refresh to try again.");
  }
  if (error?.storageQuota) {
    document.querySelector("#health-label").textContent = error.message;
    document.querySelector("#notification-capability").textContent = ui("云端通知暂时中断 · 数据库额度恢复后继续处理，当前不能保证新消息送达", "Cloud notifications interrupted · delivery cannot be guaranteed until database access recovers");
    document.querySelector("#system-grid").replaceChildren(el("p", "empty", error.message));
    document.querySelector("#reset-query-status").textContent = error.message;
  }
  if (!initial) return;
  const card = document.querySelector("#current-card");
  card.className = "current-card high";
  card.replaceChildren(el("div", "", error?.storageQuota ? error.message : PAGES_SNAPSHOT ? ui("备用快照加载失败。请稍后刷新。", "Fallback snapshot failed to load. Refresh in a moment.") : ui("加载失败。请稍后刷新，或查看 /healthz。", "Loading failed. Refresh in a moment or check /healthz.")));
  const clock = document.querySelector("#reset-clock");
  clock.className = "reset-clock error";
  document.querySelector("#reset-clock-value").textContent = ui("计时不可用", "Clock unavailable");
  document.querySelector("#reset-clock-anchor").textContent = ui("历史记录未能加载", "History could not be loaded");
}

async function load() {
  if (refreshInFlight) return;
  refreshInFlight = true;
  try {
    document.querySelector("#status-api-link").href = endpoint("status");
    document.querySelector("#history-api-link").href = endpoint("history");
    const [status, history, sources] = await Promise.all([
      fetchJson("status"),
      fetchJson("history"),
      fetchJson("sources")
    ]);
    cachedHistory = history;
    renderLive(status);
    renderHistory(history);
    renderSources(sources);
    lastLiveRefreshAt = Date.now();
  } catch (error) {
    showLoadFailure(true, error);
  } finally {
    refreshInFlight = false;
  }
}

async function refreshLive() {
  if (refreshInFlight) return;
  if (!cachedHistory) return load();
  refreshInFlight = true;
  try {
    const status = await fetchJson("status");
    renderLive(status);
    lastLiveRefreshAt = Date.now();
  } catch (error) {
    showLoadFailure(false, error);
  } finally {
    refreshInFlight = false;
  }
}

load();
window.setInterval(() => {
  if (!document.hidden) refreshLive();
}, LIVE_REFRESH_MS);
document.addEventListener("visibilitychange", () => {
  if (!document.hidden && Date.now() - lastLiveRefreshAt >= LIVE_REFRESH_MS) refreshLive();
});

// Open linked reading sections even when a repeated fragment does not fire hashchange.
function revealLinkedSection(hash = location.hash) {
  let target;
  try { target = document.getElementById(decodeURIComponent(hash.replace(/^#/, ""))); } catch { return; }
  const panel = target?.firstElementChild;
  if (panel?.tagName === "DETAILS") panel.open = true;
}
document.addEventListener("click", (event) => {
  const anchor = event.target.closest?.('a[href^="#"]');
  if (anchor) revealLinkedSection(anchor.getAttribute("href"));
});
window.addEventListener("hashchange", () => revealLinkedSection());
revealLinkedSection();
