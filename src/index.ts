// utils
import { domains } from "./domains";
import { isUrlMatching, MatchType } from "./utils";

// online-filmek / filmvilag / mozinet
import { of_bypassAdblockDetection } from "./online-filmek/bypass-adblock-detection";
import { fv_bypassEmbed, of_removeAds, mn_removeAds } from "./online-filmek/remove-ads";
import { of_fixPanelWidth, mn_linkSelectTableFix, of_episodeSelectTableFix } from "./online-filmek/visual-fix";

// sorozatbarat / filmorias
import { sb_bypassAdblockDetection } from "./sorozatbarat/bypass-adblock-detection";
import { fo_bypassEmbed, sb_removeAdsEpisodeSelectTable, sb_removeAdsLinkSelectTable, sb_removeAds } from "./sorozatbarat/remove-ads";
import { sb_linkSelectTableFix } from "./sorozatbarat/visual-fix";
import { sb_bypassAdfly } from "./sorozatbarat/bypass-adfly";
import { sb_hideCookie } from "./sorozatbarat/hide-cookie";
import { sb_mainPageCleanup } from "./sorozatbarat/mainpage-cleanup";

// bypass embedded video and go straight to source
// todo: should be a toggle for the extension.
const BYPASS_EMBED = true;

// ----- sorozatbarat -----//

// csak a fooldal
if (isUrlMatching(domains.sorozatBarat.homePage, MatchType.Exact)) {
    sb_mainPageCleanup();
}

// minden ami a sorozatbarat domain alatt van
if (isUrlMatching(domains.sorozatBarat.homePage, MatchType.StartsWith)) {
    sb_bypassAdfly();
    sb_removeAds();
    sb_bypassAdblockDetection();
}

// sorozatbarat + filmorias domain
if (isUrlMatching([domains.sorozatBarat.homePage, domains.sorozatBarat.filmorias], MatchType.StartsWith)) {
    sb_hideCookie();
}

// csak a filmorias domain
if (isUrlMatching(domains.sorozatBarat.filmorias, MatchType.StartsWith)) {
    if (BYPASS_EMBED) {
        fo_bypassEmbed();
    }
}

// csak a sorozatoknal
if (isUrlMatching(domains.sorozatBarat.homePage, MatchType.StartsWith, ["/video/series/"])) {
    sb_removeAdsEpisodeSelectTable();
}

// csak az epizodoknal
if (isUrlMatching(domains.sorozatBarat.homePage, MatchType.StartsWith, ["/episode/"])) {
    sb_removeAdsLinkSelectTable();
    sb_linkSelectTableFix();
}

// ----- ONLINE-FIMEK ----- //

// online-filmek all page
if (isUrlMatching(domains.onlineFilmek.homePage, MatchType.StartsWith)) {
    of_removeAds();
}

// sorozat
if (isUrlMatching(domains.onlineFilmek.homePage, MatchType.StartsWith, ['/sorozat/'])) {
    of_episodeSelectTableFix();
}

// film & sorozat
if (isUrlMatching(domains.onlineFilmek.homePage, MatchType.StartsWith, ['/film/', '/sorozat/'])) {
    of_fixPanelWidth();
    of_bypassAdblockDetection();
}

// mozinet
if (isUrlMatching(domains.onlineFilmek.mozinet, MatchType.StartsWith)) {
    mn_removeAds();
    mn_linkSelectTableFix();
}

// filmvilag
if (isUrlMatching(domains.onlineFilmek.filmvilag, MatchType.StartsWith, ["/get/film/", "/get/sorozat"])) {
    if (BYPASS_EMBED) {
        fv_bypassEmbed();
    }
}