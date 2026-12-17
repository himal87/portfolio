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
const guideBaseMigration = read('supabase/migrations/20261216154950_add_uploaded_game_guide_details.sql');
const guideFollowupMigration = read('supabase/migrations/20261217000000_allow_optional_community_game_guide_text.sql');

const cardIds = [...indexHtml.matchAll(/<article class="game-card"[^>]*data-id="([^"]+)"/g)]
  .map((match) => match[1]);
const duplicateIds = cardIds.filter((id, index) => cardIds.indexOf(id) !== index);
const missing = cardIds.filter((id) => !catalogue[id]);
const unreferenced = Object.keys(catalogue).filter((id) => !cardIds.includes(id));
const targetTapHasCard =
  indexHtml.includes('data-id="targettap"') &&
  indexHtml.includes('09 / REFLEX') &&
  cardIds.indexOf('targettap') === 8;
const targetTapHasPlayableRenderer =
  indexHtml.includes('function renderTargetTap()') &&
  indexHtml.includes("gameDifficulty==='unlimited'") &&
  indexHtml.includes('function stopUnlimitedRun()') &&
  indexHtml.includes('function finishUnlimitedAfterDanger()') &&
  indexHtml.includes('TARGETS HIT') &&
  indexHtml.includes('TIME ELAPSED') &&
  indexHtml.includes('maxActive:10+Math.round(16*fastRamp)') &&
  indexHtml.includes('dangerChance:Math.min(.62') &&
  indexHtml.includes('if(!isUnlimited&&score>=goal)') &&
  indexHtml.includes("if(isUnlimited){elapsedSeconds++;updateHud();return;}") &&
  indexHtml.includes('requestAnimationFrame(frame)') &&
  indexHtml.includes('targettap:renderTargetTap') &&
  indexHtml.includes("if(!gameInfo.targettap)") &&
  indexHtml.includes("openGame('targettap')") &&
  indexHtml.includes('role="button" tabindex="0"');
const targetTapGuideHasRuntimeFallback =
  guideHtml.includes("if(!catalogue.targettap)") &&
  guideHtml.includes("anchor:'target-tap'") &&
  guideHtml.includes('no target quota or time-based loss is shown');
const catalogueAssetsUseSameFreshVersion =
  indexHtml.includes('src="game-catalogue.js?v=20261217-targettap4"') &&
  guideHtml.includes('src="game-catalogue.js?v=20261217-targettap4"');
const homepageGameCountsMatchCards =
  indexHtml.includes('id="heroGameCount">' + cardIds.length + '</strong>') &&
  indexHtml.includes('id="headerGameCount">' + cardIds.length + '</strong>') &&
  indexHtml.includes('Play ' + cardIds.length + ' Games') &&
  indexHtml.includes(cardIds.length + ' built-in games') &&
  indexHtml.includes("querySelectorAll('#gameGrid .game-card[data-id]')");
const targetTapHasAutomaticGuide =
  Boolean(catalogue.targettap && catalogue.targettap.guide) &&
  catalogue.targettap.guide.order === 9 && cardIds.indexOf('targettap') === 8 &&
  catalogue.targettap.guide.anchor === 'target-tap' &&
  guideHtml.includes('Object.entries(catalogue)') &&
  indexHtml.includes("link.href='/game-guides.html#'+encodeURIComponent(anchor)");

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

const homepageApprovedCommunityGuideLinksAreDynamic =
  indexHtml.includes("function renderCommunityGuideShortcuts(games)") &&
  indexHtml.includes("$('#gameGuides .guide-promo-links')") &&
  indexHtml.includes("link.href='/game-guides.html#uploaded-game-'+encodeURIComponent(game.id)") &&
  indexHtml.includes("link.dataset.communityGuideLink=game.id") &&
  indexHtml.includes("guideLinks.appendChild(link)") &&
  indexHtml.includes("renderCommunityGuideShortcuts(data);") &&
  indexHtml.indexOf("renderCommunityGuideShortcuts(data);") < indexHtml.indexOf("if(!data.length)return;", indexHtml.indexOf("async function loadCommunityGames"));

const homepageBuiltInGuideLinksAreDynamic =
  indexHtml.includes('function renderBuiltInGuideShortcuts()') &&
  indexHtml.includes('Object.entries(gameInfo)') &&
  indexHtml.includes("link.href='/game-guides.html#'+encodeURIComponent(anchor)") &&
  indexHtml.includes('link.dataset.builtInGuideLink=id') &&
  indexHtml.includes('renderBuiltInGuideShortcuts();');



const staticStickmanGuideFallbackExists =
  guideHtml.includes('id="stickman-battle"') &&
  guideHtml.includes('<h2>Stickman Battle</h2>') &&
  guideHtml.includes('Force Strike') &&
  guideHtml.includes('TACTICAL TIPS');

