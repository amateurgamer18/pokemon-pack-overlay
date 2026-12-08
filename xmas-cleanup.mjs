#!/usr/bin/env node
/* =============================================================================
 * Christmas event cleanup — run ONCE after the event ends (Jan 1 2027).
 * =============================================================================
 *
 * What it does:
 *   1. Reads every entry under /christmas_credits/
 *   2. For each viewer with 1–4 leftover Christmas credits (didn't hit the
 *      5-threshold for a final card), adds that amount to their regular
 *      /credits/<user> so no one loses value when the event ends.
 *   3. Deletes the whole /christmas_credits/ node.
 *   4. Leaves /christmas_collection/ intact — those are permanent collectibles
 *      viewers earned and should keep forever.
 *
 * Safety:
 *   - Dry-run by default. Pass --commit to actually write.
 *   - Prints a per-viewer summary of what will change.
 *   - Won't touch viewers whose xmas credits are 0.
 *
 * Usage (run from streaming/ directory):
 *   node scripts/xmas-cleanup.mjs           # dry run — shows what WOULD happen
 *   node scripts/xmas-cleanup.mjs --commit  # apply the changes
 *
 * Notes:
 *   - Uses the unauthenticated Firebase REST endpoints the overlay already uses.
 *     Firebase rules must allow read + write on /christmas_credits/* and
 *     /credits/* from your current IP. If you've locked these to broadcaster-
 *     only auth, add the auth=<token> query param or swap for the admin SDK.
 * =============================================================================
 */

const FIREBASE =
  'https://pokemon-pack-overlay-default-rtdb.europe-west1.firebasedatabase.app';

const COMMIT = process.argv.includes('--commit');
const label = COMMIT ? '[COMMIT]' : '[DRY RUN]';

async function getJson(path) {
  const r = await fetch(FIREBASE + path);
  if (!r.ok) throw new Error(`GET ${path} → ${r.status}`);
  const text = await r.text();
  if (!text || text === 'null') return null;
  return JSON.parse(text);
}

async function patch(path, body) {
  const r = await fetch(FIREBASE + path, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });
  if (!r.ok) throw new Error(`PATCH ${path} → ${r.status}`);
}

async function del(path) {
  const r = await fetch(FIREBASE + path, { method: 'DELETE' });
  if (!r.ok) throw new Error(`DELETE ${path} → ${r.status}`);
}

async function main() {
  console.log(`${label} Christmas event cleanup starting…`);
  const xmasCredits = (await getJson('/christmas_credits.json')) || {};
  const regCredits  = (await getJson('/credits.json')) || {};

  const entries = Object.entries(xmasCredits).filter(([_, v]) => typeof v === 'number' && v > 0);
  if (entries.length === 0) {
    console.log(`${label} Nothing to migrate — no viewers have leftover Christmas credits.`);
  } else {
    console.log(`${label} ${entries.length} viewer${entries.length === 1 ? '' : 's'} with leftover Christmas credits to migrate:`);
    console.log('');
    console.log(`  ${'user'.padEnd(22)}  xmas → regular (was → new)`);
    console.log(`  ${'-'.repeat(22)}  --------------------------`);
    for (const [userKey, xmasAmount] of entries) {
      const currentReg = typeof regCredits[userKey] === 'number' ? regCredits[userKey] : 0;
      const newReg = currentReg + xmasAmount;
      console.log(`  ${userKey.padEnd(22)}  ${String(xmasAmount).padStart(2)} → +${xmasAmount}  (${currentReg} → ${newReg})`);
      if (COMMIT) {
        await patch('/credits.json', { [userKey]: newReg });
      }
    }
    console.log('');
  }

  // Delete the whole christmas_credits node so a fresh event next year starts clean
  console.log(`${label} Deleting /christmas_credits (preserves /christmas_collection).`);
  if (COMMIT) {
    await del('/christmas_credits.json');
  }

  if (!COMMIT) {
    console.log('');
    console.log('(Dry run complete — re-run with --commit to apply.)');
  } else {
    console.log('');
    console.log('✓ Cleanup committed. Christmas event wrap-up done.');
  }
}

main().catch(err => {
  console.error('[xmas-cleanup] failed:', err);
  process.exit(1);
});
