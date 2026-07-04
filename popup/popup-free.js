// popup-free.js

const providerSelect = document.getElementById('provider');
const apiKeyInput = document.getElementById('apiKey');
const saveBtn = document.getElementById('saveBtn');
const status = document.getElementById('status');
const geminiLink = document.getElementById('geminiLink');
const anthropicLink = document.getElementById('anthropicLink');

// Load existing settings
chrome.storage.local.get(['apiKey', 'apiProvider'], (result) => {
  if (result.apiKey) {
    apiKeyInput.value = result.apiKey;
  }
  if (result.apiProvider) {
    providerSelect.value = result.apiProvider;
  }
  updateLinks();
});

// Update link visibility based on provider
providerSelect.addEventListener('change', () => {
  updateLinks();
  apiKeyInput.value = ''; // Clear key when switching
});

function updateLinks() {
  const provider = providerSelect.value;
  if (provider === 'gemini') {
    geminiLink.style.display = 'block';
    anthropicLink.style.display = 'none';
    apiKeyInput.placeholder = 'AIza...';
  } else {
    geminiLink.style.display = 'none';
    anthropicLink.style.display = 'block';
    apiKeyInput.placeholder = 'sk-ant-...';
  }
}

// Save settings
saveBtn.addEventListener('click', async () => {
  const apiKey = apiKeyInput.value.trim();
  const provider = providerSelect.value;

  if (!apiKey) {
    showStatus('Please enter an API key', 'error');
    return;
  }

  // Validate API key format
  if (provider === 'gemini' && !apiKey.startsWith('AIza')) {
    showStatus('Invalid Gemini API key format. Should start with AIza', 'error');
    return;
  }

  if (provider === 'anthropic' && !apiKey.startsWith('sk-ant-')) {
    showStatus('Invalid Anthropic API key format. Should start with sk-ant-', 'error');
    return;
  }

  try {
    await chrome.storage.local.set({
      apiKey,
      apiProvider: provider
    });

    const providerName = provider === 'gemini' ? 'Gemini (FREE)' : 'Anthropic';
    showStatus(`${providerName} API key saved!`, 'success');

    setTimeout(() => {
      status.style.display = 'none';
    }, 2000);
  } catch (e) {
    showStatus('Failed to save API key', 'error');
  }
});

// Enter key to save
apiKeyInput.addEventListener('keypress', (e) => {
  if (e.key === 'Enter') {
    saveBtn.click();
  }
});

function showStatus(message, type) {
  status.textContent = message;
  status.className = `status ${type}`;
  status.style.display = 'block';
}
