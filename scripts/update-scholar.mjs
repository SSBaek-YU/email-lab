// Fetch Google Scholar citation metrics and write them to src/data/scholar.json.
// Run by the "Update Scholar Stats" GitHub Action on a weekly schedule (or
// manually). No API key or third-party service required — the public profile
// page is fetched and its metrics table is parsed directly.
//
//   node scripts/update-scholar.mjs
//
// Google may serve a CAPTCHA to datacenter IPs (GitHub Actions runners). That
// is expected and transient, so a blocked fetch is NOT treated as an error:
// the script leaves scholar.json untouched, emits a workflow warning and exits
// 0, letting the next weekly run pick the update up.
import fs from 'node:fs';
import path from 'node:path';

const AUTHOR_ID = 'JarDiqkAAAAJ'; // Prof. Sang-Soo Baek
const AUTHOR_NAME = 'Baek'; // sanity check that we parsed the right profile

// Same profile, different frontends — if one host rate-limits, try the next.
const HOSTS = ['scholar.google.com', 'scholar.google.co.kr'];

const HEADERS = {
  'User-Agent':
    'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 ' +
    '(KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36',
  'Accept-Language': 'en-US,en;q=0.9',
  Accept: 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8',
};

const outPath = path.join(process.cwd(), 'src/data/scholar.json');

/** Log a message that GitHub Actions surfaces as a (non-failing) warning. */
function warn(msg) {
  console.log(`::warning::${msg}`);
}

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

/** Fetch the profile page, retrying across hosts with a short backoff. */
async function fetchProfile() {
  for (let attempt = 0; attempt < HOSTS.length * 2; attempt++) {
    const host = HOSTS[attempt % HOSTS.length];
    const url = `https://${host}/citations?user=${AUTHOR_ID}&hl=en`;
    try {
      const res = await fetch(url, { headers: HEADERS, redirect: 'follow' });
      if (res.ok) {
        const html = await res.text();
        if (/id="?gs_captcha|unusual traffic|not a robot/i.test(html)) {
          warn(`${host} served a CAPTCHA instead of the profile.`);
        } else {
          return html;
        }
      } else {
        warn(`${host} responded with HTTP ${res.status}.`);
      }
    } catch (err) {
      warn(`${host} request failed: ${err.message}`);
    }
    if (attempt < HOSTS.length * 2 - 1) await sleep(3000 * (attempt + 1));
  }
  return null;
}

/**
 * The metrics table renders six <td class="gsc_rsb_std"> cells, in order:
 * citations(all, since), h-index(all, since), i10-index(all, since).
 */
function parseMetrics(html) {
  const nums = [...html.matchAll(/<td class="gsc_rsb_std">(\d+)<\/td>/g)].map((m) =>
    Number(m[1]),
  );
  if (nums.length < 6) {
    warn(`expected 6 metric cells, found ${nums.length} — page layout may have changed.`);
    return null;
  }
  const [totalCitations, citationsSince, hIndex, hIndexSince, i10Index, i10IndexSince] = nums;
  return { totalCitations, citationsSince, hIndex, hIndexSince, i10Index, i10IndexSince };
}

/** Reject implausible values so a partial/garbled page never overwrites good data. */
function isSane(next, prev) {
  const checks = [
    [next.totalCitations >= next.citationsSince, 'citations(all) < citations(since)'],
    [next.hIndex >= next.hIndexSince, 'h-index(all) < h-index(since)'],
    [next.i10Index >= next.i10IndexSince, 'i10-index(all) < i10-index(since)'],
    [next.hIndex > 0 && next.hIndex <= next.totalCitations, 'h-index out of range'],
    // Metrics only ever grow; a large drop means we parsed the wrong thing.
    [
      !prev?.totalCitations || next.totalCitations >= prev.totalCitations * 0.9,
      `citations dropped sharply (${prev?.totalCitations} -> ${next.totalCitations})`,
    ],
  ];
  const failed = checks.find(([ok]) => !ok);
  if (failed) {
    warn(`sanity check failed: ${failed[1]}`);
    return false;
  }
  return true;
}

const html = await fetchProfile();
if (!html) {
  warn('Could not fetch Google Scholar; leaving scholar.json unchanged.');
  process.exit(0);
}

if (!html.includes(AUTHOR_NAME)) {
  warn(`fetched page does not mention "${AUTHOR_NAME}"; leaving scholar.json unchanged.`);
  process.exit(0);
}

const metrics = parseMetrics(html);
if (!metrics) {
  warn('Could not parse metrics; leaving scholar.json unchanged.');
  process.exit(0);
}

const prev = fs.existsSync(outPath) ? JSON.parse(fs.readFileSync(outPath, 'utf8')) : null;
if (!isSane(metrics, prev)) {
  warn('Parsed values look wrong; leaving scholar.json unchanged.');
  process.exit(0);
}

const stats = {
  ...metrics,
  updatedAt: new Date().toISOString().slice(0, 10),
};

fs.writeFileSync(outPath, JSON.stringify(stats, null, 2) + '\n');
console.log('Updated src/data/scholar.json:', stats);
