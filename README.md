# Agent Inbox

A [Herdr](https://herdr.dev) mod: agents that need a look, in one list that remembers.

When an agent waits on you, or finishes while you are away, it lands in the inbox as **unread** and stays there until you open it from the inbox or mark it read. Herdr forgets a finish as soon as you glance at the pane; the inbox doesn't. Snooze one for later, or put any agent back with "mark unread". A wait you answer clears itself.

![The inbox panel](preview.png)

## Install

1. Copy `mods/agent-inbox` into your Herdr home (`~/.config/herdr-app/mods/`).
2. Check it:
   ```
   herdr-app check mods/agent-inbox
   ```
   The first time Herdr sees the folder it docks the inbox as a right column of the layout you are on. After that your layouts decide where it goes.

The inbox only notices agents while a copy of it is on screen (a panel, a pane, or the small button below), so keep one in your layout. Opening it only as a popup from the palette shows the list but doesn't watch in between.

## Use

- **Rows:** a click goes to the agent (its space, tab and pane) and marks it read. `Read`, `15m` / `1h` (snooze: it comes back unread), `Unread`, and `✕` to remove it.
- **Tabs:** `Unread` (waits first, then newest), `Snoozed`, `Read` (the last 30), and `Read all`.
- **Auto-read when seen** (footer): when on, a finish counts as read once you look at the agent in Herdr.
- **Palette** (Ctrl+Shift+P, type "Inbox"): open the inbox, go to the next unread agent, mark the focused agent unread ("look at it later"), mark all read.
- **Keys:** bind the commands in `~/.config/herdr-app/keys.json`, for example:
  ```json
  { "global": { "alt-i": "agent-inbox.next", "alt-shift-i": "agent-inbox.mark" } }
  ```
- **A small button for a bar:** a block or pane with props `{"compact": true}` shows `INBOX n` (red while one waits on you); a click opens the list.
- **Demo:** props `{"demo": true}` shows sample items and tracks nothing, for screenshots.

The list is saved in `~/.config/herdr-app/data/agent-inbox/inbox.json`. On macOS the unread count also shows on the Dock icon.

How it looks and behaves in full is in [RECIPE.md](RECIPE.md).

## License

MIT (see `LICENSE`).
