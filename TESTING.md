# Testing & Installation Guide

## Local Testing (No Publishing Required)

### 1. Load Extension in Chrome

1. Open Chrome and go to: `chrome://extensions`
2. Enable **Developer mode** (toggle in top-right corner)
3. Click **"Load unpacked"**
4. Navigate to and select your `github-explainer` folder
5. Extension is now loaded! You'll see it in your extensions list

### 2. Configure API Key

1. Click the extension icon in Chrome toolbar (puzzle piece icon)
2. Find "GitHub Explainer" and click it
3. A popup appears asking for your API key
4. Paste your Anthropic API key (from console.anthropic.com/settings/keys)
5. Click "Save API Key"
6. You should see "API key saved successfully!"

### 3. Test on GitHub

**Try these test files:**

1. **Small file test:**
   - Go to: https://github.com/expressjs/express/blob/master/lib/application.js
   - You should see an "Explain" button appear in the file toolbar
   - Click it → sidebar slides in → analysis appears

2. **Medium file test:**
   - Go to: https://github.com/facebook/react/blob/main/packages/react/src/React.js
   - Click "Explain" → should work and show cached badge on revisit

3. **Large file test:**
   - Find any large file (>6000 chars)
   - Extension will analyze first 6000 chars

### 4. Test Features

- ✅ **Caching:** Click explain on same file twice → second time shows "[cached]" badge
- ✅ **Navigation:** Browse to different files → button re-appears on each file
- ✅ **Dark mode:** Switch GitHub to dark theme → sidebar should match
- ✅ **Error handling:** Revoke API key → should show error message
- ✅ **Close sidebar:** Click X button → sidebar slides out

### 5. Check Developer Console (Optional)

1. On any GitHub file page, press `F12` to open DevTools
2. Go to Console tab
3. Look for any errors (there shouldn't be any)
4. Network tab should show API call to `api.anthropic.com` (only on first explain, not on cached)

---

## Common Issues & Fixes

### ❌ "Explain" button doesn't appear
- **Fix:** Make sure you're on a GitHub **file page** (URL must contain `/blob/`)
- **Not:** Repo homepage, PR pages, or issue pages

### ❌ "Add your API key via extension popup"
- **Fix:** Click extension icon → enter valid API key starting with `sk-ant-`

### ❌ "Analysis failed. Try again."
- **Fix 1:** Check API key is correct at console.anthropic.com
- **Fix 2:** Check you have credits remaining
- **Fix 3:** Check browser console for detailed error

### ❌ Sidebar is blank or stuck loading
- **Fix:** Refresh the page and try again
- **Check:** DevTools console for JavaScript errors

### ❌ Extension not loading at all
- **Fix:** Make sure all files are in correct structure
- **Check:** `chrome://extensions` shows no errors
- **Try:** Remove and re-load the unpacked extension

---

## Debugging Tips

### Check Storage
```javascript
// In DevTools console on any page:
chrome.storage.local.get(null, (data) => console.log(data));
// Should show apiKey and cached explanations
```

### Clear Cache
```javascript
// In DevTools console:
chrome.storage.local.clear();
// Clears all cached explanations and API key
```

### Check Permissions
- Go to `chrome://extensions`
- Click "Details" on GitHub Explainer
- Scroll to "Site access" → should show "On specific sites"
- Check that `https://github.com/*` is listed

---

## Performance Monitoring

### Check API Usage
1. Go to https://console.anthropic.com/settings/usage
2. See how many requests you've made
3. Monitor credit consumption

### Check Cache Hit Rate
- First time explaining a file: ~500ms delay
- Cached files: Instant (<50ms)
- Navigate away and back: Should still be cached

---

## Success Checklist

- [ ] Extension loads without errors in `chrome://extensions`
- [ ] API key saves successfully
- [ ] "Explain" button appears on GitHub file pages
- [ ] Clicking button opens sidebar with loading spinner
- [ ] Analysis appears with all sections (what, why, key parts, etc.)
- [ ] Complexity badge shows (low/medium/high)
- [ ] Second click on same file shows "[cached]" badge
- [ ] Sidebar closes with X button
- [ ] Dark mode works
- [ ] Navigation to new file works (button re-appears)

---

## Next Steps After Testing

### Option 1: Use Privately
- Keep it loaded in developer mode
- Share the folder with friends/colleagues
- Free to use, no publishing needed

### Option 2: Publish to Chrome Web Store
- See PUBLISHING.md for step-by-step guide
- Requires $5 one-time developer fee
- Makes it available to everyone

### Option 3: Share Source Code
- Upload to GitHub
- Others can load unpacked
- Open source contribution
