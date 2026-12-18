#!/usr/bin/env node
/**
 * Laundry health check, run once a day by .github/workflows/health-check.yml.
 *
 * 1. Does nothing unless the newest summary in health/HEALTH_SUMMARIES.md is 4+ days old
 *    (or the file is empty/missing, or FORCE=1).
 * 2. Reads the last 2 days from MongoDB and works out the numbers for every pair.
 * 3. Fixed rules (RULES) decide what counts as a problem. Only they can trigger an alert;
 *    the AI cannot add or remove problems.
 * 4. Google's Gemini (free tier, GEMINI_API_KEY) writes the summary.
 *    If it fails, a plain summary is written instead.
 * 5. Appends the summary to health/HEALTH_SUMMARIES.md (the workflow commits it) and, only if there
 *    are problems, opens a GitHub issue that @mentions you, which GitHub emails to you.
 *
 * Local test (MONGODB_URI in dashboard/.env):
 *   FORCE=1 DRY_RUN=1 node scripts/healthCheck.js   prints everything, writes and sends nothing
 */
// Only Node built-ins up here: the daily "is it due?" step runs before npm install.
import { appendFileSync, existsSync, mkdirSync, readFileSync, writeFileSync } from 'fs';
import { execSync } from 'child_process';
import { dirname, join } from 'path';
import { fileURLToPath } from 'url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(__dirname, '..', '..');
const SUMMARY_FILE = join(REPO_ROOT, 'health', 'HEALTH_SUMMARIES.md');
const CHECKLIST_FILE = join(REPO_ROOT, 'Arduino', 'INSTALL_CHECKLIST.md');

const MIN = 60 * 1000;
const HOUR = 60 * MIN;
const DAY = 24 * HOUR;
const RUN_EVERY_DAYS = 4;
const WINDOW_MS = 2 * DAY;            // the summary covers the last 2 days
const CYCLE_LOOKBACK_MS = 4 * DAY;    // usage and washer-pattern data: one full run period (machineHistory keeps 30 days)
const NO_CYCLES_LOOKBACK_MS = 3 * DAY;
const TELEMETRY_KEEP_MS = 3 * DAY;    // nodeTelemetry is deleted after 3 days
const FLICKER_LOOKBACK_MS = 30 * DAY; // to see when a dryer's flickering started (machineHistory keeps 30 days)
// Pairs checked by every rule. To monitor all boards: Array.from({ length: 10 }, (_, i) => i + 1)
const PAIRS = [1, 2];
// Pairs whose sticker numbers are this close are neighbours (a pair's own dryer and washer always are).
// Only neighbours are named as the likely cause of a false start or a washer cycle ending on a timer.
const NEARBY_PAIRS = 1;
const TZ = 'America/Toronto';
// The -latest aliases follow Google's current Flash models, so they survive model retirements.
const AI_MODELS = (process.env.AI_MODEL || 'gemini-flash-latest,gemini-3.8-flash,gemini-flash-lite-latest,gemini-3.5-flash-lite')
  .split(',').map((m) => m.trim());
// The free tier is often "busy" for full Flash: keep retrying it for ~15 min before settling for Lite.
const FULL_FLASH_WAITS_MIN = [0, 2, 4, 8];
const GEMINI_API = 'https://generativelanguage.googleapis.com/v1beta';

// Everything that can trigger an alert. Change a number here to make a rule stricter or looser.
const RULES = {
  offlineMin: 30,             // dryer board silent this long at check time
  washerUnheardMin: 60,       // washer status this old while its dryer is reporting
  minSendRate: 0.5,           // share of expected 30 s reports that arrived
  maxUnplannedRestarts: 8,    // more than this in 2 days (not counting the daily planned restart)
  maxWebsiteResets: 8,        // more than this many 5-min "website unreachable" resets in 2 days
  sensorBadMin: 60,           // sensor not "ok" for this long in 2 days
  lowHeapBytes: 40000,        // free memory below this
  timerEndToleranceS: 60,     // a washer cycle "ended on a timer" if within this of 25:00 / 42:00
  timerEndOutOf: 10,          // look at the last 10 finished washer cycles...
  timerEndMin: 5,             // ...alert if this many ended on the same timer
  mergeGapMin: 5,             // running pieces closer than this are one cycle
  falseStartMin: 2,           // a "cycle" that ran less than this in total is a false start: reported, not counted...
  blipBurstMin: 10,           // ...as is a burst shorter than this whose running pieces were each under falseStartMin
  newLoadGapMin: 2,           // after a pause this long, a 20+ min piece following a 20+ min run is the next load
  fullLoadMin: 20,
  flapPieces: 4,              // a cycle made of this many running pieces is "flapping"
  flapCycles: 2,              // alert if this many flapping cycles in 2 days...
  flapPiecesSingle: 6,        // ...or one cycle with this many pieces
  dipMaxS: 60,                // an off moment shorter than this inside a cycle is a "dip"
  flickerDips: 3,             // a cycle with this many dips "flickered"
  suddenMinBefore: 10,        // flickering "started suddenly" if at least this many earlier cycles (30 days)...
  suddenBeforeShare: 0.2,     // ...flickered at most this share of the time...
  suddenAfterShare: 0.3,      // ...and from one cycle on, at least this share (and 2+) flickered...
  suddenRatio: 3,             // ...and at least this many times as often as before
  washerShortMin: 20,         // washer cycles can't end before 25:00 unless the washer board restarted
  washerShortCount: 3,
  dryerStuckMin: 150,
  washerStuckExtraMin: 15,    // washer running longer than its max cycle + this
  copyWindowS: 10,            // two machines starting within this of each other (one person loading two takes longer)...
  copyCount: 3,               // ...this many times, and for half or more of the quieter one's cycles
  noCyclesRoomMin: 10,        // "no cycles in 3 days" only counts if the monitored machines had this many...
  nearThresholdShare: 0.85,   // ...and its readings reached 85-100% of its start threshold
  nearThresholdReports: 10,   // ...in at least this many 30 s reports (a machine nobody uses stays far below)
  configPendingHours: 24,
  crosstalkRuns: 3,           // look back over this many earlier summaries (plus this run)...
  crosstalkMin: 3,            // ...alert if a washer had this many 25:00 (or 42:00) endings while the same neighbour ran...
  crosstalkShare: 0.75,       // ...and they were at least this share of its 25:00 (or 42:00) endings
  allowListWarnDays: 350,     // IST allow list lasts 1 year
  inactivityWarnDays: 50,     // GitHub pauses scheduled workflows after 60 days without repo activity
};

const RESET_REASONS = {
  1: 'power-on',
  3: 'software restart',
  4: 'crash',
  5: 'watchdog',
  6: 'watchdog',
  7: 'watchdog',
  8: 'website-unreachable reset',
  9: 'brownout',
};

const SUMMARY_HEADING = /^## Health summary (\d{4}-\d{2}-\d{2})/gm;
const STATS_MARKER = /<!-- health-stats (\{.*?\}) -->/g;
const EVENTS_MARKER = /<!-- health-events (\[.*?\]) -->/g;

const dryerId = (n) => `sj-d${n}`;
const washerId = (n) => `sj-w${n}`;
const nodeIdOf = (n) => `sj-${n}`;
const pairOf = (id) => Number(/(\d+)$/.exec(id)[1]);
const nearby = (a, b) => Math.abs(pairOf(a) - pairOf(b)) <= NEARBY_PAIRS;
const ms = (d) => new Date(d).getTime();
const round1 = (x) => Math.round(x * 10) / 10;
const round2 = (x) => Math.round(x * 100) / 100;
const utcDay = (d) => new Date(d).toISOString().slice(0, 10);

