import { injectCSS } from "../utils"

export function of_fixPanelWidth() {
    injectCSS(`
        .player-page .details-container-main .details-main-panel {
            width: 100% !important;
        }
    `)
}

export function mn_linkSelectTableFix() {
    injectCSS(`
        body {
            margin: 0;
        }

        table:not(:first-of-type) thead {
            display: none;
        }

        .container2_12 {
            width: fit-content !important;
        }

        #linkek td {
            width: 25%;
            border-top: none !important;
        }
    `)
}

export function of_episodeSelectTableFix() {
    injectCSS(`
        .buttons2 {
            margin: 0px !important;
            display: grid !important;
            grid-template-columns: repeat(3, 1fr);
            grid-gap: 5px;
        }

        #megoszto_link {
            width: 100% !important;
            padding: 1em !important;
            font-size: 1em !important;
        }
    `)
}