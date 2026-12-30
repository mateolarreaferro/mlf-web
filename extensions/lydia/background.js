// The toolbar button opens Lydia in the side panel, where it keeps playing while
// you browse. Browsers without a side panel get a small window of their own.
if (chrome.sidePanel) {
  chrome.sidePanel.setPanelBehavior({ openPanelOnActionClick: true }).catch(() => {});
} else {
  chrome.action.onClicked.addListener(() => {
    chrome.windows.create({ url: "panel.html", type: "popup", width: 420, height: 720 });
  });
}
