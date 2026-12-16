'use strict';

const fs = require('node:fs');
const path = require('node:path');
const catalogue = require(path.join(__dirname, '..', 'game-catalogue.js'));
const root = path.join(__dirname, '..');
const indexHtml = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
const guideHtml = fs.readFileSync(path.join(root, 'game-guides.html'), 'utf8');

const cardIds = [...indexHtml.matchAll(/<article class="game-card"[^>]*data-id="([^"]+)"/g)]
  .map((match) => match[1]);
const duplicateIds = cardIds.filter((id, index) => cardIds.indexOf(id) !== index);
const missing = cardIds.filter((id) => !catalogue[id]);
const unreferenced = Object.keys(catalogue).filter((id) => !cardIds.includes(id));
const invalid = Object.entries(catalogue)
  .filter(([id, game]) => !game || !game.title || !game.help || !Array.isArray(game.keys))
  .map(([id]) => id);

const guidePageUsesCatalogue =
  guideHtml.includes('game-catalogue.js') &&
  guideHtml.includes('Object.entries(catalogue)') &&
  guideHtml.includes('builtInGuideList');

const communityGuidesRemainDynamic =
  guideHtml.includes(".from('community_games')") &&
  guideHtml.includes(".eq('moderation_status','approved')");

const rendererMarker = 'const catalogue=window.ONLINE_GAMES_CATALOGUE||{};';
const rendererOffset = guideHtml.indexOf(rendererMarker);
const scriptOpen = rendererOffset >= 0 ? guideHtml.lastIndexOf('<script>', rendererOffset) : -1;
const rendererEnd = rendererOffset >= 0 ? guideHtml.indexOf('</script>', rendererOffset) : -1;
let rendererSyntaxError = null;
if (scriptOpen < 0 || rendererEnd < 0) {
  rendererSyntaxError = new Error('Could not locate the built-in guide renderer script.');
} else {
  const rendererSource = guideHtml.slice(scriptOpen + '<script>'.length, rendererEnd);
  try {
    new Function(rendererSource);
  } catch (error) {
    rendererSyntaxError = error;
  }
}
const errors = [];
if (duplicateIds.length) errors.push('Duplicate built-in game card IDs: ' + [...new Set(duplicateIds)].join(', '));
if (missing.length) errors.push('Built-in game cards missing from game-catalogue.js: ' + missing.join(', '));
if (unreferenced.length) errors.push('Catalogue entries without a built-in game card: ' + unreferenced.join(', '));
if (invalid.length) errors.push('Catalogue entries missing title/help/keys: ' + invalid.join(', '));
if (!guidePageUsesCatalogue) errors.push('game-guides.html is not rendering built-in guides from the shared catalogue.');
if (rendererSyntaxError) errors.push('Built-in guide renderer JavaScript is invalid: ' + rendererSyntaxError.message);
if (!communityGuidesRemainDynamic) errors.push('The approved community-upload guide feed is missing or no longer filters for approved games.');

for (const [id, game] of Object.entries(catalogue)) {
  if (game.guide) {
    const guide = game.guide;
    if (!guide.objective || !Array.isArray(guide.howToPlay) || !guide.howToPlay.length || !guide.tips) {
      errors.push('Guide metadata is incomplete for ' + id + '.');
    }
  }
}

if (errors.length) {
  console.error('Game catalogue / guide validation failed:');
  errors.forEach((error) => console.error(' - ' + error));
  process.exit(1);
}

console.log(
  'Validated ' + cardIds.length + ' built-in game cards and ' +
  Object.keys(catalogue).length + ' shared catalogue entries. ' +
  'Built-in guides use the shared catalogue; approved community guides remain database-driven.'
);
