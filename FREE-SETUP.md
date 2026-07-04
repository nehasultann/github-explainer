# 🆓 FREE Version Setup Guide

## You have TWO free options now!

---

## Option 1: Google Gemini (100% FREE Forever) ✅

### Why Choose Gemini:
- ✅ **Completely FREE** (no credit card ever)
- ✅ **1,500 requests per day** (more than enough)
- ✅ **Never expires**
- ✅ Good quality explanations
- ✅ Fast responses

### Get Your FREE Gemini API Key (2 minutes):

1. **Go to:** https://aistudio.google.com/app/apikey
2. **Sign in** with your Google account
3. Click **"Create API key"**
4. Click **"Create API key in new project"**
5. **Copy the key** (starts with `AIza...`)
6. Done! No credit card needed!

---

## Option 2: Anthropic Claude ($5 FREE Credits) ✅

### Why Choose Anthropic:
- ✅ **$5 in free credits** (no credit card initially)
- ✅ Good for **5,000+ explanations**
- ✅ **Best quality** explanations
- ✅ Very cheap after free credits ($0.001 per file)

### Get Your Anthropic API Key (2 minutes):

1. **Go to:** https://console.anthropic.com
2. **Sign up** (no credit card required)
3. Go to **Settings → API Keys**
4. Click **"Create Key"**
5. **Copy the key** (starts with `sk-ant-...`)
6. Get $5 free credits automatically!

---

## 🔧 Switch to FREE Version (1 minute)

You need to replace 2 files to enable the FREE version:

### Step 1: Update manifest.json

Open `manifest.json` and change the popup line:

**Find this:**
```json
"action": {
  "default_popup": "popup/popup.html"
}
```

**Replace with:**
```json
"action": {
  "default_popup": "popup/popup-free.html"
}
```

### Step 2: Update background.js

**Rename files:**
1. Rename `background.js` to `background-old.js` (backup)
2. Rename `background-free.js` to `background.js`

**OR just replace content:**
- Delete everything in `background.js`
- Copy everything from `background-free.js` into `background.js`

### Step 3: Reload Extension

1. Go to `chrome://extensions`
2. Find "GitHub Explainer"
3. Click the **reload icon** (circular arrow)
4. Done!

---

## 🚀 Quick Setup After Switching

1. **Click extension icon** in Chrome toolbar
2. **Choose provider:** Google Gemini (or Anthropic)
3. **Paste API key**
4. Click **"Save API Key"**
5. **Test it!** Go to any GitHub file and click "Explain"

---

## 📊 Comparison

| Feature | Google Gemini | Anthropic Claude |
|---------|---------------|------------------|
| **Cost** | FREE forever | $5 free, then $0.001/file |
| **Credit Card** | Not needed | Not needed initially |
| **Daily Limit** | 1,500 requests | No limit (pay per use) |
| **Quality** | Good | Excellent |
| **Speed** | Fast | Very fast |
| **Best For** | Heavy daily use | Best quality |

---

## 🎯 Recommendation

### For You (Want FREE):
**Choose Google Gemini** ✅
- No credit card ever
- 1,500 requests/day is plenty (that's 45,000/month!)
- Perfect for personal use

### If You Want Best Quality:
**Choose Anthropic Claude**
- $5 free credits lasts months
- Better explanations
- Only pay after using 5,000+ explanations

---

## ⚡ Quick Start (FREE Version)

### With Google Gemini (Recommended):

```
1. Get Gemini API key: https://aistudio.google.com/app/apikey
2. Switch to FREE version (replace 2 files above)
3. Reload extension in Chrome
4. Click extension → Select "Gemini" → Paste key
5. Test on GitHub!
```

**Total time:** 5 minutes  
**Total cost:** $0 forever ✅

---

## 🐛 Troubleshooting

### "Invalid API key format"
- **Gemini keys** start with `AIza`
- **Anthropic keys** start with `sk-ant-`
- Make sure you selected the right provider

### "API error" or rate limit
- **Gemini:** 1,500 requests/day limit
- **Solution:** Wait until tomorrow or switch to Anthropic

### Extension not working after switch
- Go to `chrome://extensions`
- Click reload icon on GitHub Explainer
- Clear cache: Click extension → Remove all data → Re-add API key

---

## 💡 Pro Tips

1. **Start with Gemini** - It's completely free and unlimited (1500/day)
2. **Cache is your friend** - Same file = instant, no API call
3. **Switch anytime** - Change provider in popup settings
4. **Both are fast** - Gemini is actually faster than Claude

---

## 📁 What Changed

**Original version:**
- `popup/popup.html` - Single provider (Anthropic)
- `background.js` - Anthropic API only

**FREE version:**
- `popup/popup-free.html` - Choose provider (Gemini or Anthropic)
- `background-free.js` - Supports both APIs
- Same content.js and sidebar.css (no changes needed)

---

## ✅ Summary

**You now have:**
- ✅ Original version (Anthropic only)
- ✅ FREE version (Gemini + Anthropic)

**Choose one:**
- **Want FREE forever?** Use FREE version with Gemini
- **Want best quality?** Use either version with Anthropic ($5 free)

**My recommendation:** Use FREE version with Gemini - it's perfect! 🎉
