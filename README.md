# LowEndTalk Compact — Modern (Graphite)

A userscript that reskins [LowEndTalk](https://lowendtalk.com): a dark graphite theme with accent colors, dense single-line discussion rows, and a set of power-user tools — user monitoring with Pushover alerts, category watching, per-user ignore, a reading pane, and more.

## Installation

1. Install a userscript manager — [Violentmonkey](https://violentmonkey.github.io/) or [Tampermonkey](https://www.tampermonkey.net/).
2. Install the script from the raw file:

   **[Install lowendtalk-modern.user.js](https://raw.githubusercontent.com/AlteredParadox/let_userscript/main/lowendtalk-modern.user.js)**

Updates are picked up automatically by your userscript manager (`@downloadURL` points back at this repository).

### Lite version

Prefer LowEndTalk's own look? **[Install lowendtalk-lite.user.js](https://raw.githubusercontent.com/AlteredParadox/let_userscript/main/lowendtalk-lite.user.js)** instead. Lite does no re-theming — the site keeps its own colours, fonts and light/dark toggle — and gives you the full-width layout plus every tool below (monitoring, alerts, ignore, quote collapsing, image limits, reading pane, post counter, sorting, auto-refresh).

How much of the page lite rearranges is a choice in **Userscript Settings › Layout**:

| Layout | What changes |
|---|---|
| **Full width only** (default) | The stock site, stretched to the window. |
| **+ Dense rows** | Single-line discussion rows with column headers, and compact comment headers, in the site's colours. |
| **+ Dense rows & header** | Also condenses the top bar, moving the account icons into it. |

Lite leaves the site's ads alone by default; tick **Hide Ads** in its settings to remove the sidebar banners and the banner above the footer.

Install one script or the other, not both — they would fight over the same page. Each keeps its own settings.

## Features

### Appearance
- **Graphite theme** — dark (default) and light variants, with a pick-your-own accent color.
- **Dense discussion rows** — each thread collapses to a single aligned row: avatar, title, tags, category (with color dot), replies, views, new-count, last poster, and date, under a labeled column header.
- **Compact mode** — tighter spacing everywhere for even more rows per screen.
- **Adjustable font sizes** — separate sliders for post titles and meta text.
- **Sidebar modes** — keep the sidebar as a column, tuck it into a slide-over drawer, or hide it entirely.
- **Condensed header and footer** — search and account/notification icons move into the top bar with custom flyout panels.

### Reading & navigation
- **Reading pane** — split view on listing pages: click a thread title and it opens in the right half, no page navigation. Links and forms inside the pane stay in the pane.
- **Post counter bar** — on discussion pages, shows posts on the current page and how many remain until the next page starts.
- **Collapse long quotes** — optional: quotes longer than a set number of lines (default 3) and, if you like, any quote containing an image are clamped with a "Show full quote" button. Off by default.
- **No upscaled images** — images posted at `width="100%"` are capped at their natural size instead of stretching across the full-width layout.
- **Shrink images** — optional: cap the height of images in posts (default 400px) and, separately, of images inside quotes (default 120px). With both on, the quote cap applies inside quotes. Click a shrunk image to see it full size.
- **Sorting** — re-sort any discussion list by last post, views, or comments, ascending or descending.
- **Auto-refresh** — reload just the thread content on an interval, preserving the header, sidebar, and your scroll position.
- **`/` to search** — jumps focus to the search box, like every modern forum.

### Monitoring & alerts
- **User monitor** — watch specific users; a banner shows their latest post/comment and polls for new activity on your chosen interval (min 30s).
- **Category alerts** — watch the Offers and Service Transfers categories for brand-new threads.
- **Pushover notifications** — new activity from monitored users or watched categories can be pushed to your devices via [Pushover](https://pushover.net) (bring your own user key and API token). On-page toasts work with or without Pushover.
- **Multi-tab aware** — open as many tabs as you like; one tab is elected leader so you never get duplicate notifications.

### Ignoring
- **Ignore users** — an Ignore link on every comment; ignored users' posts *and quotes of them* inside other posts are replaced with a message of your choosing (default: "bla bla bla").

All of it is configured from the **Userscript Settings** flyout in the monitor banner at the top of the page.

## Development

`lowendtalk-modern.user.js` is the single source. `lowendtalk-lite.user.js` is generated from it — never edit it by hand:

```
node build-lite.js          # rebuild lite after any change
node build-lite.js --check  # fail if the committed lite file is stale
```

The build flips the `LETM_LITE` flag and swaps the metadata block; everything else is shared, so a fix to the main script reaches lite on the next build.

## Privacy & storage

Everything stays local: settings, monitored/ignored user lists, and Pushover credentials are stored in your userscript manager's storage (not the site's localStorage). The script talks only to lowendtalk.com and — if you configure it — api.pushover.net.

## License

[AGPL-3.0-or-later](LICENSE). Source lives at <https://github.com/AlteredParadox/let_userscript>.
