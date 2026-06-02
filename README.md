# iMorgan Tab Hub

iMorgan Tab Hub is a Chrome Manifest V3 extension for managing open tabs, bookmark-bar links, frequent sites, and local productivity shortcuts from the new-tab page.

It is adapted from [Tab Out](https://github.com/zarazhangrui/tab-out) and customized for iMorgan's knowledge-work workflow.

## Features

- New-tab dashboard for currently open Chrome tabs
- Workflow-based grouping for client projects, AI/Codex tools, training research, and marketing content
- Frequent-sites panel based on recent Chrome history
- Bookmark-bar classification with card-style category panels
- Bookmark modal with link cards and one-click "remove bookmark"
- Left floating dock for VS Code, Obsidian, Codex, DeepSeek, Kimi, YouTube, Canva, Google, Get笔记, and HiAI
- Local-only data processing through Chrome extension APIs
- Apple-inspired visual style

## Install

1. Open Chrome and go to `chrome://extensions`
2. Enable Developer mode
3. Click Load unpacked
4. Select the `extension/` folder
5. Open a new tab

## Permissions

The extension uses:

- `tabs`: read and manage open tabs
- `bookmarks`: read and remove bookmarks from the dashboard
- `history`: calculate frequent sites and bookmark usage
- `storage`: save "later" items locally

Data stays local in Chrome. No server is used.

## Development

This project does not require a build step. The Chrome extension is the `extension/` directory.

Use `extension/demo.html` for a static demo with mocked Chrome APIs.

## Attribution

Based on [Tab Out](https://github.com/zarazhangrui/tab-out), originally created by Zara Zhangrui.

## License

MIT
