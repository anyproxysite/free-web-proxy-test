# Free web proxy test

A monthly, repeatable test of free browser-based web proxies: the same 10 websites, opened through each proxy's own address box, same browser, same day, same wait. Screenshots for every cell are in [`results/`](results/) (latest: [`results/2026-11-27-rerun/`](results/2026-11-27-rerun/)).

Run by [AnyProxy](https://anyproxy.site). AnyProxy is one of the proxies tested, so the method, raw data and every screenshot are published here for anyone to check or re-run.

## Latest results: November 2026 (re-run 27 Nov 2026)

| Proxy | Stack Overflow | LeetCode | Infinite Craft | NixOS Wiki | 4chan | Wikipedia | BBC News | Reddit | YouTube video | ChatGPT | Loaded |
|---|---|---|---|---|---|---|---|---|---|---|---|
| [AnyProxy](https://anyproxy.site) | ✓ ¹ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | **10 / 10** |
| CroxyProxy | ✗ | ✗ | ✗ | ✗ | ✗ | ✓ | ✓ | ✗ | ◐ ² | ✓ | 3 / 10 |
| BlockAway | ✗ | ✗ | ✗ | ✗ | ✗ | ✓ | ✓ | ✗ | ◐ ² | ✓ | 3 / 10 |
| Proxyium | ✗ | ✗ | ✗ | ✗ | ✗ | ✓ | ✓ | ✗ | ◐ ² | ✓ | 3 / 10 |
| 4everproxy | ✗ | ◐ ³ | ◐ ³ | ✗ | ✗ | ✓ | ✓ | ✗ | ✗ | ✓ | 3 / 10 |
| ProxySite | ✗ | ✗ | ✗ | ✗ | ✗ | ✓ | ✓ | ✗ | ✗ | ✓ | 3 / 10 |
| Hide.me proxy | ✗ | ✗ | ✗ | ✗ | ✗ | ✓ | ✗ | ✗ | ✗ | ✓ | 2 / 10 |

✓ the real page loaded · ◐ partly loaded · ✗ did not load. "Loaded" counts ✓ only.

1. Re-run of all seven proxies on all ten sites, fresh browser profiles, same 40-second rule. In the first November run ([26 Nov, `results/2026-11/`](results/2026-11/)) AnyProxy missed Stack Overflow: it picked its Singapore region, Stack Exchange blocks that server's own address, so AnyProxy has to take another route, and the page was still on the loading screen at 40 seconds (AnyProxy 9 / 10). In the re-run it loaded within the wait. Every other proxy scored the same as on 26 Nov.
2. YouTube page loaded but the video did not play (black player or consent dialog).
3. Page frame loaded; the main content (problem list / game items) stayed empty.

What the failures looked like:
- **CroxyProxy, BlockAway, Proxyium** (same engine): on Cloudflare-protected sites, "Performing security verification" then "Unable to connect to the website". Reddit: "You've been blocked by network security".
- **4everproxy:** Cloudflare "Checking if the site connection is secure…" on 4chan; blank error page on NixOS Wiki and Stack Overflow.
- **ProxySite:** six sites bounced back to the ProxySite homepage; YouTube "Content Unavailable".
- **Hide.me proxy:** "403 Forbidden" on most sites; "This site can't be proxied" on BBC and YouTube.

Five of the ten sites (Stack Overflow, LeetCode, Infinite Craft, NixOS Wiki, 4chan) sit behind Cloudflare's bot check. That check is where most free web proxies stop.

Between monthly runs, AnyProxy's own live status (region uptime, whether popular sites are working right now, recent fixes) is at [status.anyproxy.site](https://status.anyproxy.site).

## Method

See [METHOD.md](METHOD.md). Short version: one headed Chromium per proxy, fresh profile, each site typed into the proxy's own URL box, 40 seconds, screenshot. Every cell is then checked by a person against its screenshot. Automatic guesses are kept in `raw.json` but are not used for the table.

## Re-run it

```bash
npm i patchright && npx patchright install chromium
node run.mjs                 # all proxies, writes results/<YYYY-MM>/
node run.mjs croxyproxy      # one proxy
python3 sheet.py results/2026-11 croxyproxy   # contact sheet for review
```

Results depend on the day, the test location and each proxy's servers. If you get different results, open an issue with your screenshots.

## License

Code: MIT. Results and screenshots: CC BY 4.0. Please link to this repository when you cite the numbers.