const localFmt = new Intl.DateTimeFormat('en-US', {
  timeZone: TZ, weekday: 'short', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', hourCycle: 'h23',
});
// "Sat 11-29 08:05" in Waterloo time
function local(t) {
  if (t == null) return null;
  const p = Object.fromEntries(localFmt.formatToParts(new Date(t)).map((x) => [x.type, x.value]));
  return `${p.weekday} ${p.month}-${p.day} ${p.hour}:${p.minute}`;
}
const localHour = (t) => Number(Object.fromEntries(localFmt.formatToParts(new Date(t)).map((x) => [x.type, x.value])).hour) % 24;

// ---------- Is it due? ----------

function readSummaryFile() {
  return existsSync(SUMMARY_FILE) ? readFileSync(SUMMARY_FILE, 'utf8') : '';
}

function lastSummaryDay(text) {
  let last = null;
  for (const m of text.matchAll(SUMMARY_HEADING)) if (!last || m[1] > last) last = m[1];
  return last;
}

function isDue(now) {
  if (['1', 'true'].includes(process.env.FORCE)) return true;
  const last = lastSummaryDay(readSummaryFile());
  return !last || (Date.parse(utcDay(now)) - Date.parse(last)) / DAY >= RUN_EVERY_DAYS;
}

// ---------- Repo facts ----------

function allowListDates() {
  if (!existsSync(CHECKLIST_FILE)) return [];
  return [...readFileSync(CHECKLIST_FILE, 'utf8').matchAll(/Allow-listed:\s*(\d{4}-\d{2}-\d{2})/g)].map((m) => m[1]);
}

function daysSinceLastCommit(now) {
  try {
    const t = Number(execSync('git log -1 --format=%ct', { cwd: REPO_ROOT, stdio: ['ignore', 'pipe', 'ignore'] }).toString().trim()) * 1000;
    return Number.isFinite(t) && t > 0 ? Math.floor((now - t) / DAY) : null;
  } catch {
    return null;
  }
}

function previousStats(text) {
  let last = null;
  for (const m of text.matchAll(STATS_MARKER)) last = m[1];
  try {
    return last ? JSON.parse(last) : null;
  } catch {
    return null;
  }
}

// Washer timer/cap endings saved by the last few summaries, for patterns that build up over weeks.
function previousEvents(text) {
  return [...text.matchAll(EVENTS_MARKER)].slice(-RULES.crosstalkRuns).flatMap((m) => {
    try {
      return JSON.parse(m[1]);
    } catch {
      return [];
    }
  });
}

// ---------- Loading ----------

async function loadData(db, now) {
  const since = new Date(now - WINDOW_MS);
  const ids = PAIRS.flatMap((n) => [dryerId(n), washerId(n)]);
  const nodeIds = PAIRS.map(nodeIdOf);

  const [machines, diagnostics, history, dryerHistory, configs, activeFlags, brokenReported, telemetry] = await Promise.all([
    db.collection('machines').find({ machineId: { $in: ids } }).toArray(),
    // From a day earlier, so a restart right at the window start is still seen as one.
    db.collection('machineDiagnostics')
      .find({ machineId: { $in: ids }, timestamp: { $gte: new Date(now - WINDOW_MS - DAY) } })
      .sort({ timestamp: 1 }).toArray(),
    db.collection('machineHistory')
      .find({ machineId: { $in: ids }, timestamp: { $gte: new Date(now - CYCLE_LOOKBACK_MS) } })
      .project({ machineId: 1, running: 1, empty: 1, timestamp: 1 })
      .sort({ timestamp: 1 }).toArray(),
    db.collection('machineHistory')
      .find({ machineId: { $in: PAIRS.map(dryerId) }, timestamp: { $gte: new Date(now - FLICKER_LOOKBACK_MS) } })
      .project({ machineId: 1, running: 1, timestamp: 1 })
      .sort({ timestamp: 1 }).toArray(),
    db.collection('nodeConfigs').find({ nodeId: { $in: nodeIds } }).toArray(),
    db.collection('machineFlags').distinct('machineId', { clearedAt: null, until: { $gt: now } }),
    db.collection('machineReports').distinct('machineId', { type: 'broken', createdAt: { $gte: since } }),
    // One document per report that reached the website: counts, plus each report's highest idle
    // dryer vibration (d[1]) and washer water level (w[1], w[2]) for the near-threshold check.
    db.collection('nodeTelemetry').aggregate([
      { $match: { nodeId: { $in: nodeIds }, ts: { $gte: new Date(now - TELEMETRY_KEEP_MS) } } },
      { $project: {
        _id: 0,
        nodeId: 1,
        ts: 1,
        nd: { $size: { $ifNull: ['$d', []] } },
        nw: { $size: { $ifNull: ['$w', []] } },
        // d rows: [age, avg10, doorJump, running, empty]; w rows: [age, water1, water2, doorDrop, running, empty]
        dMax: { $max: { $map: {
          input: { $filter: { input: { $ifNull: ['$d', []] }, cond: { $eq: [{ $arrayElemAt: ['$$this', 3] }, 0] } } },
          as: 'r', in: { $arrayElemAt: ['$$r', 1] },
        } } },
        // average dryer vibration while running, to spot a sensor that was knocked or moved
        dRun: { $avg: { $map: {
          input: { $filter: { input: { $ifNull: ['$d', []] }, cond: { $eq: [{ $arrayElemAt: ['$$this', 3] }, 1] } } },
          as: 'r', in: { $arrayElemAt: ['$$r', 1] },
        } } },
        wMax: { $max: { $map: {
          input: { $filter: { input: { $ifNull: ['$w', []] }, cond: { $eq: [{ $arrayElemAt: ['$$this', 4] }, 0] } } },
          as: 'r', in: { $max: [{ $arrayElemAt: ['$$r', 1] }, { $arrayElemAt: ['$$r', 2] }] },
        } } },
      } },
    ]).toArray(),
  ]);

  // A node with no report before the window was set up during it; judge it from its first report.
  const reportedBefore = {};
  for (const nodeId of nodeIds) {
    reportedBefore[nodeId] = Boolean(
      await db.collection('nodeTelemetry').findOne({ nodeId, ts: { $lt: since } }, { projection: { _id: 1 } })
    );
  }

  return { machines, diagnostics, history, dryerHistory, configs, activeFlags, brokenReported, telemetry, reportedBefore };
}

// ---------- Analysis helpers ----------

function sendStats(times, intervalS, from, to) {
  const interval = intervalS * 1000;
  const points = [from, ...times.filter((t) => t > from && t <= to).sort((a, b) => a - b), to];
  let missed = 0;
  let gaps2 = 0;
  let longest = 0;
  let longestAt = null;
  const byHour = new Array(24).fill(0);
  for (let i = 1; i < points.length; i++) {
    const gap = points[i] - points[i - 1];
    missed += Math.max(0, Math.round(gap / interval) - 1);
    if (gap >= 2 * MIN) {
      gaps2++;
      byHour[localHour(points[i - 1])]++;
    }
    if (gap > longest) {
      longest = gap;
      longestAt = points[i - 1];
    }
  }
  const expected = Math.max(1, Math.round((to - from) / interval));
  const worstHours = byHour
    .map((count, hour) => ({ hour, count }))
    .filter((h) => h.count > 0)
    .sort((a, b) => b.count - a.count)
    .slice(0, 3)
    .map((h) => `${String(h.hour).padStart(2, '0')}:00 (${h.count})`)
    .join(', ');
  return {
    deliveredPct: round1(Math.max(0, 1 - missed / expected) * 100),
    reportsReceived: points.length - 2,
    reportsExpected: expected,
    gaps2min: gaps2,
    longestGapMin: round1(longest / MIN),
    longestGapStart: local(longestAt),
    worstHours: worstHours || 'none',
  };
}

