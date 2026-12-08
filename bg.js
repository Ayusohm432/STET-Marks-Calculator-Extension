chrome.action.onClicked.addListener(async ({ id: tabId }) => {
  try {
    await chrome.scripting.insertCSS({ target: { tabId }, files: ['style.css'] });
    await chrome.scripting.executeScript({ target: { tabId }, files: ['content.js'] });
  } catch (e) { console.error(e); }
});
