// Move the tab the button was clicked in (or the active tab, via the shortcut)
// into a brand-new window. Highlighted (multi-selected) tabs move together.
browser.action.onClicked.addListener(async (tab) => {
  const selected = await browser.tabs.query({ windowId: tab.windowId, highlighted: true });
  const ids = selected.length > 1 ? selected.map((t) => t.id) : [tab.id];

  const win = await browser.windows.create({ tabId: ids[0] });
  if (ids.length > 1) {
    await browser.tabs.move(ids.slice(1), { windowId: win.id, index: -1 });
  }
});