// Running pieces -> cycles. Pieces closer than mergeGapMin are one cycle that "flapped".
function cyclesOf(records, now) {
  const pieces = [];
  let onSince = null;
  for (const r of records) {
    const t = ms(r.timestamp);
    if (r.running && onSince == null) onSince = t;
    else if (!r.running && onSince != null) {
      pieces.push({ start: onSince, end: t });
      onSince = null;
    }
  }
  if (onSince != null) pieces.push({ start: onSince, end: null });

  const cycles = [];
  for (const p of pieces) {
    const last = cycles[cycles.length - 1];
    const ran = (p.end ?? now) - p.start;
    const gap = last?.end != null ? p.start - last.end : Infinity;
    const nextLoad = () => gap >= RULES.newLoadGapMin * MIN && last.runMs >= RULES.fullLoadMin * MIN && ran >= RULES.fullLoadMin * MIN;
    if (gap < RULES.mergeGapMin * MIN && !nextLoad()) {
      if (gap < RULES.dipMaxS * 1000) last.dips++;
      last.end = p.end;
      last.pieces++;
      last.runMs += ran;
      last.longestMs = Math.max(last.longestMs, ran);
    } else {
      cycles.push({ start: p.start, end: p.end, pieces: 1, dips: 0, runMs: ran, longestMs: ran });
    }
  }
  for (const c of cycles) {
    c.minutes = ((c.end ?? now) - c.start) / MIN;
    // e.g. the washer underneath spinning shakes the dryer on and off for a few minutes
    const blipBurst = c.longestMs < RULES.falseStartMin * MIN && c.minutes < RULES.blipBurstMin;
    c.falseStart = c.end != null && (c.runMs < RULES.falseStartMin * MIN || blipBurst);
  }
  return cycles;
}

function median(values) {
  if (values.length === 0) return null;
  const s = [...values].sort((a, b) => a - b);
  const mid = Math.floor(s.length / 2);
  return s.length % 2 ? s[mid] : (s[mid - 1] + s[mid]) / 2;
}

// Did a dryer's flickering start suddenly (sensor or board knocked or moved) or has it built up
// (readings while running sit close to the threshold)? list: its cycles over 30 days, oldest first.
function flickerHistory(list, docs, threshold, now) {
  const flickered = (c) => c.dips >= RULES.flickerDips;
  const levelOf = (c) => {
    const v = docs.filter((d) => typeof d.dRun === 'number' && ms(d.ts) >= c.start && ms(d.ts) <= (c.end ?? now)).map((d) => d.dRun);
    return v.length ? v.reduce((a, b) => a + b, 0) / v.length : null;
  };
  const typical = (cs) => {
    const v = cs.map(levelOf).filter((x) => x != null);
    return v.length >= 2 ? round2(median(v)) : null;
  };
  // The split that best explains the history as "rarely flickered, then often" (change-point log-likelihood),
  // so neither a one-off flicker earlier nor a short recent run counts as the start.
  const ll = (k, n) => (k > 0 ? k * Math.log(k / n) : 0) + (n - k > 0 ? (n - k) * Math.log((n - k) / n) : 0);
  const total = list.filter(flickered).length;
  let best = null;
  for (let i = RULES.suddenMinBefore; i < list.length; i++) {
    if (!flickered(list[i])) continue;
    const before = list.slice(0, i);
    const after = list.slice(i);
    const nBefore = before.filter(flickered).length;
    const nAfter = after.filter(flickered).length;
    const [rateBefore, rateAfter] = [nBefore / before.length, nAfter / after.length];
    const score = ll(nBefore, before.length) + ll(nAfter, after.length) - ll(total, list.length);
    if (rateBefore <= RULES.suddenBeforeShare && nAfter >= 2 && rateAfter >= RULES.suddenAfterShare
        && rateAfter >= RULES.suddenRatio * rateBefore && (!best || score > best.score)) {
      best = { i, before, after, nBefore, nAfter, score };
    }
  }
  if (best) {
    const { i, before, after, nBefore, nAfter } = best;
    const [lb, la] = [typical(before), typical(after)];
    const levels = lb != null && la != null ? `; its typical reading while running went from ${lb} to ${la} (start threshold ${threshold})` : '';
    return { sudden: true, text: `This started suddenly at ${local(list[i].start)}: before then ${before.length - nBefore} of ${before.length} cycles ran cleanly, since then ${nAfter} of ${after.length} flickered${levels}.` };
  }
  const t = typical(list);
  const n = list.filter(flickered).length;
  const days = Math.round((now - list[0].start) / DAY);
  return { sudden: false, text: `No sudden change: ${n} of its ${list.length} cycles in the last ${days} days flickered, spread out over that time${t != null ? ` (typical reading while running ${t}, start threshold ${threshold})` : ''}, so some loads dip just below the start threshold.` };
}

// When the monitored machines are busiest and quietest, for the residence.
function usageStats(cycles, now) {
  const from = now - CYCLE_LOOKBACK_MS;
  const days = CYCLE_LOOKBACK_MS / DAY;
  const machineCount = Object.keys(cycles).length;
  const minutesByHour = new Array(24).fill(0);
  const byDay = {};  // "Sat 11-22" -> { cycles, minutes by hour }
  let washerCycles = 0;
  let dryerCycles = 0;
  for (const [id, list] of Object.entries(cycles)) {
    for (const c of list) {
      if (c.start < from) continue;
      if (id.startsWith('sj-w')) washerCycles++;
      else dryerCycles++;
      const day = (byDay[local(c.start).slice(0, 9)] ||= { cycles: 0, minutesByHour: new Array(24).fill(0) });
      day.cycles++;
      for (let t = c.start; t < (c.end ?? now); t += MIN) {
        minutesByHour[localHour(t)]++;
        day.minutesByHour[localHour(t)]++;
      }
    }
  }
  const pad = (h) => String(h).padStart(2, '0');
  const span = (h) => `${pad(h)}:00-${pad((h + 1) % 24)}:00`;
  const hours = minutesByHour.map((m, h) => ({ h, busy: Math.round((m / (60 * days)) * 100) / 100 }));
  const describe = ({ h, busy }) => `${span(h)} (${busy} of ${machineCount} machines running on average)`;
  const partialDays = new Set([local(from).slice(0, 9), local(now).slice(0, 9)]);
  return {
    basedOn: `${machineCount} monitored machines from ${local(from)} to ${local(now)} (${days} days)`,
    washerCycles,
    dryerCycles,
    busiestHours: hours.filter(({ busy }) => busy > 0).sort((a, b) => b.busy - a.busy).slice(0, 3).map(describe),
    quietestDaytimeHours: hours.filter(({ h }) => h >= 8 && h < 23).sort((a, b) => a.busy - b.busy).slice(0, 3).map(describe),
    // The first and last day are only partly covered, so their counts aren't comparable.
    byDay: Object.fromEntries(Object.entries(byDay).map(([day, d]) => {
      const top = d.minutesByHour.indexOf(Math.max(...d.minutesByHour));
      return [day, { cyclesStarted: d.cycles, busiestHour: span(top), partialDay: partialDays.has(day) }];
    })),
  };
}

function restartsOf(rows, since) {
  const boot = (r) => ms(r.timestamp) - r.uptime * 1000;
  const sameBoot = (a, b) => Math.abs(boot(a) - boot(b)) < 2 * MIN;
  const out = { planned: 0, unplanned: [], websiteResets: 0 };
  const withUptime = rows.filter((r) => typeof r.uptime === 'number');
  let prev = withUptime[0];
  for (let i = 1; i < withUptime.length; i++) {
    const cur = withUptime[i];
    if (sameBoot(cur, prev)) {
      prev = cur;
      continue;
    }
    // A report delivered late, after a newer one, looks like a restart; the next row is back on the old boot.
    const next = withUptime[i + 1];
    if (next && sameBoot(next, prev) && !sameBoot(next, cur)) continue;
    if (ms(cur.timestamp) >= since) {
      const ranHours = round1((boot(cur) - boot(prev)) / HOUR);
      const reason = cur.resetReason;
      if (reason === 3 && ranHours >= 23.5) out.planned++;
      else if (reason === 8) out.websiteResets++;
      else out.unplanned.push(`${local(cur.timestamp)} ${RESET_REASONS[reason] || `reason ${reason}`} (had run ${ranHours} h)`);
    }
    prev = cur;
  }
  return out;
}

