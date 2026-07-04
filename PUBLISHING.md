# Publishing to Chrome Web Store

## Prerequisites

Before publishing, you need:
- [ ] **Icon file** (`icons/icon128.png`) - **REQUIRED**
- [ ] **Tested extension** - Works perfectly in local testing
- [ ] **$5 one-time fee** - Chrome developer registration
- [ ] **Google account**

---

## Step-by-Step Publishing Guide

### Step 1: Prepare Assets

#### Required Icons (Add these to pass review):

You actually need **multiple icon sizes**. Update your folder:

```
icons/
├── icon16.png    (16x16)
├── icon48.png    (48x48)
├── icon128.png   (128x128)
```

**Update manifest.json** to include all icons:
```json
{
  "icons": {
    "16": "icons/icon16.png",
    "48": "icons/icon48.png",
    "128": "icons/icon128.png"
  }
}
```

#### Screenshot Requirements:
- Take 1-5 screenshots of extension in action
- Size: 1280x800 or 640x400
- Show: Button on GitHub, sidebar with explanation

### Step 2: Create ZIP Package

**Windows:**
1. Select all files in `github-explainer` folder
2. Right-click → "Send to" → "Compressed (zipped) folder"
3. Name it: `github-explainer-v1.0.zip`

**OR via Command Line:**
```bash
cd c:\Users\Neha\Desktop\project\github-explainer
# Make sure you're inside the folder
# Don't include the parent folder in the zip
```

**Important:** The ZIP should contain the files directly, NOT a folder inside a zip:
```
✅ Correct:
  github-explainer.zip
    ├── manifest.json
    ├── background.js
    └── ...

❌ Wrong:
  github-explainer.zip
    └── github-explainer/
        ├── manifest.json
        └── ...
```

### Step 3: Register as Chrome Developer

1. Go to: https://chrome.google.com/webstore/devconsole
2. Sign in with your Google account
3. Click "Get started" or "Register"
4. **Pay $5 one-time registration fee**
5. Accept terms and conditions

### Step 4: Submit Extension

1. In Developer Dashboard, click **"New Item"**
2. Click **"Choose file"** → Upload your ZIP
3. Click **"Upload"**

### Step 5: Fill Out Store Listing

#### Basic Info:
- **Name:** GitHub Explainer
- **Summary:** Explains any GitHub file in plain English using AI
- **Description:**
```
Instantly understand any GitHub file with AI-powered explanations.

🚀 FEATURES:
• Click "Explain" on any GitHub file to get a plain English breakdown
• See what the file does, why it exists, and key functions
• Smart caching - explanations are instant on revisit
• Beautiful sidebar that matches GitHub's design
• Dark mode support
• Zero configuration needed

💡 HOW IT WORKS:
1. Browse to any file on GitHub
2. Click the "Explain" button
3. Get an instant breakdown including:
   - What the file does
   - Why it exists
   - Key functions/classes
   - Dependencies
   - Complexity rating
   - Important warnings

⚡ SMART & FAST:
• Uses commit SHA for intelligent caching
• Cached explanations load instantly
• Handles GitHub's single-page navigation
• Works with all file types and sizes

🔐 PRIVACY:
• Your API key is stored locally
• No data is sent to third parties
• Open source code

Requires a free Anthropic API key (get $5 free credits at console.anthropic.com)
```

#### Category:
- **Primary:** Developer Tools
- **Secondary:** Productivity

#### Language:
- English

#### Icon:
- Upload your 128x128 icon

#### Screenshots:
- Upload 1-5 screenshots showing:
  1. Explain button on GitHub
  2. Sidebar with explanation
  3. Complexity badge and sections
  4. API key setup popup

#### Promotional Images (Optional but recommended):
- Small tile: 440x280
- Marquee: 1400x560

### Step 6: Privacy & Permissions

#### Privacy Policy:
You need a privacy policy URL. Quick option:

