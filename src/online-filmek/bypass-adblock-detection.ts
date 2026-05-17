import { freezeProperty } from "../utils";

export function of_bypassAdblockDetection() {
  freezeProperty(window, "adblock-hunter", {
    "isAdblocking": function() {
      return new Promise(resolve => resolve(false));
    }
  })
}