import { $$ } from "../utils";
import { injectCSS } from "../utils";

export function sb_linkSelectTableFix() {
  // hiba add missing text
  document.addEventListener('DOMContentLoaded', _ => {
    $$('th')[3].innerText = "Hiba"; // "Hiba" title
  })

  injectCSS(`
    .blank {
      background-color: rgb(197, 197, 197) !important;
    }

    .space {
      margin-left: 0px !important;   
    }

    .vbuttons li {
      margin: 0px !important;
    }

    .vbuttons {
      display: flex;
      justify-content: center;
      column-gap: 5px;
    }

    .fb_iframe_widget {
      display: none;
    }

    .episodes td {
      align-content: center;
    }

    .vrating {
      margin: 0px !important;
      float: none !important;
      clear: none !important;
      text-align: center !important;
    }

    td:has(.flags) {
      text-align: center;
    }

    .episodes td[align="right"] br {
      display: none;
    }
  `)
}