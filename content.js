// content.js — file content extraction

function extractFileContent() {
  // Strategy 1: standard rendered code table (most files)
  const codeLines = document.querySelectorAll('td.blob-code');
  if (codeLines.length > 0) {
    return Array.from(codeLines)
      .map(td => td.innerText)
      .join('\n')
      .trim();
  }

  // Strategy 2: newer GitHub code view (react-based)
  const codeView = document.querySelector('[data-testid="blob-content"]');
  if (codeView) {
    return codeView.innerText.trim();
  }

  // Strategy 3: raw URL fallback for large files / unrecognised renders
  // Convert: github.com/user/repo/blob/main/file.js
  //      to: raw.githubusercontent.com/user/repo/main/file.js
  return null; // signal to use raw URL fetch instead
}

function getRawUrl() {
  return window.location.href
    .replace('github.com', 'raw.githubusercontent.com')
    .replace('/blob/', '/');
}

function getFileMeta() {
  // File path from breadcrumb
  const breadcrumb = document.querySelector('.breadcrumb, [aria-label="Breadcrumb"]');
  const filePath = breadcrumb?.innerText?.trim() ?? window.location.pathname;

  // Language from the file badge GitHub shows
  const langBadge = document.querySelector('[data-language]');
  const language = langBadge?.dataset?.language
    ?? window.location.pathname.split('.').pop()
    ?? 'unknown';

  // Commit SHA — used as cache key (changes = new explanation needed)
  const commitLink = document.querySelector('.commit-tease-sha, [data-testid="latest-commit-details"] a');
  const sha = commitLink?.href?.split('/').pop()?.slice(0, 8) ?? 'no-sha';

  return { filePath, language, sha };
}

// content.js — UI injection

function injectExplainButton() {
  // Find GitHub's file action toolbar
  const toolbar = document.querySelector(
    '.file-actions, [data-testid="file-actions-toolbar"], .Box-header .d-flex'
  );
  if (!toolbar || document.getElementById('gh-explainer-btn')) return;

  const btn = document.createElement('button');
  btn.id = 'gh-explainer-btn';
  btn.className = 'btn btn-sm';
  btn.innerHTML = `<svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor" style="vertical-align:-2px;margin-right:4px"><path d="M8 1.5a6.5 6.5 0 100 13 6.5 6.5 0 000-13zM0 8a8 8 0 1116 0A8 8 0 010 8zm9 3a1 1 0 11-2 0 1 1 0 012 0zm-.25-6.25a.75.75 0 00-1.5 0v3.5a.75.75 0 001.5 0v-3.5z"/></svg>Explain`;
  btn.addEventListener('click', triggerExplain);

  toolbar.prepend(btn);
}

function injectSidebar() {
  if (document.getElementById('gh-explainer-sidebar')) return;

  const sidebar = document.createElement('div');
  sidebar.id = 'gh-explainer-sidebar';
  sidebar.innerHTML = `
    <div class="ghe-header">
      <span class="ghe-title">File explanation</span>
      <button class="ghe-close" id="ghe-close">✕</button>
    </div>
    <div class="ghe-body" id="ghe-body">
      <div class="ghe-loading" id="ghe-loading" style="display:none">
        <div class="ghe-spinner"></div>
        <span>Analysing file...</span>
      </div>
      <div id="ghe-content"></div>
    </div>
  `;
  document.body.appendChild(sidebar);

  document.getElementById('ghe-close').addEventListener('click', () => {
    sidebar.classList.remove('open');
  });
}

async function triggerExplain() {
  const btn = document.getElementById('gh-explainer-btn');
  const sidebar = document.getElementById('gh-explainer-sidebar');
  const loading = document.getElementById('ghe-loading');
  const content = document.getElementById('ghe-content');

  sidebar.classList.add('open');
  loading.style.display = 'flex';
  content.innerHTML = '';
  btn.disabled = true;

  const meta = getFileMeta();
  let fileContent = extractFileContent();

  // Fallback: fetch raw if DOM extraction failed
  if (!fileContent) {
    try {
      const res = await fetch(getRawUrl());
      fileContent = await res.text();
    } catch {
      renderError('Could not read file content.');
      btn.disabled = false;
      return;
    }
  }

  chrome.runtime.sendMessage(
    { type: 'EXPLAIN_FILE', content: fileContent, ...meta },
    (result) => {
      loading.style.display = 'none';
      btn.disabled = false;

      if (result?.error) {
        renderError(result.error === 'no-key'
          ? 'Add your API key via the extension popup.'
          : 'Analysis failed. Try again.');
        return;
      }
      renderResult(result);
    }
  );
}

function renderResult(r) {
  const content = document.getElementById('ghe-content');
  const complexityColor = { low: '#1D9E75', medium: '#BA7517', high: '#E24B4A' };

  content.innerHTML = `
    <div class="ghe-badge" style="background:${complexityColor[r.complexity]}20;color:${complexityColor[r.complexity]}">
      ${r.complexity} complexity
      ${r.fromCache ? '<span class="ghe-cache-tag">cached</span>' : ''}
    </div>

    <div class="ghe-section">
      <div class="ghe-label">What it does</div>
      <div class="ghe-text">${r.what}</div>
    </div>

    <div class="ghe-section">
      <div class="ghe-label">Why it exists</div>
      <div class="ghe-text">${r.why}</div>
    </div>

    ${r.key_parts?.length ? `
    <div class="ghe-section">
      <div class="ghe-label">Key parts</div>
      ${r.key_parts.map(p => `
        <div class="ghe-part">
          <code class="ghe-fn">${p.name}</code>
          <span class="ghe-fn-desc">${p.does}</span>
        </div>
      `).join('')}
    </div>` : ''}

    <div class="ghe-section">
      <div class="ghe-label">Remove it and...</div>
      <div class="ghe-text ghe-breaks">${r.breaks_if_removed}</div>
    </div>

    ${r.watch_out ? `
    <div class="ghe-section">
      <div class="ghe-label">Watch out</div>
      <div class="ghe-text ghe-warn">${r.watch_out}</div>
    </div>` : ''}

    ${r.dependencies?.length ? `
    <div class="ghe-section">
      <div class="ghe-label">Depends on</div>
      <div class="ghe-deps">${r.dependencies.map(d => `<code class="ghe-dep">${d}</code>`).join('')}</div>
    </div>` : ''}
  `;
}

function renderError(msg) {
  document.getElementById('ghe-loading').style.display = 'none';
  document.getElementById('ghe-content').innerHTML =
    `<div class="ghe-error">${msg}</div>`;
}

// Initial injection
injectSidebar();
injectExplainButton();

// Re-inject on GitHub SPA navigation
let lastUrl = location.href;
const navObserver = new MutationObserver(() => {
  if (location.href !== lastUrl) {
    lastUrl = location.href;

    // Only act on file pages
    if (location.pathname.includes('/blob/')) {
      // Small delay — GitHub needs time to render the new file DOM
      setTimeout(() => {
        injectExplainButton();
        // Close sidebar when navigating to a new file
        document.getElementById('gh-explainer-sidebar')
          ?.classList.remove('open');
      }, 800);
    }
  }
});

navObserver.observe(document.body, { childList: true, subtree: true });
