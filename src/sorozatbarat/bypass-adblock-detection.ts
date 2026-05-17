import { freezeProperty } from "../utils"

export function sb_bypassAdblockDetection() {
    freezeProperty(window, 'detectAdBlock', function() {});
}