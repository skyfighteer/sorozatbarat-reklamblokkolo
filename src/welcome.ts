import { $ } from "./utils";

window.onload = async () => {
    $("#install").addEventListener("click", async () => {
        await chrome.tabs.create({
            url: "https://chromewebstore.google.com/detail/ublock-origin-lite/ddkjiahejlhfcafbddmgiahcphecmpfh"
        })

        window.close();
    })
}