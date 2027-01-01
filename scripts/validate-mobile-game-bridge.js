'use strict';

const fs = require('fs');
const path = require('path');
const { execFileSync } = require('child_process');

const root = process.cwd();
const read = file => fs.readFileSync(path.join(root, file), 'utf8');
const syntaxCheck = file => {
  try {
    execFileSync(process.execPath, ['--check', path.join(root, file)], { stdio: 'pipe' });
    return true;
  } catch (error) {
    process.stderr.write('JavaScript syntax check failed for ' + file + ': ' +
      String(error.stderr || error.message || error) + '\n');
    return false;
  }
};

const checks = [
  ['desktop homepage loads the shared embedded-game host',
    read('index.html').includes('/mobile/shared-game-host.js')],
  ['embedded game requests bypass device preference storage',
    read('device-router.js').includes("has('embeddedGame')")],
  ['mobile homepage loads the shared game bridge',
    read('mobile/index.html').includes('/mobile/shared-game-bridge.js')],
  ['mobile homepage loads the root game catalogue',
    read('mobile/index.html').includes('src="/game-catalogue.js')],
  ['mobile guide page loads the root game catalogue',
    read('mobile/game-guides.html').includes('src="/game-catalogue.js')],
  ['mobile community page loads the root game catalogue',
    read('mobile/community.html').includes('src="/game-catalogue.js')],
  ['mobile guide page loads the shared launcher bridge',
    read('mobile/game-guides.html').includes('/mobile/shared-game-bridge.js') &&
    read('mobile/game-guides.html').includes('play.dataset.launch=id')],
  ['mobile bridge hydrates built-in cards from the root homepage',
    read('mobile/shared-game-bridge.js').includes("var GRID_SELECTOR = '#gameGrid'") &&
    read('mobile/shared-game-bridge.js').includes("querySelectorAll('.game-card[data-id]')")],
  ['mobile bridge retains playable fallback IDs before its source refresh completes',
    read('mobile/shared-game-bridge.js').includes('var fallbackIds = []') &&
    read('mobile/shared-game-bridge.js').includes('builtInGameIds = new Set(fallbackIds.filter')],
  ['mobile bridge launches the root runtime with a game ID',
    read('mobile/shared-game-bridge.js').includes("url.searchParams.set('embeddedGame', id)")],
  ['root host opens requested games through the existing launcher',
    read('mobile/shared-game-host.js').includes('window.openGame(gameId)')],
  ['root launcher exports its existing game function for embedded mobile play',
    read('index.html').includes('window.openGame = openGame;')],
  ['root catalogue exposes the shared catalogue consumed by mobile pages',
    read('game-catalogue.js').includes('root.ONLINE_GAMES_CATALOGUE=catalogue')],
  ['root catalogue contains built-in game guide metadata',
    read('game-catalogue.js').includes('const guideData')],
  ['mobile bridge JavaScript parses successfully',
    syntaxCheck('mobile/shared-game-bridge.js')],
  ['embedded root host JavaScript parses successfully',
    syntaxCheck('mobile/shared-game-host.js')]
];

let failed = 0;
for (const [label, passed] of checks) {
  process.stdout.write((passed ? 'PASS ' : 'FAIL ') + label + '\n');
  if (!passed) failed++;
}
if (failed) {
  process.stderr.write('\nMobile game bridge validation failed: ' + failed + ' check(s).\n');
  process.exit(1);
}
process.stdout.write('\nMobile game bridge validation passed (' + checks.length + ' checks).\n');