function sensorBadMinutes(rows, since, now) {
  let total = 0;
  let state = null;
  for (let i = 0; i < rows.length; i++) {
    const s = rows[i].sensorState;
    if (!s || s === 'ok') continue;
    const start = Math.max(ms(rows[i].timestamp), since);
    const end = i + 1 < rows.length ? ms(rows[i + 1].timestamp) : now;
    if (end > start) {
      total += end - start;
      state = s;
    }
  }
  return { minutes: Math.round(total / MIN), state };
}

// ---------- Analysis ----------

export function analyse(data, now, { thresholdsFor, allowDates, pastEvents = [] }) {
  const since = now - WINDOW_MS;
  const findings = [];
  const add = (type, machine, detail) => findings.push({ type, machine, detail });
  const byId = (list, key) => list.reduce((acc, x) => ((acc[x[key]] ||= []).push(x), acc), {});

  const machines = Object.fromEntries(data.machines.map((m) => [m.machineId, m]));
  const diagBy = byId(data.diagnostics, 'machineId');
  const historyBy = byId(data.history, 'machineId');
  const dryerHistoryBy = byId(data.dryerHistory || [], 'machineId');
  const telemetryBy = byId(data.telemetry, 'nodeId');
  const configBy = Object.fromEntries(data.configs.map((c) => [c.nodeId, c]));
  const flagged = new Set(data.activeFlags);

  const oldestAllow = allowDates.length ? allowDates.reduce((a, b) => (a < b ? a : b)) : null;
  const allowAgeDays = oldestAllow ? Math.floor((now - Date.parse(oldestAllow)) / DAY) : null;
  const allowNote = allowAgeDays != null && allowAgeDays >= RULES.allowListWarnDays
    ? ` The Wi-Fi allow list batch from ${oldestAllow} is ${allowAgeDays} days old (IST allows 1 year max), so the likely cause is the allow list expiring: renew it with IST before checking the board.`
    : '';

  const cycles = {};
  for (const n of PAIRS) {
    for (const id of [dryerId(n), washerId(n)]) {
      const list = cyclesOf(historyBy[id] || [], now);
      cycles[id] = list.filter((c) => !c.falseStart);
      cycles[id].falseStarts = list.filter((c) => c.falseStart);
    }
  }
  const runningAt = (id, t) => cycles[id].some((c) => c.start - 2 * MIN <= t && t <= (c.end ?? now) + 2 * MIN);
  const worthWatching = [];  // notable but not problems; the summary must list every one, with its times
  const events = [];         // washer timer/cap endings, saved with the summary for the cross-talk rule

  const pairs = [];
  const offline = new Set();
  const near = {};  // per machine: readings close to, but below, its start threshold

  for (const n of PAIRS) {
    const dId = dryerId(n);
    const wId = washerId(n);
    const nodeId = nodeIdOf(n);
    const dryer = machines[dId];
    const washer = machines[wId];
    const thresholds = thresholdsFor(nodeId, configBy[nodeId]);
    const pair = { pair: n };

    // Offline now
    const dryerSilentMin = dryer ? Math.round((now - ms(dryer.lastUpdate)) / MIN) : null;
    if (!dryer) {
      add('offline', dId, 'No report from this pair\'s dryer board has ever been stored.');
      offline.add(n);
    } else if (dryerSilentMin >= RULES.offlineMin) {
      add('offline', dId, `Dryer board silent for ${dryerSilentMin} min (last report ${local(dryer.lastUpdate)}).`);
      offline.add(n);
    }

    const washerSilentMin = washer ? Math.round((now - ms(washer.lastUpdate)) / MIN) : null;
    if (!offline.has(n) && (washerSilentMin == null || washerSilentMin >= RULES.washerUnheardMin)) {
      add('washer_unheard', wId, washer
        ? `Dryer board is reporting but hasn't heard its washer for ${washerSilentMin} min (last ${local(washer.lastUpdate)}).`
        : 'Dryer board is reporting but its washer has never been heard.');
    }

    // Sends
    const allDocs = telemetryBy[nodeId] || [];
    const docs = allDocs.filter((d) => ms(d.ts) >= since);
    const times = docs.map((d) => ms(d.ts));
    const from = data.reportedBefore[nodeId] || times.length === 0 ? since : Math.min(...times);
    pair.sends = sendStats(times, dryer?.reportEveryS ?? 30, from, now);
    const expectedReadings = Math.max(1, (now - from) / 5000);
    pair.readings = {
      dryerPct: round1(Math.min(100, (docs.reduce((s, d) => s + d.nd, 0) / expectedReadings) * 100)),
      washerHeardPct: round1(Math.min(100, (docs.reduce((s, d) => s + d.nw, 0) / expectedReadings) * 100)),
    };
    if (!offline.has(n) && pair.sends.deliveredPct < RULES.minSendRate * 100) {
      add('low_send_rate', dId, `Only ${pair.sends.deliveredPct}% of expected reports arrived (${pair.sends.gaps2min} gaps of 2+ min, longest ${pair.sends.longestGapMin} min from ${pair.sends.longestGapStart}; worst hours ${pair.sends.worstHours}).`);
    }

    // Highest readings vs the threshold that starts a cycle
    for (const [id, key, threshold] of [[dId, 'dMax', thresholds.dryerOnThreshold], [wId, 'wMax', thresholds.washerFirstFill]]) {
      const values = docs.map((d) => d[key]).filter((v) => typeof v === 'number');
      // Below the threshold only: an idle 5 s reading above it is just the moment a cycle starts or stops.
      const below = values.filter((v) => v < threshold);
      near[id] = {
        threshold,
        highest: below.length ? Math.floor(Math.max(...below) * 100) / 100 : null,
        reportsNear: below.filter((v) => v >= RULES.nearThresholdShare * threshold).length,
      };
    }

    // Board health (dryer rows carry the board's uptime, reset reason and memory)
    const dRows = diagBy[dId] || [];
    pair.restarts = restartsOf(dRows, since);
    if (pair.restarts.unplanned.length > RULES.maxUnplannedRestarts) {
      add('unplanned_restarts', dId, `${pair.restarts.unplanned.length} unplanned restarts in 2 days: ${pair.restarts.unplanned.join('; ')}.`);
    }
    if (pair.restarts.websiteResets > RULES.maxWebsiteResets) {
      add('website_resets', dId, `${pair.restarts.websiteResets} resets because no report reached the website for 5 min.`);
    }
    const heaps = dRows.filter((r) => ms(r.timestamp) >= since && typeof r.freeHeap === 'number').map((r) => r.freeHeap);
    if (typeof dryer?.freeHeap === 'number') heaps.push(dryer.freeHeap);
    pair.freeHeapMinKB = heaps.length ? Math.round(Math.min(...heaps) / 1024) : null;
    if (heaps.length && Math.min(...heaps) < RULES.lowHeapBytes) {
      add('low_memory', dId, `Free memory fell to ${pair.freeHeapMinKB} KB.`);
    }

    // Per machine: sensor, cycles
    for (const [id, kind] of [[dId, 'dryer'], [wId, 'washer']]) {
      const m = machines[id];
      const bad = sensorBadMinutes(diagBy[id] || [], since, now);
      if (bad.minutes >= RULES.sensorBadMin) {
        add('sensor', id, `Sensor reported "${bad.state}" for ${bad.minutes} min in 2 days.`);
      }

      const all = cycles[id];
      const inWindow = all.filter((c) => c.start >= since);
      const done = inWindow.filter((c) => c.end != null);
      const lengths = done.map((c) => c.minutes);
      const flapping = inWindow.filter((c) => c.pieces >= RULES.flapPieces);
      const byLength = [...done].sort((a, b) => a.minutes - b.minutes);
      const cycleAt = (c) => (c ? { minutes: Math.round(c.minutes), started: local(c.start), ended: local(c.end) } : null);
      const info = {
        lastReport: m ? local(m.lastUpdate) : null,
        sensor: m?.sensorState ?? null,
        running: m?.running ?? null,
        cycles: inWindow.length,
        medianMin: lengths.length ? Math.round(median(lengths)) : null,
        shortestCycle: cycleAt(byLength[0]),
        longestCycle: cycleAt(byLength[byLength.length - 1]),
        flappingCycles: flapping.length,
        flappingCycleStarts: flapping.slice(-5).map((c) => `${local(c.start)} (${c.pieces} pieces)`),
        mostPiecesInOneCycle: inWindow.reduce((mx, c) => Math.max(mx, c.pieces), 0),
      };

      if (flapping.length >= RULES.flapCycles || info.mostPiecesInOneCycle >= RULES.flapPiecesSingle) {
        const history = kind === 'dryer'
          ? flickerHistory(cyclesOf(dryerHistoryBy[id] || historyBy[id] || [], now).filter((c) => !c.falseStart), allDocs, thresholds.dryerOnThreshold, now)
          : null;
        add('flapping', id, `${flapping.length} cycles switched off and back on ${RULES.flapPieces - 1}+ times (worst cycle in ${info.mostPiecesInOneCycle} pieces); started ${info.flappingCycleStarts.join(', ')}.${history ? ` ${history.text}` : ''}`);
      }

      // Brief false "running" blips: often a neighbour (e.g. the washer underneath spinning) shaking the sensor.
      const falseStarts = all.falseStarts.filter((c) => c.start >= since);
      info.falseStarts = falseStarts.length;
      if (falseStarts.length) {
        const alongside = {};
        for (const c of falseStarts) {
          for (const other of Object.keys(cycles)) if (other !== id && nearby(id, other) && runningAt(other, c.start)) alongside[other] = (alongside[other] || 0) + 1;
        }
        const [topOther, topCount] = Object.entries(alongside).sort((a, b) => b[1] - a[1])[0] || [];
        const times = falseStarts.map((c) => local(c.start));
        worthWatching.push({
          times,
          text: `${id}: ${falseStarts.length} false start(s) in 2 days (brief running blips, none lasting ${RULES.falseStartMin} min, not counted as cycles) at ${times.join(', ')}`
            + (topOther ? `; ${topCount} of them while neighbour ${topOther} was running.` : '; no neighbouring machine was running at those times.'),
        });
      }

      const ongoing = all.find((c) => c.end == null);
      if (kind === 'dryer') {
        const longOnes = done.filter((c) => c.minutes > RULES.dryerStuckMin);
        if (!offline.has(n) && ongoing && ongoing.minutes > RULES.dryerStuckMin) {
          add('stuck_running', id, `Running for ${Math.round(ongoing.minutes)} min since ${local(ongoing.start)}.`);
        } else if (longOnes.length) {
          add('stuck_running', id, `${longOnes.length} cycles longer than ${RULES.dryerStuckMin} min (longest ${info.longestCycle.minutes} min, started ${info.longestCycle.started}).`);
        }
      } else {
        const fullMin = thresholds.washerFullTimerMs / MIN;
        const capMin = thresholds.washerMaxCycleMs / MIN;
        const tol = RULES.timerEndToleranceS / 60;
        const finished = all.filter((c) => c.end != null);  // up to 4 days
        const lastDone = finished.slice(-RULES.timerEndOutOf);
        const onTimer = (list, min) => list.filter((c) => Math.abs(c.minutes - min) <= tol);
        const atFull = onTimer(finished, fullMin);
        const atCap = onTimer(finished, capMin);
        const recentFull = onTimer(lastDone, fullMin).length;
        const recentCap = onTimer(lastDone, capMin).length;
        // A neighbouring washer filling at the same time can be heard as this one's refill.
        const otherWashers = (c) => Object.keys(cycles)
          .filter((o) => o !== id && o.startsWith('sj-w') && nearby(id, o) && cycles[o].some((x) => x.start < c.end && (x.end ?? now) > c.start));
        const endedAt = (c) => `${local(c.end)}${otherWashers(c).length ? ` (${otherWashers(c).join(', ')} also running)` : ''}`;
        for (const [kind, list] of [['full', atFull], ['cap', atCap]]) {
          for (const c of list) events.push({ id, kind, end: new Date(c.end).toISOString(), with: otherWashers(c) });
        }
        info.finishedCycles4Days = finished.length;
        info.endedAtFullTimer = atFull.length;
        info.endedAtFullTimerTimes = atFull.map((c) => local(c.end));
        info.endedAtMaxCap = atCap.length;
        info.endedAtMaxCapTimes = atCap.map((c) => local(c.end));
        if (recentFull >= RULES.timerEndMin) {
          add('washer_timer_25', id, `${recentFull} of the last ${lastDone.length} cycles ended at exactly ${round1(fullMin)} min (the first-fill timer); all such endings in 4 days: ${atFull.map(endedAt).join(', ')}.`);
        } else if (atFull.length) {
          worthWatching.push({ times: info.endedAtFullTimerTimes, text: `${id}: ${atFull.length} cycle(s) ended exactly on the ${round1(fullMin)} min first-fill timer (no refill detected) at ${atFull.map(endedAt).join(', ')}.` });
        }
        if (recentCap >= RULES.timerEndMin) {
          add('washer_timer_cap', id, `${recentCap} of the last ${lastDone.length} cycles ended at exactly ${round1(capMin)} min (the hard cap); all such endings in 4 days: ${atCap.map(endedAt).join(', ')}.`);
        } else if (atCap.length) {
          worthWatching.push({ times: info.endedAtMaxCapTimes, text: `${id}: ${atCap.length} cycle(s) ran to the ${round1(capMin)} min hard cap at ${atCap.map(endedAt).join(', ')}.` });
        }
        const short = done.filter((c) => c.minutes < RULES.washerShortMin);
        info.shortCycles = short.length;
        if (info.shortCycles >= RULES.washerShortCount) {
          add('washer_short', id, `${info.shortCycles} cycles shorter than ${RULES.washerShortMin} min in 2 days, starting ${short.map((c) => local(c.start)).join(', ')}.`);
        }
        if (!offline.has(n) && ongoing && ongoing.minutes > capMin + RULES.washerStuckExtraMin) {
          add('stuck_running', id, `Running for ${Math.round(ongoing.minutes)} min since ${local(ongoing.start)}.`);
        }
      }

      pair[kind] = { ...info, highestReading: near[id].highest, startThreshold: near[id].threshold, reportsNearThreshold: near[id].reportsNear };
    }

    // Saved thresholds not picked up
    const cfg = configBy[nodeId];
    if (!offline.has(n) && cfg?.thresholds && cfg.version && cfg.appliedVersion !== cfg.version
        && now - ms(cfg.updatedAt) > RULES.configPendingHours * HOUR) {
      add('config_pending', nodeId, `Thresholds saved ${local(cfg.updatedAt)} (version ${cfg.version}) not applied yet; the board is on version ${cfg.appliedVersion ?? 'none'}.`);
    }

    pairs.push(pair);
  }

  // Connection problems on some pairs only are those boards; on every pair, something shared.
  const netTypes = ['offline', 'low_send_rate', 'website_resets'];
  const netFindings = findings.filter((f) => netTypes.includes(f.type));
  const allPairsHit = new Set(netFindings.map((f) => pairOf(f.machine))).size === PAIRS.length;
  const allOffline = offline.size === PAIRS.length;
  for (const f of netFindings) {
    if (f.type === 'offline' && allOffline) {
      f.detail += ` Every monitored board is silent, so the cause is shared (the Wi-Fi network, the IST allow list or the website), not the boards.${allowNote}`;
    } else if (allPairsHit) {
      f.detail += ' Every monitored pair has connection problems, so the residence Wi-Fi or the website was probably struggling, not the boards.';
    } else {
      f.detail += ' The other pairs were fine, so the problem is this board only.';
    }
  }

  // No cycles for 3 days while the others are busy, and readings kept getting close to the start
  // threshold: missed cycles, not a machine that's simply out of use.
  const recentStarts = (id) => cycles[id].filter((c) => c.start >= now - NO_CYCLES_LOOKBACK_MS).length;
  const roomStarts = PAIRS.reduce((s, n) => s + recentStarts(dryerId(n)) + recentStarts(washerId(n)), 0);
  for (const n of PAIRS) {
    for (const id of [dryerId(n), washerId(n)]) {
      if (offline.has(n) || flagged.has(id) || !machines[id]) continue;
      if (roomStarts >= RULES.noCyclesRoomMin && recentStarts(id) === 0 && near[id].reportsNear >= RULES.nearThresholdReports) {
        add('no_cycles', id, `No cycles in 3 days while the other machines had ${roomStarts}, but in the last 2 days ${near[id].reportsNear} reports had readings at ${Math.round(RULES.nearThresholdShare * 100)}-100% of the start threshold ${near[id].threshold} (highest ${near[id].highest}).`);
      }
    }
  }

  // Two machines starting together again and again
  const ids = PAIRS.flatMap((n) => [dryerId(n), washerId(n)]);
  const startsIn = Object.fromEntries(ids.map((id) => [id, cycles[id].filter((c) => c.start >= since).map((c) => c.start)]));
  for (let i = 0; i < ids.length; i++) {
    for (let j = i + 1; j < ids.length; j++) {
      const a = startsIn[ids[i]];
      const b = startsIn[ids[j]];
      if (!a.length || !b.length) continue;
      const together = a.filter((t) => b.some((u) => Math.abs(t - u) <= RULES.copyWindowS * 1000)).length;
      if (together >= RULES.copyCount && together >= 0.5 * Math.min(a.length, b.length)) {
        add('copying', `${ids[i]} + ${ids[j]}`, `Started within ${RULES.copyWindowS} s of each other ${together} times in 2 days (${a.length} and ${b.length} cycles).`);
      }
    }
  }

  // A washer that keeps ending on a timer while the same neighbour runs is hearing that neighbour.
  const seen = new Set();
  const allEvents = [...pastEvents, ...events].filter((e) => {
    const key = `${e.id}|${e.kind}|${e.end}`;
    if (seen.has(key) || !PAIRS.includes(pairOf(e.id))) return false;
    seen.add(key);
    return true;
  });
  for (const id of ids.filter((x) => x.startsWith('sj-w'))) {
    for (const kind of ['full', 'cap']) {
      const mine = allEvents.filter((e) => e.id === id && e.kind === kind);
      const byNeighbour = {};
      for (const e of mine) for (const o of e.with || []) (byNeighbour[o] ||= []).push(e);
      for (const [other, list] of Object.entries(byNeighbour)) {
        if (list.length >= RULES.crosstalkMin && list.length >= RULES.crosstalkShare * mine.length) {
          add('washer_crosstalk', id, `${list.length} of its last ${mine.length} ${kind === 'cap' ? '42:00 hard-cap' : '25:00 first-fill-timer'} endings happened while neighbour ${other} was also running (${list.map((e) => local(e.end)).join(', ')}).`);
        }
      }
    }
  }

  // Prank: every monitored machine reported broken at once
  const reportedBroken = ids.filter((id) => data.activeFlags.includes(id) || data.brokenReported.includes(id));
  if (reportedBroken.length === ids.length) {
    add('prank', 'room', `All ${ids.length} monitored machines were reported or flagged broken in 2 days.`);
  }

  return { pairs, findings, worthWatching, events, usage: usageStats(cycles, now), window: { from: local(since), to: local(now) } };
}

