import { injectCSS } from "../utils"

export function sb_mainPageCleanup() {
    injectCSS(`
      #banner {
        display: none;
      }
  
      div[style="margin-top: 15px"] {
        display: none;
      }
  
      .textcontent {
        display: none;
      }
  
      .textcontent + hr {
        display: none;
      }
  
      .textcontent + hr + br {
        display: none;
      }
  
      div[id*=leaderboard] {
        display: none;
      }

      
    `)
}