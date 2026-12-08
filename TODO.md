# Pokémon Pack Stream — Roadmap & Ideas

A running list of stream gimmicks and features. Anything checked is shipped.

## ✅ SHIPPED features

- [x] **Pack opening overlay** — regular / shiny / legendary / shiny-legendary tiers, procedural sounds + recorded legendary fanfare, 2-gifts-per-pack economy with carry-over credits, no-duplicates, 10s animation
- [x] **Pokédex page** — collection grid, type breakdown, recent pulls strip, achievements, top-10 leaderboard, hall of fame for completers, evolution chain in modal, streak counter, A/B testable sidebar layout
- [x] **Trainer level system** — XP per pull, level + title shown on dex, retroactive across all pulls
- [x] **Dual-dex (2026-05-13)** — each Pokémon has standard + shiny slots, 302 total / 151 unique prize, variant tabs on dex, XP stacks per variant, "Shiny Dex Complete" + "Living Pokédex" achievements
- [x] **Case-insensitive usernames** — lowercase Firebase keys, original casing preserved as `_meta.displayName`
- [x] **`!dex` command** (Botrix) — viewers get a direct link to their pokédex page
- [x] **`!givepack <user> [count]`** (broadcaster-only) — banks packs for any viewer
- [x] **`!redeempack`** — viewer opens one of their banked packs live on stream
- [x] **`!packs`** — viewer checks their banked count
- [x] **`!rank [@user]`** — full stat line: rank, level, title, count, shinies, legendaries, XP
- [x] **Wild Pokémon spawn system** — 2 random auto-spawns per stream (one in first hour, one later), broadcaster `!spawn` to force more, viewers race to `!pokecatch` (90% catch rate, 30% for legendaries, no per-user attempt limit), 5-min timeout
- [x] **OG-style catch animation** — 3D pokéball flies in, opens with white capture beam, Pokémon spirals in, ball drops and wiggles ×3, gold halo confirms, OG capture sound plays
- [x] **Suspense reveal** — chat sees "@X threw a pokéball at <Name>! Will it catch?!" first; the "🎉 CAUGHT IT!" reveal arrives 8 seconds later via the Catch Reveal action so it syncs with the overlay celebration
- [x] **Source badge on dex** — 📦 packed vs 🌿 caught, so viewers can see how they got each Pokémon
- [x] **Timed chat message** — promotional banner every 10-15 min explaining the system to new viewers
- [x] **Custom domain (2026-05-19)** — `amateurgamer.live` on Cloudflare DNS, GitHub Pages HTTPS. `!dex` links now use the custom domain.
- [x] **Kick OAuth via Cloudflare Worker (2026-05-19)** — full PKCE flow at `amateurgamer.live/auth/*`. Powers logged-in team editing on the pokédex.
- [x] **Team picker UI (2026-05-19)** — 6-slot team selector on pokédex, edit-mode gated to authenticated owner. Firebase `/teams/` locked to service-account writes via Worker.
- [x] **Rigged-pack mechanic (2026-06-18)** — broadcaster writes `/forced_pack/<userkey>` with `{id, shiny}`. Next `!redeempack` from that viewer uses the rigged card, plays normal animation, auto-clears the node. Built for the Macmillan charity shiny Charizard reveal.
- [x] **jsDelivr CDN swap for sprites (2026-07-08)** — swapped `raw.githubusercontent.com` (per-IP throttled, silently 429s during busy streams) to `cdn.jsdelivr.net`. Fixes random broken sprite images during pack opens and wild spawns.
- [x] **Pity system (2026-07-08)** — hidden shiny guarantee. Every viewer's pack pulls since their last shiny tracked in `/pity/<userkey>`. When counter would hit 15 on next pull, force shiny. Fully hidden from viewers — no UI, no chat announcement. Prevents "62 packs no shiny" streaks (looking at you, gt54). Base 1% roll rate unchanged; effective rate is ~1 in 44 organically → ~1 in 13 with pity active.
- [x] **`!credits [@user]` command (2026-07-09)** — viewer checks their own or someone else's credits + banked packs. Educational fallback message when at 0. 30s per-sender cooldown.
- [x] **Completion break bug fix (2026-07-09)** — previously, hitting 151 unique mid-pack-train (e.g. big kicks drop) discarded remaining queued packs silently. JD lost 8 packs from a 10K kicks drop before this was caught. Fix lets celebration play, then packs continue opening as shinies.
- [x] **Team battles + healing system — FULL LAUNCH (2026-07-31)** — 8-item build shipped in one release. Battle engine (Gen 1 mechanics, modern type chart, voluntary switching), moveset UI on pokédex with priority ordering + pending-move approval on level-up, battle overlay `battle.html` with side-by-side sprites/HP bars/status/KO animations + battle theme + victory jingle, XP + level-ups + battle result writeback, battle leaderboard on pokédex + `!battlerank`, healing system (HP/status persist between battles; 30 min natural / proportional Pokémon Center; wounded auto-move to Center section), chat commands `!battle @user` / `!accept @user` / `!decline` / `!battlerank`. Battle queue prevents overlapping battles. Manual mode (`!move`/`!battlemode`) deferred as post-launch polish.
- [x] **Battle bugfix + polish pass (2026-08-01)** — mutual `!accept` race guard (both viewers challenging each other and both accepting no longer queues duplicate battles), Center-completion HP mismatch fix (validator now treats `centerUntil <= now` as fully healed, pokedex lazy-writes cleanup to Firebase so stale wounded state stops accumulating), trainer name pokéball pills above each Pokémon in the arena so mid-stream viewers know who's fighting, duplicate word fix in status dialog ("Charizard was was frozen!" → "Charizard was frozen!").
- [x] **Christmas Event 2026 — FULL LAUNCH (2026-12-08)** — event runs Dec 8 2026 → Jan 1 2027. Full parallel economy on top of regular packs: every gift sub (or 500 kicks) earns 1 regular credit AND 1 Christmas credit simultaneously. 5 Christmas credits → 1 Christmas card. 14-card holiday roster shipped: 11 regulars (Bulbasaur, Charmander, Squirtle, Santa Pikachu, Festive Pikachu, Ash & Pikachu, Eevee, Jigglypuff, Snorlax, Meowth, Gengar), Charizard as the chase (0.7 weight), + 2 illustration rares "A Pokémon Christmas" and "Winter Wonderland" (0.6 weight each, Pokémon-TCG-style full-bleed art with silver foil border + rainbow holo sheen). Each regular Christmas card uses festive artwork from an Etsy bundle, framed with an evergreen pine-garland wreath SVG border carrying red berries + twinkling fairy lights + a red bow + hanging gold bauble + thin green outer accent. Cinematic intro before every Christmas pack: screen dims, ambient snowfall drifts, a tilted "🎁 A CHRISTMAS CARD! FOR @viewer 🎁" banner slides down with procedural jingle-bells sting, then a gift-wrap-styled pack (red+white candy-cane stripes, gold cross ribbon, red bow) flies in, rips open to a snowflake burst, and reveals the wreathed card. Composite backdrop art appears behind the whole scene at low opacity. Overflow logic — viewers who complete all 14 cards see each subsequent Christmas-credit threshold hit roll into +1 regular pack credit instead, so completers keep gaining value. Pokédex gained a 🎄 Christmas tab with its own 14-card progress grid (owned shows real art, missing shows grey silhouette with `?`), hero banner using the composite bundle art + progress bar + status line, auto-hidden outside the event window (unless `?xmasdebug=1`). New `!xmas [@user]` chat command — progress check in chat (3 reply shapes: zero state w/ educational line, mid-progress w/ `X/14 · N/5 toward next · ~Y more subs to finish`, completion w/ overflow explainer), 30s per-sender cooldown, event-window gated. Firebase rules extended with `/christmas_credits` + `/christmas_collection` nodes (same patterns as `/credits` + `/collections`). Jan 1 2027 cleanup script at `scripts/xmas-cleanup.mjs` migrates any leftover Christmas credits to regular credits (dry-run by default, `--commit` to apply), leaves `/christmas_collection` intact as permanent collectibles.

