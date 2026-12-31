'use strict';

const fs = require('fs');
const path = require('path');

const root = process.cwd();
const read = file => fs.readFileSync(path.join(root, file), 'utf8');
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
  ['mobile guide Play links use the shared launcher',
    read('mobile/game-guides.html').includes('play.dataset.launch=id')],
  ['mobile bridge hydrates built-in cards from the root homepage',
    read('mobile/shared-game-bridge.js').includes("new URL('/index.html'") &&
    read('mobile/shared-game-bridge.js').includes('#gameGrid .game-card[data-id]')],
  ['mobile bridge launches the root runtime with a game ID',
    read('mobile/shared-game-bridge.js').includes("url.searchParams.set('embeddedGame', id)")],
  ['root host opens requested games through the existing launcher',
    read('mobile/shared-game-host.js').includes('window.openGame(gameId)')],
  ['root catalogue contains built-in game guide metadata',
    read('game-catalogue.js').includes('const guideData')]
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
