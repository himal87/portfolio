'use strict';

const fs = require('node:fs');
const path = require('node:path');
const catalogue = require(path.join(__dirname, '..', 'game-catalogue.js'));
const root = path.join(__dirname, '..');
const read = (file) => fs.readFileSync(path.join(root, file), 'utf8');
const indexHtml = read('index.html');
const guideHtml = read('game-guides.html');
const uploadHtml = read('upload.html');
const moderationHtml = read('moderation.html');
const uploadDocs = read('UPLOAD_SETUP.md');
const guideMigration = read('supabase/migrations/20261216201500_add_uploaded_game_guide_details.sql');

const cardIds = [...indexHtml.matchAll(/<article class="game-card"[^>]*data-id="([^"]+)"/g)]
  .map((match) => match[1]);
const duplicateIds = cardIds.filter((id, index) => cardIds.indexOf(id) !== index);
const missing = cardIds.filter((id) => !catalogue[id]);
const unreferenced = Object.keys(catalogue).filter((id) => !cardIds.includes(id));
const invalid = Object.entries(catalogue)
  .filter(([id, game]) => !game || !game.title || !game.help || !Array.isArray(game.keys))
  .map(([id]) => id);

const homepageCommunityFeedIsPaginated =
  indexHtml.includes("publicGamesClient.from('community_games')") &&
  indexHtml.includes(".eq('moderation_status','approved')") &&
  indexHtml.includes(".range(offset,offset+PAGE_SIZE-1)");

const guidePageUsesCatalogue =
  guideHtml.includes('game-catalogue.js') &&
  guideHtml.includes('Object.entries(catalogue)') &&
  guideHtml.includes('builtInGuideList');

const communityGuidesRemainDynamic =
  guideHtml.includes(".from('community_games')") &&
  guideHtml.includes(".eq('moderation_status','approved')") &&
  guideHtml.includes(".range(offset,offset+PAGE_SIZE-1)") &&
  guideHtml.includes('const PAGE_SIZE=200;') &&
  !guideHtml.includes('.limit(500)');

const communityGuideFallbacksExist =
  guideHtml.includes('Controls were not supplied with this upload.') &&
  guideHtml.includes('Written gameplay instructions were not supplied.') &&
  guideHtml.includes('No additional tips were supplied for this game.');

const uploadCreatesGuideRecords =
  uploadHtml.includes('accept=".html,.htm,text/html"') &&
  uploadHtml.includes('Only .html or .htm files are accepted.') &&
  uploadHtml.includes("client.from('community_games').insert") &&
  uploadHtml.includes('guide_objective:guideObjective') &&
  uploadHtml.includes('guide_controls:guideControls') &&
  uploadHtml.includes('guide_instructions:guideInstructions') &&
  uploadHtml.includes('guide_tips:guideTips');

const moderatorApprovalPublishesRecords =
  moderationHtml.includes("status==='approved'") &&
  moderationHtml.includes("client.from(table).update({moderation_status:status") &&
  moderationHtml.includes("client.storage.from('user-games').download(gamePath)") &&
  moderationHtml.includes("client.storage.from('community-games').upload(gamePath,file");

const databaseAllowsFallbackGuides =
  guideMigration.includes("guide_objective text not null default ''") &&
  guideMigration.includes("guide_controls text not null default ''") &&
  guideMigration.includes("guide_instructions text not null default ''") &&
  guideMigration.includes("guide_tips text not null default ''") &&
  guideMigration.includes("char_length(coalesce(new.guide_objective, '')) > 500") &&
  !/char_length\\(coalesce\\(new\\.guide_(?:objective|controls|instructions),[^\\n]*\\)\\s*</.test(guideMigration);

const docsMatchPrivateFirstModeration =
  uploadDocs.includes('private-first moderation contract') &&
  uploadDocs.includes('private `user-games` Storage bucket') &&
  uploadDocs.includes('public `community-games` bucket') &&
  uploadDocs.includes('storage_path` must exactly match the object stored in `user-games`');

const errors = [];

// Compile every inline JavaScript block on the pages that implement this feature.
// This catches syntax errors in the upload and moderation workflows as well as the guide page.
for (const [file, html] of [
  ['index.html', indexHtml],
  ['game-guides.html', guideHtml],
  ['upload.html', uploadHtml],
  ['moderation.html', moderationHtml]
]) {
  const scriptPattern = /<script\b([^>]*)>([\s\S]*?)<\/script\s*>/gi;
  let match;
  let scriptNumber = 0;
  while ((match = scriptPattern.exec(html))) {
    if (/(?:^|\s)src\s*=/i.test(match[1])) continue;
    const typeMatch = match[1].match(/\btype\s*=\s*["']([^"']+)["']/i);
    const scriptType = typeMatch ? typeMatch[1].toLowerCase() : 'text/javascript';
    if (!['text/javascript', 'application/javascript', 'module'].includes(scriptType)) continue;
    const source = match[2].trim();
    if (!source) continue;
    scriptNumber += 1;
    try {
      new Function(source);
    } catch (error) {
      errors.push(file + ' inline script #' + scriptNumber + ' has invalid JavaScript: ' + error.message);
    }
  }
  if (!scriptNumber) errors.push(file + ' contains no compilable inline JavaScript blocks.');
}

if (duplicateIds.length) errors.push('Duplicate built-in game card IDs: ' + [...new Set(duplicateIds)].join(', '));
if (missing.length) errors.push('Built-in game cards missing from game-catalogue.js: ' + missing.join(', '));
if (unreferenced.length) errors.push('Catalogue entries without a built-in game card: ' + unreferenced.join(', '));
if (invalid.length) errors.push('Catalogue entries missing title/help/keys: ' + invalid.join(', '));
if (!homepageCommunityFeedIsPaginated) errors.push('The homepage community game feed is not paginated or no longer filters for approved records.');
if (!guidePageUsesCatalogue) errors.push('game-guides.html is not rendering built-in guides from the shared catalogue.');
if (!communityGuidesRemainDynamic) errors.push('The approved community guide feed is not paginated or no longer filters for approved records.');
if (!communityGuideFallbacksExist) errors.push('The community guide page is missing fallback text for uploads without optional guide details.');
if (!uploadCreatesGuideRecords) errors.push('The supported HTML upload form is not writing all guide fields into community_games.');
if (!moderatorApprovalPublishesRecords) errors.push('The moderator approval path is not publishing community game records.');
if (!databaseAllowsFallbackGuides) errors.push('The guide metadata migration blocks records with missing guide prose or is missing the optional-field defaults.');
if (!docsMatchPrivateFirstModeration) errors.push('The documented alternate upload procedure does not match the private-first moderator publishing flow.');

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
  'Compiled inline scripts in the homepage, guide, upload and moderation pages. ' +
  'Verified paginated approved community-game guide loading, upload metadata insertion, ' +
  'moderator private-to-public approval flow, optional database guide fields, and fallbacks for records without optional guide details.'
);
