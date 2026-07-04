// background.js — FREE VERSION using Google Gemini API

const CACHE_VERSION = 'v1';
const MAX_CACHE_AGE_MS = 7 * 24 * 60 * 60 * 1000; // 7 days

function cacheKey(sha, filePath) {
  return `${CACHE_VERSION}:${sha}:${filePath}`.slice(0, 100);
}

async function getCached(key) {
  try {
    const result = await chrome.storage.local.get(key);
    const entry = result[key];
    if (!entry) return null;

    if (Date.now() - entry.timestamp > MAX_CACHE_AGE_MS) {
      chrome.storage.local.remove(key);
      return null;
    }
    return entry.data;
  } catch { return null; }
}

async function setCache(key, data) {
  try {
    await chrome.storage.local.set({
      [key]: { data, timestamp: Date.now() }
    });
    pruneCache();
  } catch (e) {
    console.warn('Cache write failed:', e);
  }
}

async function pruneCache() {
  const all = await chrome.storage.local.get(null);
  const entries = Object.entries(all)
    .filter(([k]) => k.startsWith(CACHE_VERSION))
    .sort((a, b) => a[1].timestamp - b[1].timestamp);

  if (entries.length > 150) {
    const toRemove = entries.slice(0, 50).map(([k]) => k);
    chrome.storage.local.remove(toRemove);
  }
}

chrome.runtime.onMessage.addListener((msg, sender, sendResponse) => {
  if (msg.type === 'EXPLAIN_FILE') {
    handleExplain(msg).then(sendResponse);
    return true;
  }
});

async function handleExplain({ content, filePath, language, sha }) {
  const key = cacheKey(sha, filePath);

  // Cache hit
  const cached = await getCached(key);
  if (cached) return { ...cached, fromCache: true };

  const { apiKey, apiProvider } = await chrome.storage.local.get(['apiKey', 'apiProvider']);
  if (!apiKey) return { error: 'no-key' };

  const truncated = content.length > 6000
    ? content.slice(0, 6000) + '\n\n[...file truncated for analysis]'
    : content;

  const prompt = buildPrompt(truncated, filePath, language);

  try {
    let result;

    // Use Gemini API (FREE)
    if (apiProvider === 'gemini' || !apiProvider) {
      result = await callGeminiAPI(apiKey, prompt);
    }
    // Use Anthropic API (paid)
    else if (apiProvider === 'anthropic') {
      result = await callAnthropicAPI(apiKey, prompt);
    }

    if (!result) {
      return { error: 'api-failed', detail: 'No response from API' };
    }

    await setCache(key, result);
    return { ...result, fromCache: false };

  } catch (e) {
    return { error: 'api-failed', detail: e.message };
  }
}

// Google Gemini API (FREE)
async function callGeminiAPI(apiKey, prompt) {
  const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${apiKey}`;

  const res = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      contents: [{
        parts: [{ text: prompt }]
      }],
      generationConfig: {
        temperature: 0.3,
        maxOutputTokens: 1000
      }
    })
  });

  const data = await res.json();

  if (data.error) {
    throw new Error(data.error.message || 'Gemini API error');
  }

  const text = data.candidates?.[0]?.content?.parts?.[0]?.text;
  if (!text) {
    throw new Error('No response from Gemini');
  }

  // Extract JSON from response (sometimes Gemini adds markdown)
  const jsonMatch = text.match(/\{[\s\S]*\}/);
  const jsonText = jsonMatch ? jsonMatch[0] : text;

  return JSON.parse(jsonText);
}

// Anthropic Claude API (paid, but $5 free credits)
async function callAnthropicAPI(apiKey, prompt) {
  const res = await fetch('https://api.anthropic.com/v1/messages', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-api-key': apiKey,
      'anthropic-version': '2023-06-01'
    },
    body: JSON.stringify({
      model: 'claude-haiku-4-5-20251001',
      max_tokens: 600,
      messages: [{ role: 'user', content: prompt }]
    })
  });

  const data = await res.json();

  if (data.error) {
    throw new Error(data.error.message || 'Anthropic API error');
  }

  const raw = data.content?.[0]?.text ?? '{}';
  return JSON.parse(raw);
}

function buildPrompt(code, filePath, language) {
  return `You are a senior developer explaining code to a curious developer.
Analyze this ${language} file and respond ONLY with valid JSON, no markdown, no extra text.

File: ${filePath}

\`\`\`${language}
${code}
\`\`\`

JSON format:
{
  "what": "2-3 sentences: what this file does in plain English",
  "why": "1-2 sentences: why this file exists, what problem it solves",
  "key_parts": [
    { "name": "function or class name", "does": "one sentence explanation" }
  ],
  "dependencies": ["list of key imports/modules it relies on"],
  "breaks_if_removed": "1 sentence: what would stop working without this file",
  "watch_out": "1 sentence: any gotcha, side effect, or non-obvious behaviour (null if none)",
  "complexity": "low | medium | high"
}

Key parts: max 4 items, only the most important functions/classes.`;
}
