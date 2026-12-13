# Changelog

## [1.0.0] - 2025-01-01
### Added
- Initial release of Expo React Native DevTools

## [1.0.1] - 2025-11-25
### Added
- Updated the extension for Updated React Native Version

## [1.0.2] - 2026-12-13
### Added
- Empty-state message in `options/index.html` when `/json/list` returns no connected devices.
- Uninstall feedback survey URL (`chrome.runtime.setUninstallURL`).

### Fixed
- Added `declarativeNetRequestWithHostAccess` session rule and WebSocket `host_permissions` (`ws://*/*`, `wss://*/*`) to rewrite the `Origin` header to `http://127.0.0.1:8081` for `/inspector/` requests over Expo/ngrok tunnel URLs (`exp.direct`, `ngrok.io`, `ngrok-free.app`, `ngrok.app`).
- Trimmed whitespace on popup URL input.