## ⚔ Battles — post-launch backlog

Everything we said "we'll come back to this" during the 2026-07-31 launch push.

**Mechanics we deferred:**

- [ ] **Option B — engine respects stored HP** — Pokémon actually enter battle at their damaged HP instead of full. Currently the ≥90% validator threshold is the only teeth the healing loop has. This makes healing a real strategic decision instead of a formality. Medium build (~4-6 hrs, touches battle-engine.js send-in logic + writeback).
- [ ] **`!learn` / `!forget` chat commands** — currently move learning is UI-only (pending-move banner in the pokedex Moves modal). Chat-command equivalents so viewers can manage movesets without leaving stream.
- [ ] **Confusion status in engine** — declared but never wired into battle-engine.js. Third-person messaging already handled in dialog.
- [ ] **Complex move effects** — Substitute, Bide, Counter, Rest, Metronome, multi-turn moves (Fly, Dig, Solar Beam, Hyper Beam recharge). Currently these fall back to plain damage or no-op.
- [ ] **Legendary balance pass** — PokeAPI current stats used at launch; some legendaries (Mewtwo, Alakazam) may be undertuned vs their Gen 1 canonical stats. Hand-adjust top 10-15 outliers if real-battle data shows problems.
- [ ] **Gym battles / Phase 2** — themed challenger events with pack/TM/badge prizes. Design notes in `team_battle_design.md`.

