const $ = (id) => document.getElementById(id);

chrome.storage.local.get(['name', 'scroll', 'saveAs', 'status']).then((s) => {
  if (s.name) $('name').value = s.name;
  if ('scroll' in s) $('scroll').checked = s.scroll;
  if ('saveAs' in s) $('saveAs').checked = s.saveAs;
  $('status').textContent = s.status || '';
});

chrome.storage.onChanged.addListener((c) => {
  if (c.status) $('status').textContent = c.status.newValue;
});

$('go').onclick = async () => {
  let name = $('name').value.trim().replace(/[\\/:*?"<>|]+/g, '-') || 'phu-de';
  if (!name.toLowerCase().endsWith('.json')) name += '.json';
  const options = { name, scroll: $('scroll').checked, saveAs: $('saveAs').checked };
  await chrome.storage.local.set(options);
  const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
  chrome.runtime.sendMessage({ tabId: tab.id, ...options });
};
