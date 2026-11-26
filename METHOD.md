# Method

## Setup
- One machine (macOS), one network, all proxies run the same day within ~15 minutes.
- Browser: Chromium via patchright, headed, 1280×800, a fresh browser profile per proxy.
- Each proxy is used the way a visitor uses it: open its home page, type the target address into its own URL box, press Enter. No accounts, no paid tiers, default server/region.
- Sign-up nudges and cookie banners on the proxy's own page ("Maybe later", "No thanks", "Reject all", "Decline") are dismissed the same way for every proxy before typing.

## Sites
| ID | URL | Cloudflare bot check |
|---|---|---|
| stackoverflow | https://stackoverflow.com/questions | yes |
| leetcode | https://leetcode.com/problemset/ | yes |
| infinitecraft | https://neal.fun/infinite-craft/ | yes |
| nixoswiki | https://nixos.wiki/ | yes |
| 4chan | https://www.4chan.org/ | yes |
| wikipedia | https://en.wikipedia.org/wiki/Proxy_server | no |
| bbc | https://www.bbc.com/news | no |
| reddit | https://www.reddit.com/r/technology/ | no |
| youtube | https://www.youtube.com/watch?v=jNQXAC9IVRw | no |
| chatgpt | https://chatgpt.com/ | not counted (logged-out page) |

## Timing
40 seconds after pressing Enter, then a screenshot. A page still loading at 40 s counts as not loaded.

## Scoring
Every cell is checked by a person against its screenshot:
- ✓ loads: the real page is visible (a site's own cookie/consent banner on top is fine).
- ◐ partial: the page frame is there but the main content is missing, or a video page loads but the video does not play.
- ✗ fails: an error, a block page, a bot check that never clears, or the proxy's own home page.

`raw.json` keeps the script's automatic first guess (`auto`) and the visible text, for transparency. It is not used for the table; for example, it marked AnyProxy's Stack Overflow cell as loaded while the screenshot shows the loading screen.

## Limits
- One location and one day per run. Proxies change servers often; re-run before relying on a cell.
- Logged-out pages only. No logins, no form posts beyond the URL box.
- AnyProxy runs this test. That is why every screenshot is published.