const staticStickmanJumpLinkExists =
  guideHtml.includes('<nav class="jump" id="builtInGuideJump" aria-label="Jump to a built-in game guide">') &&
  guideHtml.includes('<a href="#stickman-battle">Stickman Battle</a>');

const builtInJumpLinksAvoidDuplicates =
  guideHtml.includes("return link.getAttribute('href')===href;") &&
  guideHtml.includes("jumpList.appendChild(stickmanJump);");

const rendererPreservesStaticGuides =
  guideHtml.includes("if(existing&&existing.classList.contains('built-in-guide-card'))return existing;") &&
  guideHtml.includes('Additional built-in guides could not be loaded. The Stickman Battle guide above remains available.');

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
  guideBaseMigration.includes("guide_objective text not null default ''") &&
  guideBaseMigration.includes("guide_controls text not null default ''") &&
  guideBaseMigration.includes("guide_instructions text not null default ''") &&
  guideBaseMigration.includes("guide_tips text not null default ''") &&
  guideFollowupMigration.includes('create or replace function private.validate_community_game_guide()') &&
  guideFollowupMigration.includes("char_length(coalesce(new.guide_objective, '')) > 500") &&
  guideFollowupMigration.includes("char_length(coalesce(new.guide_controls, '')) > 400") &&
  guideFollowupMigration.includes("char_length(coalesce(new.guide_instructions, '')) > 2000") &&
  guideFollowupMigration.includes("char_length(coalesce(new.guide_tips, '')) > 1000") &&
  !/char_length\(coalesce\(new\.guide_(?:objective|controls|instructions),[^\n]*\)\s*</.test(guideFollowupMigration);

const migrationDeploymentDocsAreCautious =
  uploadDocs.includes('supabase migration list') &&
  uploadDocs.includes('Do not run `supabase db push`') &&
  uploadDocs.includes('20261217000000_allow_optional_community_game_guide_text.sql');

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
if (!targetTapHasCard || !cardIds.includes('targettap') || cardIds.length < 15) errors.push('The fifteenth Target Tap game card is missing.');
if (!targetTapHasPlayableRenderer) errors.push('The fifteenth Target Tap game has no playable renderer.');
if (!targetTapGuideHasRuntimeFallback) errors.push('Target Tap guide has no fallback when an older cached catalogue is served.');
if (!targetTapHasAutomaticGuide) errors.push('Target Tap is not registered for automatic guide generation and homepage guide linking.');
if (!catalogueAssetsUseSameFreshVersion) errors.push('The homepage and Game Guides page must load the same fresh cache-busted game-catalogue.js asset.');
if (!homepageGameCountsMatchCards) errors.push('Homepage built-in game counts or SEO title do not match the number of built-in game cards.');
if (!homepageCommunityFeedIsPaginated) errors.push('The homepage community game feed is not paginated or no longer filters for approved records.');
if (!guidePageUsesCatalogue) errors.push('game-guides.html is not rendering built-in guides from the shared catalogue.');
if (!communityGuidesRemainDynamic) errors.push('The approved community guide feed is not paginated or no longer filters for approved records.');
if (!homepageBuiltInGuideLinksAreDynamic) errors.push('The homepage guide shortcuts are not generated dynamically from every built-in game in the shared catalogue.');
if (!homepageApprovedCommunityGuideLinksAreDynamic) errors.push('The homepage guide section is not generating links for all approved community-game guide articles.');
if (!staticStickmanGuideFallbackExists) errors.push('A static Stickman Battle guide fallback is missing from the Game Guides HTML.');
if (!staticStickmanJumpLinkExists) errors.push('The built-in game index is missing its static Stickman Battle jump link.');
if (!builtInJumpLinksAvoidDuplicates) errors.push('The built-in guide index does not deduplicate catalogue links or preserve Stickman ordering.');
if (!rendererPreservesStaticGuides) errors.push('The built-in guide renderer does not preserve static fallback guides when the catalogue is unavailable.');
if (!communityGuideFallbacksExist) errors.push('The community guide page is missing fallback text for uploads without optional guide details.');
if (!uploadCreatesGuideRecords) errors.push('The supported HTML upload form is not writing all guide fields into community_games.');
if (!moderatorApprovalPublishesRecords) errors.push('The moderator approval path is not publishing community game records.');
if (!migrationDeploymentDocsAreCautious) errors.push('The deployment notes do not warn about the current local/remote migration-history mismatch.');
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
  'Validated ' + cardIds.length + ' built-in game cards (including Target Tap at game position nine) and ' +
  Object.keys(catalogue).length + ' shared catalogue entries. ' +
  'Compiled inline scripts in the homepage, guide, upload and moderation pages. ' +
  'Verified paginated approved community-game guide loading, upload metadata insertion, ' +
  'moderator private-to-public approval flow, optional database guide fields, dynamically generated homepage links for every built-in guide and approved community-game guide, plus fallbacks for records without optional guide details, plus static Stickman guide and index-link fallbacks.'
);
