# Agent Inbox

A [Herdr](https://herdr.dev) mod: agents that need a look, in one list that remembers.

When an agent waits on you, or finishes while you are away, it lands in the inbox as **unread** and stays there until you open it from the inbox or mark it read. Herdr forgets a finish as soon as you glance at the pane; the inbox doesn't. Snooze one for later, or put any agent back with "mark unread". A wait you answer clears itself.

![INBOX on the title bar with its list open](preview.png)

## Install

1. Copy `mods/agent-inbox` into your Herdr home (`~/.config/herdr-app/mods/`).
2. Check it:
   ```
   herdr-app check mods/agent-inbox
   ```
3. Press Ctrl+Shift+P, run **Inbox: open**, and press **Pin to title bar** at the top of the list. A small `● INBOX n` button now sits over the middle of the title bar, all the time, and keeps watching. On Herdr's own layouts (like the default one) Herdr doesn't allow new pieces, so the button goes into a copy named `<layout>-inbox` and Herdr switches to it; `ctrl-shift-l` switches back. The button can be dragged to another edge; Herdr keeps the spot.

A click on the button opens the list just under it.

The inbox only notices agents while a copy of it is running, so keep the button (or a list block) in the layout you use.

## Update

Herdr updates itself, but not the mods and layouts you copied in, and nothing tells you about a new version. What changed is in [CHANGELOG.md](CHANGELOG.md); on GitHub, **Watch** shows you new commits and releases.

1. Get the new files: `git pull` in your clone, or download the repo again (`git clone https://github.com/natkyn/herdr-agent-inbox`).
2. From the repo folder, copy them over the old ones.

   macOS, Linux or Git Bash:
   ```
   cp -r mods/agent-inbox ~/.config/herdr-app/mods/
   ```
   PowerShell:
   ```
   Copy-Item mods\agent-inbox ~\.config\herdr-app\mods\ -Recurse -Force
   ```
3. Herdr reloads on its own. Run `herdr-app check mods/agent-inbox` if something looks off.

This overwrites the mod's files, so save your own edits first. The list itself and the pinned button stay: they are in `data/agent-inbox/` and in your layout. [Glass Command](https://github.com/natkyn/herdr-glass-cmd) comes with this mod too; if you use that layout, update from there so its two parts match.

## Use

- **Rows:** a click goes to the agent (its space, tab and pane) and marks it read. `Read`, `15m` / `1h` (snooze: it comes back unread), `Unread`, and `✕` to remove it.
- **Tabs:** `Unread` (waits first, then newest), `Snoozed`, `Read` (the last 30), and `Read all`.
- **Auto-read when seen** (footer): when on, a finish counts as read once you look at the agent in Herdr.
- **Palette** (Ctrl+Shift+P, type "Inbox"): open the inbox, go to the next unread agent, mark the focused agent unread ("look at it later"), mark all read.
- **Keys:** bind the commands in `~/.config/herdr-app/keys.json`, for example:
  ```json
  { "global": { "alt-i": "agent-inbox.next", "alt-shift-i": "agent-inbox.mark" } }
  ```
- **By hand:** a block or pane with `{"mod": "agent-inbox"}` shows the list; with props `{"compact": true}` it is the `INBOX n` button. Pin to title bar adds exactly this to the tab bar node (`tabs`, else the root): `"floating": [{ "id": "agent-inbox", "content": { "mod": "agent-inbox", "props": { "compact": true } }, "edge": "top", "align": "center" }]`.
- **Demo:** props `{"demo": true}` shows sample items and tracks nothing, for screenshots.

The list is saved in `~/.config/herdr-app/data/agent-inbox/inbox.json`. On macOS the unread count also shows on the Dock icon.

How it looks and behaves in full is in [RECIPE.md](RECIPE.md).

## License

MIT (see `LICENSE`).
