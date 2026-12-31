# Agent Inbox: recipe

A Herdr mod that keeps a list of agents that need a look: ones that waited on you, finished while you were away, or that you marked for later. It remembers what you have not opened yet, across Herdr's own "seen" and across restarts.

## What you see

Colors come from `theme()`, so it follows any theme, light or dark (`surface` in a panel, `popover` in a popup).

- **Header:** tabs `Unread n`, `Snoozed n`, `Read` (the selected one on `selected`), and `Read all` on the right while there are unread items.
- **Rows** (12 px sides, 8 px top and bottom, a `border` line under each; unread rows on `raised`):
  - a status dot: `blocked` red and pulsing (opacity 0.35 → 1, 900 ms) for a wait, `done` for a finish, `accent` for one you marked; `dim` once read or closed;
  - the name (13 px): the pane's name, else the agent's title without its status glyph, else the program's name. A title that is only a path (a shell's) is skipped. The name is kept as it was when the item came in;
  - how long ago, on the right (`now`, `12m`, `1h 5m`, `2d`);
  - a second line (11.5 px): `Waiting on you` (red), `Finished`, `Marked to look at`, `Back in 25m` (snoozed) or `Closed` (the agent is gone), then `· <space> / <tab>`;
  - buttons (11.5 px, bordered): `Read`, `15m`, `1h` on unread rows; `Unread` on read or snoozed rows; `✕` on all.
- **Empty:** `Nothing needs you.`, `Nothing snoozed.` or `Nothing read yet.`
- **Footer:** `☐ Auto-read when seen` (a toggle) and `Ctrl+Shift+P · Inbox`.
- **Compact** (`props.compact`): a centered pill, a dot and `INBOX n`; red frame and pulsing dot while a wait is unread, `accent` with any other unread, `muted` with none.

## How it behaves

- **In:** an agent turning `blocked` comes in as a wait; an agent turning `done` (Herdr's "finished while you weren't looking") comes in as a finish. Both are unread. On start, agents already `blocked` or `done` come in too, unless the same item is already there.
- **Out:**
  - a wait clears itself once the agent leaves `blocked` (you answered);
  - a finish stays unread until you click its row, press `Read` or `Read all`. Herdr turns `done` into `idle` when you look at the pane; the inbox ignores that unless `Auto-read when seen` is on;
  - read items stay under `Read`, the newest 30 kept.
- **Snooze:** `15m` or `1h` hides the item under `Snoozed`; when the time is up it comes back unread.
- **Closed agents** stay with `Closed` until you remove them; their row click only marks them read.
- **Order:** waits first, then finishes, then marked, newest first within each; snoozed by when they come back.
- **Go to:** a row click runs `space.select`, `tab.select` and `pane.focus` for the agent, then marks it read (and closes the popup).
- **Commands** (`nextCommand()`; palette entries in `mod.json`):
  - `agent-inbox.next`: go to the top unread agent that is still open;
  - `agent-inbox.mark`: put the focused pane's agent in as `Marked to look at` (a toast if the pane isn't an agent);
  - `agent-inbox.read-all`.
  Every shown copy hears a command; the first acts and the others skip it (same command within 400 ms).
- **Demo** (`props.demo`): six sample items (a wait, two finishes, a marked one, a snoozed one and a read one) and no tracking.

## Built from

- `mod.json`: `place: right`, size 340, title `Inbox`, four palette entries.
- `inbox.js`: the state.
  - One list for every copy in `shared("agent-inbox.state")`: `{ items: { [address]: item }, last: { [address]: status }, autoRead }`. An item is `{ address, pane, space, tab, where, name, app, kind: "blocked" | "done" | "manual", at, unread, snooze, manual?, gone? }`.
  - `track(cx)` compares `agents()` with `last` and updates the list. It writes only when something changed, and saves only when the list (not just `last`) changed.
  - Saved to `<herdr home>/data/agent-inbox/inbox.json` (items and autoRead; `last` is rebuilt on start). Writes are queued, one at a time.
  - `shared("agent-inbox.unread")` holds the unread count for other mods; `setBadge` shows it on macOS.
- `main.js`: the view. It calls `track()` on every render and every 5 s (a timer, because nothing re-renders a copy that is out of sight), and re-renders once a minute for the ages.
- `herdr` calls: `agents`, `focused`, `theme`, `props`, `shared`/`setShared`, `run` (`space.select`, `tab.select`, `pane.focus`), `openOverlay`/`closeOverlay`, `notify`, `nextCommand`, `readTextFile`, `appHome`, `setBadge`, `window`; `fs/promises` for the save.

## Watch out

- Tracking happens only in a running copy. A copy starts the first time it is shown, so a hidden block never tracks, and a popup tracks only while open.
- An agent's title changes all the time (spinners, status words). Following it would rewrite the shared state and redraw every mod every few seconds: the name is taken once.
- A mod may not import from another mod's folder. A layout or mod that wants to track the inbox itself (without showing it) keeps its own exact copy of `inbox.js`; both share the same state key and file.

## Done when

- `herdr-app check mods/agent-inbox` passes and `herdr-app status` shows no errors.
- An agent that waits on you shows as a red unread row and clears once you answer it.
- An agent that finishes while you are on another tab shows as unread and stays unread after you look at it, until you click its row; with `Auto-read when seen` on it clears when you look.
- `15m` moves a row under `Snoozed`, and it comes back unread when the time is up.
- After restarting Herdr the unread and read rows are still there.
- `Inbox: mark the focused agent unread` from the palette adds the focused agent as `Marked to look at`.