**Create a simple privacy.md on GitHub:**
```markdown
# Privacy Policy for GitHub Explainer

Last updated: [Date]

## Data Collection
GitHub Explainer does not collect, store, or transmit any personal data.

## API Key Storage
Your Anthropic API key is stored locally in your browser using Chrome's storage API. It is never transmitted to any server other than Anthropic's API for file analysis.

## Third-Party Services
This extension uses the Anthropic API to analyze code. File content is sent to Anthropic for analysis. See Anthropic's privacy policy: https://www.anthropic.com/privacy

## Data Usage
- File content is sent to Anthropic API for analysis only
- Explanations are cached locally in your browser
- No analytics or tracking
- No data is sold or shared

## Contact
For privacy concerns, contact: [your-email]
```

Host on GitHub Pages or upload to your website.

#### Justification for Permissions:
- **storage:** Required to cache explanations and store API key locally
- **activeTab:** Required to detect GitHub file pages and inject UI
- **host_permissions (github.com):** Required to add Explain button and sidebar to GitHub

### Step 7: Publish

1. Check **"This extension is built using generative AI"** (since it uses Claude)
2. Review all information
3. Click **"Submit for Review"**
4. Wait for approval (typically 1-7 days)

---

## Review Process

### What Chrome Reviews:
- [ ] Extension does what it claims
- [ ] No malicious code
- [ ] Proper permissions justification
- [ ] Privacy policy exists
- [ ] Screenshots are accurate
- [ ] Icons are proper size

### Common Rejection Reasons:
❌ Missing privacy policy
❌ Excessive permissions
❌ Misleading screenshots
❌ Wrong icon sizes
❌ Broken functionality

### If Rejected:
1. Read rejection reason carefully
2. Fix the issues
3. Re-submit (no additional fee)

---

## After Approval

### Your Extension is Live! 🎉

- **Chrome Web Store URL:** `https://chrome.google.com/webstore/detail/[your-extension-id]`
- **Share on:** Twitter, Reddit, Product Hunt, Hacker News
- **Monitor:** Reviews and ratings
- **Update:** Submit new versions as needed

### Updating Your Extension:

1. Increment version in manifest.json (1.0 → 1.1)
2. Make your changes
3. Create new ZIP
4. Go to Developer Dashboard
5. Click your extension → "Package" tab
6. Upload new version
7. Submit for review

---

## Alternative: Private Distribution

Don't want to publish publicly? You have options:

### Option 1: Share as Unpacked
- Share the folder via Google Drive/Dropbox
- Users load it as "Load unpacked" in developer mode
- Free, no Chrome Web Store needed
- Users must have developer mode enabled

### Option 2: Host CRX File
- Package extension as .crx
- Host on your website
- Users drag & drop to install
- More user-friendly than unpacked

### Option 3: Enterprise Policy
- For companies/organizations
- Distribute via Chrome Enterprise policy
- No Web Store needed

---

## Cost Summary

| Item | Cost |
|------|------|
| Building extension | $0 (Done!) |
| Local testing | $0 |
| Chrome Developer registration | $5 (one-time) |
| Publishing | $0 |
| Updates | $0 |
| Anthropic API (for testing) | $0 (first $5 free) |

**Total to publish:** $5 one-time fee

---

## Quick Publishing Checklist

- [ ] Add all required icon sizes (16, 48, 128)
- [ ] Update manifest.json with icons
- [ ] Take 3-5 screenshots
- [ ] Test extension thoroughly
- [ ] Create ZIP file (correct structure)
- [ ] Write/host privacy policy
- [ ] Pay $5 Chrome developer fee
- [ ] Upload and fill out store listing
- [ ] Submit for review
- [ ] Wait for approval (1-7 days)
- [ ] Celebrate! 🎉

---

## Need Help?

- **Chrome Web Store Documentation:** https://developer.chrome.com/docs/webstore/
- **Extension Best Practices:** https://developer.chrome.com/docs/extensions/mv3/
- **Support:** https://groups.google.com/a/chromium.org/g/chromium-extensions
