import { arrive, freezeProperty, injectCSS, navigateTo } from "../utils"
import { blockEventListener } from "../utils";

export function mn_removeAds() {
    // ads on click
    blockEventListener(['click', 'mousedown']);

    // visual ads
    injectCSS(`
        *:not(
            html, body,
            .container2_12, div[style="float: left;"],
            table, thead, tbody, tr, th, td, td *
        ) {
            display: none;
        }
    `)
}

export function of_removeAds() {
    freezeProperty(window, "__inpageSkins");

    injectCSS(`
        div[align="center"]:not(.buttons):has(script),
        div:has(> span[class^="adslot_"]),
        span[style="float: right;"]:has(script)
        {
            display: none !important;
        }
    `)
}

export async function fv_bypassEmbed() {
    const video = await arrive('#main_container iframe') as HTMLIFrameElement;
    navigateTo(video.src);
    // ublock from here
}