// ---------- AI summary ----------

const AI_INSTRUCTIONS = `You write the health summary for a laundry-room monitoring system. Follow every instruction exactly.

THE SYSTEM
- St. Jerome's University laundry room. Pair N = dryer sj-dN + washer sj-wN. Only the pairs in the input are monitored; say nothing about other pairs.
- One ESP32 board sits on each dryer. It reads the dryer's vibration sensor, hears its washer's board over Bluetooth, and uploads both machines over Wi-Fi every 30 s.
- Dryer "running" = vibration average above dryerOnThreshold. Dryer "empty" = a door jolt bigger than dryerDoorChange.
- Washer "running" starts at the first water fill (washerFirstFill). The cycle then ends on timers: the first-fill timer (washerFullTimerMs, normally 25:00 after the start), pushed out to about 10:00-10:30 after each refill detected (washerRefill), and never past the hard cap (washerMaxCycleMs, normally 42:00). A normal full washer cycle is about 34 min. A washer cycle cannot end before 25:00 unless the washer board restarted.
- All thresholds can be changed on the website page /test/nodes without reflashing.
- Each board restarts itself once every 24-30 h while idle ("planned"). Reset reasons: power-on = power was lost or replugged; brownout = power supply too weak; crash, watchdog, software restart = firmware problem or a stall; website-unreachable reset = no report reached the website for 5 min, so the board reset itself.
- Gaps of 2+ min in the evening (about 22:00-01:30) are normal on the busy residence Wi-Fi and are not a problem by themselves.

THE INPUT (JSON)
- window: the 2 days covered, local Waterloo time.
- pairs: numbers for each pair. sends.deliveredPct = share of expected reports that arrived. gaps2min = silences of 2+ min. readings = share of 5 s readings stored. restarts.unplanned lists each unplanned restart. For each machine, highestReading is its highest reading while not running and below its threshold, startThreshold the value that starts a cycle (dryerOnThreshold or washerFirstFill), and reportsNearThreshold how many 30 s reports came within 85-100% of it while not running. shortestCycle, longestCycle and flappingCycleStarts give the times of those cycles in the 2 days. endedAtFullTimerTimes and endedAtMaxCapTimes list when washer cycles ended exactly on the 25:00 timer or the 42:00 cap, over the last 4 days.
- usage: when the monitored machines were used over the last 4 days: busiestHours, quietestDaytimeHours (08:00-23:00), byDay (cycles started and busiest hour for each day, labelled with its weekday and date; partialDay true means only part of that day is covered), and cycle totals.
- findings: the problems found by fixed rules. Each has type, machine, detail.
- worthWatching: notable things that are not problems (false starts, washer cycles that ended on a timer), each with its times, already written as a sentence.
- previous: the same key numbers from the previous summary, or null.

RULES FOR YOU
1. The findings list is the complete and only list of problems. Never add, drop, merge away or soften a finding. If findings is empty, there are no problems.
2. Use only numbers and times that appear in the input. Never invent or estimate a number, time or cause. If something is unknown, write "unknown".
3. Times are already local Waterloo time. Copy them as given. Whenever you mention a specific event (a cycle, a restart, a gap, a cycle that ended on a timer), give its time(s) from the input, for example "ended at the cap at Tue 11-24 19:42".
4. Plain, short sentences. No emojis. Never write input field names (such as deliveredPct, usage.basedOn or endedAtMaxCapTimes); say what they mean in plain words. No text before the first heading. Use exactly these headings, in this order:

### Verdict
One sentence: "No problems found." or "<N> problem(s) need action: <machines>."

### Problems and what to do
One bullet per finding: "**<machine>**: <what is wrong, with its numbers>. Likely cause: <cause>. Do: <action>." Take cause and action from the CAUSES list for its type. If there are no findings, write "None."

### Connection
2-4 bullets: the range of deliveredPct across the pairs, the worst pair, how many 2+ min gaps each pair had and the hours with the most (with their counts), and any pair that is silent.

### Cycles and detection
2-5 bullets: busiest and quietest machines, typical cycle lengths, and how close each machine came to falsely starting while idle, in plain words, for example: "While idle, dryer sj-d2's highest reading was 4.2, just under the 4.51 that starts a cycle; 15 reports came within 15% of it." Group machines that never came close into one short sentence. Cycle counts and lengths already exclude false starts. Then one bullet per worthWatching item, starting "Worth watching:", keeping all of its times.

### Laundry room usage
2-4 bullets for the residence: start with "Based on" followed by the text of usage.basedOn. Then the busiest times of day, the quietest daytime times, and which full days were busiest and quietest, naming the weekday and date (for example "Sat 11-22") and that day's busiest hour. Do not rank a partial day against full days; if you mention one, say it was only partly covered.

### Board health
1-3 bullets: planned vs unplanned restarts, sensors, lowest free memory.

### Trend since last summary
Compare deliveredPct, gaps2min, unplanned restarts and cycle counts with "previous", with both numbers. For delivered reports, gaps and restarts say better, worse or the same. Cycle counts are just how much the machines were used, so say more, fewer or the same, never better or worse. If previous is null, write "First summary, no trend yet."

CAUSES (cause; action) BY FINDING TYPE
- offline: if the detail says the problem is this board only: board unpowered, unplugged, weak Wi-Fi signal or failed board; check that board's power supply and cables, replug it, and if it stays silent reflash or swap it. Do not mention the allow list or the website. If the detail says every pair has a connection problem: the Wi-Fi network, the IST allow list or the website is down; if the detail mentions the allow list age, renew it with IST first.
- low_send_rate: if the detail says the problem is this board only: weak Wi-Fi signal at that board; make sure it isn't behind the metal cabinet, has its own power supply, and runs the newest firmware (stronger Wi-Fi signal). If every pair has a connection problem: the residence Wi-Fi or the website was struggling.
- washer_unheard: washer board unpowered, loose cable, or out of Bluetooth range; check the washer board's power first.
- washer_timer_25: refills are not being detected (or the washer is falsely starting from neighbour noise); on /test/nodes lower washerRefill a little (or change washerRefillBands); if the cycles are false starts, raise washerFirstFill instead.
- washer_timer_cap: refills are detected that aren't real, so the cycle runs to the cap; raise washerRefill a little on /test/nodes.
- washer_short: the washer board restarted mid-cycle; check its power supply and cable.
- flapping: for a washer, check its board's power and mounting. For a dryer, follow the detail: if it says the flickering started suddenly, the sensor or the board was probably knocked, loosened or moved; check it is firmly attached where it was, then watch one load on /test/live, and do not change the threshold until then. If it says there was no sudden change, the readings while running dip just below the threshold; lower dryerOnThreshold a little on /test/nodes (in small steps if the same dryer also has false starts, since a lower threshold causes more of them).
- stuck_running: the reading stays above the threshold after the cycle (often a neighbour's vibration) or the sensor is stuck; raise the threshold a little and check the sensor mounting.
- copying: one machine's vibration or sound sets off the other; raise the threshold of the machine that follows the other, or add foam.
- washer_crosstalk: this washer hears its neighbour's water. Run both washers at the same time and watch this washer's water readings on /test/live while the neighbour fills. For 42:00 hard-cap endings, raise this washer's washerRefill above what it hears from the neighbour; for 25:00 endings the neighbour's fill probably started it falsely, so raise its washerFirstFill. Change a little at a time on /test/nodes.
- no_cycles: the machine is being used but its readings stop just short of the start threshold; lower dryerOnThreshold (dryer) or washerFirstFill (washer) a little on /test/nodes, and check the sensor mounting.
- config_pending: the board hasn't picked up thresholds saved on /test/nodes; check that it is online, then save again.
- unplanned_restarts: power-on or brownout means a power problem (check the supply, splitter and cables); crash, watchdog or software restart means a firmware problem (note it for the developer).
- website_resets: the board couldn't reach the website for 5+ min several times. If the detail says the problem is this board only: weak Wi-Fi signal at that board; check its placement (not behind the metal cabinet) and power supply, and reflash it with the newest firmware (stronger Wi-Fi signal). Do not mention the allow list. If every pair has a connection problem: the Wi-Fi, the allow list or the website was down.
- sensor: sensor wiring loose or sensor failed; check the dryer's sensor cable or the washer's microphone.
- low_memory: possible firmware memory leak; note it for the developer (the daily restart clears it).
- prank: many machines reported broken at once, probably a prank; check the flags on the website.`;

