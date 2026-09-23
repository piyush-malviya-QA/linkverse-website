// Web-owned. Opens a link in a new tab (the extension uses chrome.tabs.create).
// `background` can't be honoured by a web page; the new tab always takes focus
// unless the browser decides otherwise.
export function openUrl(url: string, _background = false): void {
  window.open(url, '_blank', 'noopener,noreferrer')
}
