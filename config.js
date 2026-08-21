// =============================================================
// CONFIG — edit these values to match your setup, then save.
// This file is loaded by both overlay.html and pokedex.html.
// =============================================================

window.STREAM_CONFIG = {
  // ---- Streamer.bot WebSocket Server ----
  // Defaults match Streamer.bot's out-of-the-box settings.
  // Open Streamer.bot → Servers/Clients → WebSocket Server to confirm.
  streamerbotHost: '127.0.0.1',
  streamerbotPort: 8080,
  streamerbotEndpoint: '/',
  streamerbotPassword: '',         // leave '' if you didn't set one

  // ---- Custom Event name ----
  // In Streamer.bot, create an action triggered by "Kick → Sub Gift"
  // and add a sub-action "Custom: Trigger Custom Event" with this name.
  // The action should pass two arguments: user (gifter name) and count (qty).
  customEventName: 'pokepack',

  // Native Kick events are also broadcast by Streamer.bot for real (non-test) gift subs.
  // Keep this OFF — the Raw.Action path (via your pokepack action) already catches every
  // gift, so enabling this would double-count credits on real subs.
  listenNativeKickGifts: false,

  // ---- Shiny odds — 1 in N ----
  // ⚠ FRIDAY SHINY SPECIAL (2026-08-01) — temporarily bumped from 100 → 5
  // for the boosted-odds stream. REVERT to 100 after Friday's stream ends.
  shinyOdds: 5,

  // ---- Legendary rarity weight (vs regular cards = 1.0) ----
  // The 5 Gen 1 legendaries (Articuno, Zapdos, Moltres, Mewtwo, Mew) are
  // weighted lower so they feel like a chase pull. No-dupes means viewers
  // WILL still get all 5 eventually — just less often early on.
  //   0.1   = 10× rarer than regulars (recommended starting point)
  //   0.05  = 20× rarer
  //   0.02  = 50× rarer (shock-value moments)
  legendaryWeight: 0.1,

  // ---- Firebase Realtime Database ----
  // Required if you want viewers to see their own dex on pokedex.html.
  // Leave blank to run with localStorage-only (overlay still works,
  // but viewers can't access their collection page).
  //
  // Get this URL from: Firebase Console → Realtime Database → Data tab
  // Format: https://YOUR-PROJECT-default-rtdb.firebaseio.com
  // See README for setup steps + security rules.
  firebaseUrl: 'https://pokemon-pack-overlay-default-rtdb.europe-west1.firebasedatabase.app',

  // ---- Pack economy ----
  // How many gifted subs a viewer must accumulate to earn one pack.
  // Partial credits persist across sessions per viewer.
  giftsPerPack: 2,

  // Cards per pack (once the viewer earns a pack).
  cardsPerPack: 1,

  // ---- Animation timing (ms) ----
  animMs:   10000,   // total pack opening (~10s as requested)
  lingerMs:  4000,   // how long card sits on screen after reveal

  // ---- Card back image (optional) ----
  // Leave blank to use the built-in CSS recreation of the classic TCG back
  // (blue swirl + Pokéball + mirrored POKÉMON wordmarks).
  // To use your own back art, paste a direct image URL here, e.g. an .png
  // you've uploaded to your own GitHub repo. NOTE: hosting Nintendo/Pokémon-
  // licensed artwork on public sites can attract takedown notices — that's
  // your call.
  cardBackImageUrl: 'https://raw.githubusercontent.com/amateurgamer18/pokemon-pack-overlay/main/backcard.png',

  // ---- Production gate ----
  // The overlay URL is public (GitHub Pages). To stop random viewers from
  // loading it and polluting the shared Firebase state (auto-spawns, debug
  // actions), the overlay only does "active" work when its URL contains
  // ?live=<this token>. Use a random hard-to-guess string here.
  //
  // OBS browser source URL becomes:
  //   https://amateurgamer18.github.io/pokemon-pack-overlay/overlay.html?live=YOUR_TOKEN
  //
  // Anyone loading just overlay.html (no token) gets a passive page — no
  // spawn scheduling, no debug panel, no Firebase polling.
  //
  // CHANGE THIS to a random string of your own (~12+ chars). Don't share it.
  productionToken: '7K9pN3xQrM8vWqZ2',

  // ---- Wild Pokémon spawn system ----
  // 3 random auto-spawns per stream. Timing is fully random within ranges
  // so viewers can't predict drops. One within the first hour, the other two
  // spread across the rest of the stream. Broadcaster can force extra spawns
  // beyond the cap with !spawn.
  wildSpawn: {
    enabled: true,
    firstSpawnMinMs:  5 * 60 * 1000,   // earliest first spawn — 5 min after overlay loads
    firstSpawnMaxMs: 60 * 60 * 1000,   // latest first spawn   — within the first hour
    intervalMinMs:  180 * 60 * 1000,   // minimum gap between subsequent auto-spawns — 3 hr
    intervalMaxMs:  300 * 60 * 1000,   // maximum gap between subsequent auto-spawns — 5 hr
    timeoutMs:        5 * 60 * 1000,   // viewers get 5 min to catch before Pokémon flees
    maxPerSession: 2,                  // auto-spawn cap per stream — one in first hour, one later (manual !spawn bypasses)
    catchPercent: 90,                  // also lives in streamerbot-pokecatch.cs (kept here for reference)
    // Spawn rarity weighting — legendaries appear less often than common Pokémon.
    // 0.05 = legendaries are 20× rarer than commons (HALF the weight of pack legendaries,
    // which use 0.1 at the config root). This makes wild legendaries twice as rare
    // as pack legendaries — gifters who pay have meaningfully better odds.
    // Lower this for even rarer legendary wild spawns, raise it for more common.
    legendaryWeight: 0.05,
    // OG-style catch sound. Plays the moment the pokéball animation starts.
    // Relative path — file must live next to overlay.html in your GitHub repo
    // (same approach as legendaryFanfareUrl above). Avoids CORS issues.
    // Leave blank to disable. Sound respects cfg.soundsEnabled / cfg.soundVolume.
    catchSoundUrl: 'pokemon-catch.mp3',
    // Wild encounter music — loops while the Pokémon is on screen, stops the
    // moment ANY viewer types !pokecatch (regardless of catch/miss). Volume
    // respects cfg.soundVolume; we scale it down further (see below) so the
    // music sits under your voice. Leave blank to disable.
    spawnMusicUrl: 'wild-spawn-music.mp3',
    // How much quieter the spawn music is relative to cfg.soundVolume.
    // 0.5 = half as loud as other SFX. Tune if too loud / too quiet.
    spawnMusicVolumeScale: 0.5,
  },

  // ---- Sound effects ----
  // soundsEnabled        — master on/off (or add ?mute=1 to the URL to silence)
  // soundVolume          — 0.0 (silent) to 1.0 (full). Tune so SFX sit
  //                        comfortably under your stream voice.
  // legendaryFanfareUrl  — relative path or full URL to your fanfare MP3.
  //                        Pack tear, regular reveal, and shiny reveal are
  //                        generated procedurally — no files needed for those.
  soundsEnabled: true,
  soundVolume: 0.5,
  legendaryFanfareUrl: 'legendary-fanfare.mp3',
};