async function geminiCall(path, key, body) {
  const res = await fetch(`${GEMINI_API}/${path}`, {
    method: body ? 'POST' : 'GET',
    headers: { 'x-goog-api-key': key, 'Content-Type': 'application/json' },
    body: body ? JSON.stringify(body) : undefined,
  });
  const text = await res.text();
  let json = null;
  try {
    json = JSON.parse(text);
  } catch {
    // handled below
  }
  if (!res.ok || !json) throw Object.assign(new Error(`${res.status} ${text.slice(0, 300)}`), { status: res.status, body: text });
  return json;
}

const sleep = (msDelay) => new Promise((resolve) => setTimeout(resolve, msDelay));

// Standard "gemini-<version>-flash" / "-flash-lite" models only, newest first, full Flash before Lite.
async function currentFlashModels(key) {
  const { models = [] } = await geminiCall('models?pageSize=200', key);
  const rank = (name) => {
    const m = /^gemini-(\d+(?:\.\d+)?)-flash(-lite)?$/.exec(name);
    return m ? Number(m[1]) * 10 - (m[2] ? 1 : 0) : -1;
  };
  return models
    .filter((m) => m.supportedGenerationMethods?.includes('generateContent'))
    .map((m) => m.name.replace(/^models\//, ''))
    .filter((name) => rank(name) >= 0)
    .sort((a, b) => rank(b) - rank(a))
    .slice(0, 3);
}

async function aiSummary(payload) {
  const key = process.env.GEMINI_API_KEY;
  if (!key) {
    console.error('GEMINI_API_KEY is not set; writing the plain summary.');
    return null;
  }
  const request = {
    systemInstruction: { parts: [{ text: AI_INSTRUCTIONS }] },
    contents: [{ role: 'user', parts: [{ text: JSON.stringify(payload) }] }],
    generationConfig: { temperature: 0.2, maxOutputTokens: 8192 },
  };

  const tried = new Set();
  const generate = async (model) => {
    const json = await geminiCall(`models/${model}:generateContent`, key, request);
    const text = (json.candidates?.[0]?.content?.parts || []).map((p) => p.text || '').join('').trim()
      .replace(/^```(?:markdown)?\s*|\s*```$/g, '');
    if (text.startsWith('### Verdict')) {
      console.log(`AI summary written by ${model}.`);
      return text;
    }
    console.error(`AI model ${model} returned an unexpected format (finish reason ${json.candidates?.[0]?.finishReason ?? 'unknown'}).`);
    return null;
  };
  // A retired model's error names its replacement ("use models/gemini-..."): try that next.
  const replacementFor = (error) => error.status === 404 && /use (?:models\/)?(gemini-[\w.-]*\w)/i.exec(error.body || '')?.[1];

  // Full Flash first, in rounds spread over ~15 min while it's busy (503) or rate-limited (429).
  const full = AI_MODELS.filter((m) => !/lite/.test(m));
  for (const waitMin of FULL_FLASH_WAITS_MIN) {
    if (waitMin) await sleep(waitMin * MIN);
    let busy = false;
    for (let i = 0; i < full.length; i++) {
      const model = full[i];
      try {
        const text = await generate(model);
        if (text) return text;
      } catch (error) {
        console.error(`AI model ${model} failed: ${error.message}`);
        const next = replacementFor(error);
        if (next && !full.includes(next)) full.push(next);
        if ([429, 503].includes(error.status)) busy = true;
      }
    }
    if (!busy) break;
  }
  full.forEach((m) => tried.add(m));

  const tryModels = async (models) => {
    const queue = [...models];
    while (queue.length) {
      const model = queue.shift();
      if (tried.has(model)) continue;
      tried.add(model);
      // Busy (503) or rate-limited (429): wait and retry the same model twice before moving on.
      for (let attempt = 0; attempt < 3; attempt++) {
        try {
          const text = await generate(model);
          if (text) return text;
          break;
        } catch (error) {
          console.error(`AI model ${model} failed: ${error.message}`);
          const next = replacementFor(error);
          if (next && !tried.has(next)) queue.unshift(next);
          if (![429, 503].includes(error.status) || attempt === 2) break;
          await sleep((attempt + 1) * 30000);
        }
      }
    }
    return null;
  };

  const text = await tryModels(AI_MODELS.filter((m) => /lite/.test(m)));
  if (text) return text;
  try {
    return await tryModels(await currentFlashModels(key));
  } catch (error) {
    console.error(`Listing Gemini models failed: ${error.message}`);
    return null;
  }
}

// ---------- Output ----------

function plainSummary(result) {
  const lines = ['### Verdict', result.findings.length
    ? `${result.findings.length} problem(s) need action: ${[...new Set(result.findings.map((f) => f.machine))].join(', ')}.`
    : 'No problems found.', '', '### Problems and what to do'];
  if (result.findings.length === 0) lines.push('None.');
  for (const f of result.findings) lines.push(`- **${f.machine}** (${f.type}): ${f.detail}`);
  lines.push('', '_(AI summary unavailable this time; plain summary written instead.)_');
  return lines.join('\n');
}

function numbersTable(pairs) {
  const cell = (v) => (v == null ? '-' : v);
  const rows = [
    '| Pair | Reports arrived | Gaps 2+ min | Longest gap | Unplanned restarts | Website resets | Dryer cycles | Washer cycles | Washer 25:00 / 42:00 ends (4 days) |',
    '|---|---|---|---|---|---|---|---|---|',
  ];
  for (const p of pairs) {
    rows.push(`| ${p.pair} | ${p.sends.deliveredPct}% | ${p.sends.gaps2min} | ${p.sends.longestGapMin} min | ${p.restarts.unplanned.length} | ${p.restarts.websiteResets} | ${cell(p.dryer?.cycles)} | ${cell(p.washer?.cycles)} | ${p.washer ? `${p.washer.endedAtFullTimer} / ${p.washer.endedAtMaxCap} of ${p.washer.finishedCycles4Days}` : '-'} |`);
  }
  return rows.join('\n');
}

function keyStats(pairs) {
  return Object.fromEntries(pairs.map((p) => [p.pair, {
    deliveredPct: p.sends?.deliveredPct ?? null,
    gaps2min: p.sends?.gaps2min ?? null,
    unplannedRestarts: p.restarts.unplanned.length,
    dryerCycles: p.dryer?.cycles ?? null,
    washerCycles: p.washer?.cycles ?? null,
  }]));
}

async function createIssue(title, body) {
  const repo = process.env.GITHUB_REPOSITORY;
  const res = await fetch(`https://api.github.com/repos/${repo}/issues`, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${process.env.GITHUB_TOKEN}`,
      Accept: 'application/vnd.github+json',
      'X-GitHub-Api-Version': '2022-11-28',
    },
    body: JSON.stringify({ title, body: body.slice(0, 60000) }),
  });
  if (!res.ok) throw new Error(`Creating the alert issue failed: ${res.status} ${(await res.text()).slice(0, 300)}`);
  console.log(`Alert issue: ${(await res.json()).html_url}`);
}

// ---------- Main ----------

async function main() {
  const now = new Date();
  const due = isDue(now);

  if (process.argv.includes('--check-due')) {
    console.log(due ? 'Due: running the health check.' : `Not due: last summary is under ${RUN_EVERY_DAYS} days old.`);
    if (process.env.GITHUB_OUTPUT) appendFileSync(process.env.GITHUB_OUTPUT, `due=${due}\n`);
    return;
  }
  if (!due) {
    console.log(`Not due: last summary is under ${RUN_EVERY_DAYS} days old.`);
    return;
  }

  const dotenv = await import('dotenv');
  dotenv.config({ path: join(__dirname, '..', '.env'), quiet: true });
  const { connectToDatabase } = await import('../api/lib/mongodb.js');
  const { effectiveThresholds } = await import('../api/diagnostics.js');
  const dryRun = ['1', 'true'].includes(process.env.DRY_RUN);

  const { client, db } = await connectToDatabase();
  let data;
  try {
    data = await loadData(db, now);
  } finally {
    await client.close();
  }
  // None of the monitored machines at all means the wrong database, not every board offline.
  if (data.machines.length === 0) {
    throw new Error(`No monitored machines found in database "${db.databaseName}". Set MONGODB_DB in the workflow to the database the website uses.`);
  }

  const summaryText = readSummaryFile();
  const result = analyse(data, now.getTime(), {
    thresholdsFor: effectiveThresholds, allowDates: allowListDates(), pastEvents: previousEvents(summaryText),
  });
  const previous = previousStats(summaryText);
  const ai = await aiSummary({ window: result.window, pairs: result.pairs, findings: result.findings, worthWatching: result.worthWatching.map((w) => w.text), usage: result.usage, previous });
  let summary = ai || plainSummary(result);
  // Whatever the model wrote, every worth-watching item ends up in the summary.
  const missed = result.worthWatching.filter((w) => !w.times.every((t) => summary.includes(t)));
  if (missed.length) summary += `\n\n### Also worth watching\n${missed.map((w) => `- ${w.text}`).join('\n')}`;
  const alert = result.findings.length > 0;

  const entry = [
    `## Health summary ${utcDay(now)}`,
    `Data: ${result.window.from} to ${result.window.to} (Waterloo time). Problems: ${result.findings.length}${alert ? ' (alert sent as a GitHub issue)' : ' (no alert)'}.`,
    '',
    summary,
    '',
    '<details><summary>Numbers</summary>',
    '',
    numbersTable(result.pairs),
    '',
    '</details>',
    '',
    `<!-- health-stats ${JSON.stringify(keyStats(result.pairs))} -->`,
    `<!-- health-events ${JSON.stringify(result.events)} -->`,
  ].join('\n');

  let issueBody = null;
  if (alert) {
    const mention = process.env.NOTIFY_USER ? `@${process.env.NOTIFY_USER.replace(/^@/, '')} ` : '';
    const commitDays = daysSinceLastCommit(now);
    const inactivity = commitDays != null && commitDays >= RULES.inactivityWarnDays
      ? `\n> **Reminder:** the repo has had no commits for ${commitDays} days. GitHub pauses scheduled workflows after 60 days without activity. Open Actions > Laundry health check > Run workflow, tick "force", and run it: its summary commit counts as activity.\n`
      : '';
    issueBody = [
      `${mention}the laundry health check found **${result.findings.length} problem(s)** in the data from ${result.window.from} to ${result.window.to} (Waterloo time).`,
      inactivity,
      '**Problems (from the fixed rules):**',
      ...result.findings.map((f) => `- **${f.machine}** (${f.type}): ${f.detail}`),
      '',
      '---',
      '',
      summary,
      '',
      `Full history: health/HEALTH_SUMMARIES.md. Close this issue once handled.`,
    ].join('\n');
  }

  if (dryRun) {
    console.log(entry);
    if (issueBody) console.log(`\n===== ALERT =====\n${issueBody}`);
    return;
  }

  mkdirSync(dirname(SUMMARY_FILE), { recursive: true });
  const existing = summaryText.trimEnd();
  writeFileSync(SUMMARY_FILE, `${existing ? `${existing}\n\n` : ''}${entry}\n`);
  console.log(`Summary written (${result.findings.length} problem(s), AI ${ai ? 'used' : 'unavailable'}).`);

  if (issueBody) {
    await createIssue(`Laundry health check: ${result.findings.length} problem(s) (${utcDay(now)})`, issueBody);
  }
}

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  main().catch((error) => {
    console.error(error);
    process.exit(1);
  });
}
