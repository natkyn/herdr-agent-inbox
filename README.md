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
3. Press Ctrl+Shift+P and run **Inbox: open**. The list opens, and so does a small floating `● INBOX n` window. It takes no room in your layout: drag it anywhere and Herdr keeps the spot, and brings it back the next time you start Herdr. A click on it opens the list; its `✕` hides it until you run **Inbox: open** again.

The inbox only notices agents while a copy of it is running: the floating window, or a block in your layout (below). With none of them open, nothing is tracked in between.

## Use

- **Rows:** a click goes to the agent (its space, tab and pane) and marks it read. `Read`, `15m` / `1h` (snooze: it comes back unread), `Unread`, and `✕` to remove it.
- **Tabs:** `Unread` (waits first, then newest), `Snoozed`, `Read` (the last 30), and `Read all`.
- **Auto-read when seen** (footer): when on, a finish counts as read once you look at the agent in Herdr.
- **Palette** (Ctrl+Shift+P, type "Inbox"): open the inbox, go to the next unread agent, mark the focused agent unread ("look at it later"), mark all read.
- **Keys:** bind the commands in `~/.config/herdr-app/keys.json`, for example:
  ```json
  { "global": { "alt-i": "agent-inbox.next", "alt-shift-i": "agent-inbox.mark" } }
  ```
- **In a layout instead:** a block or pane with `{"mod": "agent-inbox"}` shows the list; with props `{"compact": true}` it is the `INBOX n` button. Then the palette opens only the list, not the floating window.
- **Demo:** props `{"demo": true}` shows sample items and tracks nothing, for screenshots.

The list is saved in `~/.config/herdr-app/data/agent-inbox/inbox.json`. On macOS the unread count also shows on the Dock icon.

How it looks and behaves in full is in [RECIPE.md](RECIPE.md).

## License

MIT (see `LICENSE`).
