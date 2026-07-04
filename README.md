# GitHub Explainer

A Chrome extension that provides AI-powered explanations of GitHub source files. Click "Explain" on any file page to get a detailed breakdown of what it does, why it exists, and key components.

## Features

- **Free to Use** - Google Gemini API with 1,500 free requests per day
- **Smart Caching** - SHA-based cache ensures instant explanations for revisited files
- **Native UI** - Seamless sidebar matching GitHub's interface with dark mode support
- **Intelligent Parsing** - Multiple extraction strategies handle all GitHub file views
- **Comprehensive Analysis** - Purpose, key functions, dependencies, complexity ratings, and warnings
- **Zero Configuration** - Works immediately after adding API key

## Installation

1. Clone or download this repository
2. Open Chrome and navigate to `chrome://extensions`
3. Enable **Developer mode** (toggle in top-right)
4. Click **Load unpacked** and select the `github-explainer` folder

## Setup

### Get API Key

**Google Gemini (Recommended)**
1. Visit https://aistudio.google.com/app/apikey
2. Sign in with Google account
3. Click "Create API key in new project"
4. Copy key (starts with `AIza`)

**Anthropic (Alternative)**
1. Visit https://console.anthropic.com/settings/keys
2. Sign up and create API key
3. Copy key (starts with `sk-ant-`)
4. Receive $5 in free credits

### Configure Extension

1. Click extension icon in Chrome toolbar
2. Select API provider (Gemini or Anthropic)
3. Paste API key
4. Click "Save"

## Usage

1. Navigate to any GitHub file (e.g., `github.com/user/repo/blob/main/file.js`)
2. Click the **Explain** button in the file toolbar
3. View detailed explanation in sidebar

## Explanation Structure

Each explanation includes:

- **What it does** - Overview of file purpose
- **Why it exists** - Problem it solves
- **Key parts** - Important functions and classes
- **Dependencies** - External modules used
- **Impact analysis** - What breaks if removed
- **Watch out** - Gotchas and non-obvious behavior
- **Complexity** - Low/Medium/High rating

## Architecture

### Project Structure

```
github-explainer/
├── manifest.json              # Extension configuration
├── background.js              # Service worker with API and caching
├── content.js                 # GitHub page integration
├── sidebar.css                # Sidebar styling
└── popup/
    ├── popup-free.html       # Extension popup UI
    └── popup-free.js         # Settings management
```

### Technical Details

- **Chrome Extension Manifest V3**
- **Google Gemini 1.5 Flash** - Primary AI model
- **Anthropic API** - Alternative provider
- **Vanilla JavaScript** - No dependencies
- **Chrome Storage API** - Local caching

### Caching

- First request: 1-2 seconds
- Cached requests: <50ms
- Duration: 7 days
- Automatic pruning: 150 entry limit

## API Limits

| Provider | Daily Limit | Cost |
|----------|-------------|------|
| Google Gemini | 1,500 requests | Free |
| Anthropic | Unlimited | $5 free, then $0.001/file |

## Configuration

### Switching Providers

1. Click extension icon
2. Select different provider
3. Enter corresponding API key
4. Save

### Clear Cache

Open DevTools console:
```javascript
chrome.storage.local.clear()
```

## Troubleshooting

**Button doesn't appear**
- Extension only works on GitHub file pages
- URL must match pattern: `github.com/*/*/blob/*`

**"Add your API key" error**
- Click extension icon
- Enter valid API key
- Click Save

**"Analysis failed" error**
- Verify API key is correct
- Check remaining quota/credits
- Review browser console for errors

**Extension not loading**
- Check `chrome://extensions` for errors
- Verify all files are present
- Try reloading extension

## Contributing

Contributions welcome. See CONTRIBUTING.md for guidelines.

Priority areas:
- Additional AI provider support
- Browser compatibility (Firefox, Edge)
- Performance optimizations
- Accessibility improvements

## License

MIT License - see LICENSE file for details

## Documentation

- **CHECKLIST.md** - Setup checklist
- **TESTING.md** - Testing guide
- **PUBLISHING.md** - Chrome Web Store publishing
- **FREE-SETUP.md** - Gemini API setup

## Author

[nehasultann](https://github.com/nehasultann)
