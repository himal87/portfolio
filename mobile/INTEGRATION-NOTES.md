# Mobile Interface Integration

This directory is an isolated snapshot of `himal87/mobile-interface` at commit `a06198ca1ad30674cf966b3ab853801101c35442`.

It is served from the same domain at `/mobile/`. Repository A remains the desktop site at the domain root. A small root-level device router redirects supported mobile user agents to the matching path under `/mobile/`; desktop visitors remain on the root site.

Internal root-relative page and asset links in this snapshot are rebased to `/mobile/` so the copied site stays within its own directory. The copied game implementations and mobile styling are otherwise preserved.

Four large Rift Runner PNGs are loaded from the immutable Repository B commit because the GitHub file-transfer interface could not transfer those large binaries into Repository A:
- `rift-runner-game/assets/backgrounds/bg_world1.png`
- `rift-runner-game/assets/backgrounds/bg_world2.png`
- `rift-runner-game/assets/backgrounds/bg_world3.png`
- `rift-runner-game/assets/sprites/player_sheet_4x4.png`

Their references are pinned to the commit above in both the browser bundle and TypeScript source. Repository B itself is not modified.

For device-routing checks, append `?view=desktop` or `?view=mobile` to a root-page URL. The selected override lasts for the current tab session.