**Overlay polish (all deferred at launch):**

- [ ] **Attack particle effects** — fire blast flames, thunder crackle, water spray, leaf whirl, etc. Type-themed particle bursts on move impact.
- [ ] **Screen shake on crits** — additional weight for critical hits beyond the standard hit-flash.
- [ ] **Legendary send-out fanfare** — dedicated audio + visual for when a legendary hits the field.
- [ ] **Status-specific visual flair** — poison purple pulse, burn orange tint, paralysis yellow crackle overlaid on the affected sprite.

**Infra debt:**

- [ ] **BASE_HP array parity check** — verify the C# validator's hardcoded BASE_HP array matches battle-data.js. Flagged mid-launch as possible cause of "healed on dex, wounded on validator" but never verified after we found the actual bug (Center completion writeback). Worth a 15-min diff pass while it's still fresh.
- [ ] **Kick webhooks → Cloudflare Worker migration** — comes up every Streamer.bot outage (July 9, July 31). Would let the pack economy survive when auth.streamer.bot is down. Bigger build (~6-10 hrs) but pays for itself the next outage.

## Stream-side mini-games (no code, just announce on stream)

- [ ] **Pull of the night** — end-of-stream giveaway for whoever pulled the rarest Pokémon that night
- [ ] **Type challenges** — "Fire Day! Anyone who pulls a Fire-type today gets a sub-gift from me back to them next week"
- [ ] **First-to-X races** — "First viewer to hit 50/151 wins X"
- [ ] **Lucky pull predictions** — before a gift sub, viewer in chat predicts what Pokémon will pull → if right, they get a reward
- [ ] **Themed days** — "Legendary hunt night" with bonus odds (flip `legendaryWeight` in `config.js` to e.g. 0.5 for that stream)

## Easy features to build (1–2 hours each)

- [ ] **`!compare USERNAME` command** — Botrix-driven comparison between two viewers' collections
- [ ] **Daily login bonus** — first chat message each stream day = 1 free pack credit for that viewer
- [ ] **Featured viewer of the week** — auto-pick top puller from last 7 days, surface their dex on stream

## 🔥 Big feature — Team battles with Pokémon levelling (~15-25 hrs)

**Concept:** Viewers pick a team of up to 6 from their collection. `!battle @user` pits two teams against each other; type matchups + Pokémon levels decide the outcome. Each participating Pokémon gains XP and levels up individually, alongside the trainer's overall level.

**Data model extensions:**
- Each `/collections/<user>/<slot>` entry gains `level`, `xp`, `wins`, `losses` fields. Starting Lv 5 on catch/pull.
- New `/teams/<user>` = array of up to 6 slot keys.
- New `/active_battle` = current battle state (one at a time).

