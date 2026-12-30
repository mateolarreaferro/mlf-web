# Lydia, the browser extension

Ambient music that does not repeat, in a panel beside any page you browse:
Mateo Larrea Ferro's Lydia (mateolarreaferro.com/lydia). Press the toolbar
button and the panel opens; press Play and it keeps playing while you move
between tabs, for as long as the panel stays open.

Install it in Chrome, Edge or Brave without the store:

1. Download `lydia-extension.zip` from mateolarreaferro.com/lydia and unzip it.
2. Open `chrome://extensions` (or `edge://extensions`) and turn on
   Developer mode.
3. Press "Load unpacked" and choose the unzipped folder.

Files: `manifest.json` (Manifest V3), `background.js` (opens the side panel, or
a small window in browsers without one), `panel.html` (a frame showing
mateolarreaferro.com/lydia). The player is loaded from the site, so it needs a
connection; nothing else leaves the browser. The only permission is `sidePanel`.

The site serves the zip built from this folder; `npm run sync:demos -- lydia`
rebuilds it, or by hand:
`cd extensions/lydia && zip -r ../../public/lydia/lydia-extension.zip . -x README.md`
