# Tab to New Window

A Firefox toolbar button that moves the current tab into a new window.
If several tabs are selected (Ctrl/Cmd-click), they all move together.
Shortcut: Alt+Shift+N (Option+Shift+N on Mac). To change it, go to
about:addons → gear menu → Manage Extension Shortcuts.

## Try it
about:debugging → This Firefox → Load Temporary Add-on → pick `manifest.json`.

## Install permanently
1. `./build.sh` → creates `tab-to-new-window.zip`
2. Go to https://addons.mozilla.org/developers/addon/submit/distribution, choose
   **On your own**, and upload the zip.
3. Download the signed `.xpi` and open it in Firefox.
4. Pin the button: puzzle-piece menu → gear next to the add-on → Pin to Toolbar.

Bump `version` in manifest.json before uploading again.

## License

MIT. See `LICENSE`.
