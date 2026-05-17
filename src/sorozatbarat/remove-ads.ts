import { $, arrive, injectCSS, navigateTo } from "../utils"

export function sb_removeAds() {
    injectCSS(`
        #banner {
            display: none;
        }    
    `) 
}

export function sb_removeAdsEpisodeSelectTable() {
    injectCSS(`
        #banner, .hird {
            display: none;
        }    
    `)
}

export function sb_removeAdsLinkSelectTable() {
    injectCSS(`
        #banner, .goAdverticum, tr:has(.goAdverticum) {
            display: none;
        }
    `)
}

export async function fo_bypassEmbed() {
    const src = (await arrive("iframe.host") as HTMLIFrameElement).src;

    if (src !== null || src !== "") {
        navigateTo(src);
        // ublock from here
    }
}