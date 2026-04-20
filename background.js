/* =====================================================
   PS Sales Cockpit — Background Service Worker
   Hält den Extension-Kontext aktiv und reagiert auf
   erste Installation (Onboarding-SharePoint öffnen).
   ===================================================== */

chrome.runtime.onInstalled.addListener((details) => {
  if (details.reason === "install") {
    chrome.tabs.create({
      url: "https://tuev-sued.sharepoint.com/sites/AIHUB"
    });
  }
});
