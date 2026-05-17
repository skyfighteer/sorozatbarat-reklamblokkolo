const isDev = process.env.NODE_ENV === 'development';

chrome.runtime.onInstalled.addListener(async details => {
    if (details.reason === "install" || isDev) {
        // current window (default values are needed)
        const { height = 0, width = 0, top = 0, left = 0 } = await chrome.windows.getCurrent();

        const MAX_HEIGHT = 800;
        const MAX_WIDTH = 650;
        
        // keep the new window inside the current one
        const windowHeight = Math.min(height, MAX_HEIGHT);
        const windowWidth = Math.min(width, MAX_WIDTH);
        
        // center the new window 
        const windowTop = Math.round(top + Math.max(0, (height - windowHeight) / 2));
        const windowLeft = Math.round(left + Math.max(0, (width - windowWidth) / 2));
        
        chrome.windows.create({
            url: chrome.runtime.getURL("welcome.html"),
            type: "popup",
            focused: true,
            height: windowHeight,
            width: windowWidth,
            top: windowTop,
            left: windowLeft
        })
   }
})