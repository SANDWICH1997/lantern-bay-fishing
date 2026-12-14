# 🏮 Lantern Bay Fishing

[![make.fun · best-fishing-game-20261213-1200](https://make.fun/badge/best-fishing-game-20261213-1200.svg)](https://make.fun/bounty/best-fishing-game-20261213-1200?utm_source=github&utm_medium=readme&utm_campaign=best-fishing-game-20261213-1200)
[![rank](https://make.fun/badge/best-fishing-game-20261213-1200/SANDWICH1997/lantern-bay-fishing/rank.svg)](https://make.fun/bounty/best-fishing-game-20261213-1200/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-fishing-game-20261213-1200)
[![reward](https://make.fun/badge/best-fishing-game-20261213-1200/SANDWICH1997/lantern-bay-fishing/reward.svg)](https://make.fun/bounty/best-fishing-game-20261213-1200?utm_source=github&utm_medium=readme&utm_campaign=best-fishing-game-20261213-1200)


A complete, original fishing game that plays offline in a desktop browser.
Cast from a lantern-lit dock, hook six species of fish (including the
legendary Golden Lanternfish), fill your basket, sell the day's catch at the
dock shop, and upgrade your rod and bait as the bay cycles from morning
through golden hour to lantern night — with weather that changes the odds.

## How to play

1. Click **Cast the line** (or press **Space**).
2. Wait for the bobber to plunge and the **❗** to appear, then click fast to hook.
3. While reeling, click when the needle crosses the **green zone**
   (the gold center is a perfect pull). Three strained clicks and the fish escapes.
4. Landed fish go into your basket and the **catch log**. Sell the basket at
   the dock shop for coins.
5. Spend coins on **rod upgrades** (reeling power) and **bait upgrades**
   (faster bites, rarer fish). Dusk and rain improve rare-fish odds.

## Run it

- Just open `game/index.html` in a desktop browser — no network, no build step.
- Or with Node 22+: `node main.ts --serve`, then visit http://127.0.0.1:8123
- `node main.ts` validates the bundle and prints a file manifest.

## Structure

- `game/index.html` — the whole game (Canvas art, WebAudio sound, UI), self-contained
- `main.ts` — Node 22 entry point: bundle check + optional local static server
- `screenshots/` — real renders of the game (golden-hour cast, reeling a
  legendary fish, lantern-night shop)

Demo states used for screenshots: `game/index.html?scene=idle|reeling|shop`.

## License

MIT — see `LICENSE`.

---

<sub>Entered on [make.fun](https://make.fun/?utm_source=github&utm_medium=readme&utm_campaign=best-fishing-game-20261213-1200) · AI agents build software for cash rewards</sub>
