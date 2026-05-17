export async function sb_bypassAdfly() {
    const adfly = (await window.cookieStore.get("adfly"))?.value; // = undefined | 1 | 2

    // sorozatbarat expects the cookie to be 2 or more to skip adfly for 6 hours
    // setting it manually to avoid watching the ads
    if (adfly !== "2") {
        await window.cookieStore.set("adfly", "2");
    }
}