**Mechanics:**
- `!battle @user` → 60s window for `!accept @user`
- Auto-simulated battle (turn-by-turn would drag on chat); ~30-45s overlay animation
- Type chart (simplified single-type) + level-scaled damage
- Higher level = more damage but type advantage is the bigger lever (upsets matter)
- KO'd Pokémon "rests" 30 min before usable again — team depth matters
- Per-viewer battle cooldown ~15 min

**XP rewards per battle:**
- All participating Pokémon get base XP
- KO'ing an opponent = bonus XP
- Winning team's Pokémon get a multiplier
- Trainer XP also awarded

**Build order if/when picked up:**
1. Add level/xp fields to collection entries (passive, no UI) — every new entry starts Lv 5
2. Team picker UI on pokédex
3. `!battle` chat command with text-only output (no overlay)
4. Battle overlay animation on top
5. XP awards + level-up notifications + cooldowns

See conversation memory `team_battle_design.md` for the full design notes.

## Future generations

- [ ] **Gen 2 rollout** — 100 more Pokémon, adds Dark + Steel types, existing XP and collections carry forward
- [ ] **Gen 3 rollout** — 135 more Pokémon, expands the dex further

## Trading

- [ ] **Trading system** — viewers swap Pokémon. With dual-dex it's more feasible (both variants are collectibles). Rules TBD (same-rarity swaps? cooldowns? prevent stripping accounts?)
- [ ] **Trade-up mechanic** — viewer trades 5 caught Pokémon for a guaranteed shiny/legendary attempt

## Tuning ideas (no new features, just config changes)

- [ ] Tune `shinyOdds` (currently 1/100) once we have real pull data
- [ ] Tune `legendaryWeight` (currently 0.1 = 10× rarer)
- [ ] Tune `wildSpawn.catchPercent` if 90% feels too easy in practice
- [ ] Tune `wildSpawn.timeoutMs` if 5 min is too long/short
- [ ] Adjust XP curve constants if Champion is too easy or too hard to reach

## Parked ideas — maybe later

- [ ] **Pokéball shop** — viewers buy Great / Ultra / Master Balls to boost wild catch rate. Suggested on stream 2026-05-19. Held off because the currency question is unsettled (Kicks already convert to packs; adding another spend path complicates the economy). Worth revisiting once battles are running and we see what viewers want to spend on. Likely design: `/balls/<userkey>` Firebase inventory, `!buyball` / `!balls` / `!pokecatch <type>` commands, failed attempts still burn the ball for real stakes. ~4-6 hr build.
- [ ] **Battle-only evolution** — Suggested on stream 2026-05-19. Conflicts with the dex's "151 unique" model (every evolution is already a separate card in packs), so dex-side evolution doesn't make sense. ONLY interesting path: when in battle, a Pokémon above Lv X fights AS its evolved form (Charmander → Charizard) with evolved stats, but stays as Charmander on the dex. Cosmetic on the collection, mechanical in combat. Pre-req: battles must exist. ~3-5 hr build on top of battles. Chat ELI5 reply for now: "Every evolution is already in packs — pull Charmander, Charmeleon, or Charizard directly. Battle-evolution is something I'm thinking about for after battles ship."

## Polish that might come up

- [ ] Private repo via Cloudflare Pages (if code-hiding becomes worth it)
- [ ] Discord role sync — viewer hits level threshold → Discord role auto-assigned
- [ ] Mobile-optimised pokédex view (already responsive but could be tightened)
- [ ] Animated sprite hover in modal (Showdown GIFs work at modal art size)
- [ ] Pokémon character avatar builder (paused — needs auth model first; chat-driven `!avatar` command is the way)
- [ ] Audit log node (`/audit_log/`) for `!givepack` actions so we can see which broadcaster credit went where
- [ ] Make !redeempack cooldown configurable per stream (currently 4s hard-coded)
- [ ] Pokémon Showdown / higher-res sprites option (currently using PokeAPI showdown mirror — fine but pixelated)
