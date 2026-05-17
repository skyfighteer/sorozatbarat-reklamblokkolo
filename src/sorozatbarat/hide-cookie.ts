import { arrive } from "../utils"

export async function sb_hideCookie() {
    // it is disabled until a while that's why we have the selector
    const cookieButton = await arrive("#accept-btn:not(:disabled)");
    cookieButton.click();
}