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


## Shared game source and automatic mobile updates

- Repository A at the domain root is the single source of truth for built-in games.
- The mobile homepage keeps its mobile layout, but mobile/shared-game-bridge.js fetches the current /index.html game cards and hydrates the mobile game grid from them. New built-in cards and filter categories added to the root homepage therefore appear in the mobile library after the same deployment.
- Selecting a built-in game on mobile opens the same game ID in the root site's existing launcher through /index.html?embeddedGame=<game-id>. The root engine, game state, result handling and win/lose logic are reused instead of maintaining a second mobile implementation.
- mobile/shared-game-host.js opens the requested game and loads the mobile responsive stylesheet inside the game frame. The mobile shell provides the exit control and preserves its own navigation.
- The mobile homepage, built-in guides and community game form load the root /game-catalogue.js. Adding game guide metadata to the root catalogue updates both desktop and mobile guide lists.
- Existing Supabase community-upload games remain on their current mobile playback path and are not replaced by the built-in-game bridge.

For future built-in game PRs in Repository A, add the game card to the root homepage #gameGrid, register its renderer in the root launcher and add its metadata (objective, controls, how-to-play steps and tips) to root game-catalogue.js. Implement and test touch controls and responsive game content in that root game implementation; the shared mobile frame then presents the same implementation on phones. The validation workflow checks that the shared bridge and catalogue links remain connected.

The mobile snapshot still contains legacy copies of older game files for compatibility, but the live mobile built-in-game grid, game runtime and guide catalogue no longer depend on those duplicated copies.
