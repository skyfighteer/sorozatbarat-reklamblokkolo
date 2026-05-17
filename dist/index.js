"use strict";(()=>{var r={onlineFilmek:{homePage:["https://online-filmek.me","https://online-filmek.ac","https://online-filmek.cc"],mozinet:["https://mozinet.me"],filmvilag:["https://filmvilag.me"]},sorozatBarat:{homePage:["https://www.sorozatbarat.club","https://www.sorozat-barat.club","https://www.sorozat-barat.info"],filmorias:["https://www.filmorias.com","https://www.sorozatom.online"]}};function p(e,n=document){let o=n.querySelectorAll(e);if(o.length===0)throw new ReferenceError(`Elements with the selector '${e}' do not exist.`);return o}function l(e){return new Promise(n=>{let o=document.querySelector(e);if(o!==null)return n(o);let a=new MutationObserver(()=>{let s=document.querySelector(e);s&&(a.disconnect(),n(s))});a.observe(document.documentElement,{childList:!0,subtree:!0})})}function t(e){let n=new CSSStyleSheet;n.replaceSync(e),document.adoptedStyleSheets.push(n)}function u(...e){return e.flat(1/0)}var $=!1;function i(e,n,o=["/"]){let a=u(e),s=window.location.origin,d=j(window.location.pathname);return a.some(D=>{let F=D===s,W=o.some(f=>{if(n===1)return f===d;if(n===0)return d.startsWith(f)});return F&&W})}function j(e){return e.replace(/^\/+/,"/")}function b(e){let n=EventTarget.prototype.addEventListener;EventTarget.prototype.addEventListener=function(o,a,s){if(e.includes(o)){$&&(console.log("Adding event listener was cancelled."),console.log({type:o,listener:a,options:s}));return}n.call(this,o,a,s)}}function c(e,n,o={}){Object.defineProperty(e,n,{value:o,writable:!1,configurable:!1})}function m(e){window.location.assign(e)}function h(){c(window,"adblock-hunter",{isAdblocking:function(){return new Promise(e=>e(!1))}})}function g(){b(["click","mousedown"]),t(`
        *:not(
            html, body,
            .container2_12, div[style="float: left;"],
            table, thead, tbody, tr, th, td, td *
        ) {
            display: none;
        }
    `)}function y(){c(window,"__inpageSkins"),t(`
        div[align="center"]:not(.buttons):has(script),
        div:has(> span[class^="adslot_"]),
        span[style="float: right;"]:has(script)
        {
            display: none !important;
        }
    `)}async function S(){let e=await l("#main_container iframe");m(e.src)}function w(){t(`
        .player-page .details-container-main .details-main-panel {
            width: 100% !important;
        }
    `)}function v(){t(`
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
    `)}function x(){t(`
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
    `)}function E(){c(window,"detectAdBlock",function(){})}function _(){t(`
        #banner {
            display: none;
        }    
    `)}function k(){t(`
        #banner, .hird {
            display: none;
        }    
    `)}function A(){t(`
        #banner, .goAdverticum, tr:has(.goAdverticum) {
            display: none;
        }
    `)}async function P(){let e=(await l("iframe.host")).src;(e!==null||e!=="")&&m(e)}function z(){document.addEventListener("DOMContentLoaded",e=>{p("th")[3].innerText="Hiba"}),t(`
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
  `)}async function T(){(await window.cookieStore.get("adfly"))?.value!=="2"&&await window.cookieStore.set("adfly","2")}async function C(){(await l("#accept-btn:not(:disabled)")).click()}function L(){t(`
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

      
    `)}var M=!0;i(r.sorozatBarat.homePage,1)&&L();i(r.sorozatBarat.homePage,0)&&(T(),_(),E());i([r.sorozatBarat.homePage,r.sorozatBarat.filmorias],0)&&C();i(r.sorozatBarat.filmorias,0)&&M&&P();i(r.sorozatBarat.homePage,0,["/video/series/"])&&k();i(r.sorozatBarat.homePage,0,["/episode/"])&&(A(),z());i(r.onlineFilmek.homePage,0)&&y();i(r.onlineFilmek.homePage,0,["/sorozat/"])&&x();i(r.onlineFilmek.homePage,0,["/film/","/sorozat/"])&&(w(),h());i(r.onlineFilmek.mozinet,0)&&(g(),v());i(r.onlineFilmek.filmvilag,0,["/get/film/","/get/sorozat"])&&M&&S();})();
