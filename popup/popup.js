// popup.js

const apiKeyInput = document.getElementById('apiKey');
const saveBtn = document.getElementById('saveBtn');
const status = document.getElementById('status');

// Load existing API key
chrome.storage.local.get('apiKey', (result) => {
  if (result.apiKey) {
    apiKeyInput.value = result.apiKey;
  }
});

// Save API key
saveBtn.addEventListener('click', async () => {
  const apiKey = apiKeyInput.value.trim();

  if (!apiKey) {
    showStatus('Please enter an API key', 'error');
    return;
  }

  if (!apiKey.startsWith('sk-ant-')) {
    showStatus('Invalid API key format. Should start with sk-ant-', 'error');
    return;
  }

  try {
    await chrome.storage.local.set({ apiKey });
    showStatus('API key saved successfully!', 'success');

    // Clear success message after 2 seconds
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
