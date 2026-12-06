
chrome.runtime.onInstalled.addListener(() => {

    chrome.contextMenus.create({
        id: "translate-darija",
        title: "Translate to Darija",
        contexts: ["selection"]
    });

});

chrome.contextMenus.onClicked.addListener(async (info, tab) => {

    if (info.menuItemId === "translate-darija") {

        await chrome.storage.local.set({
            selectedText: info.selectionText || ""
        });

        if (tab && tab.windowId !== undefined) {
            await chrome.sidePanel.open({
                windowId: tab.windowId
            });
        }

    }

});
