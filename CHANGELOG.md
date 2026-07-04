# Changelog

All notable changes to GitHub Explainer will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [1.0.0] - 2026-07-04

### Added
- Initial release of GitHub Explainer
- Support for Google Gemini API (100% free)
- Support for Anthropic API ($5 free credits)
- SHA-based intelligent caching system (7-day expiration)
- Auto-cache pruning (maintains 150 most recent entries)
- Beautiful sidebar UI matching GitHub's design
- Dark mode support
- Three-strategy file content extraction (DOM table, React view, raw fetch)
- Comprehensive explanations with 7 key sections:
  - What the file does
  - Why it exists
  - Key parts (functions/classes)
  - Dependencies
  - Impact analysis
  - Warnings and gotchas
  - Complexity rating
- GitHub SPA navigation support
- Loading states and error handling
- Extension popup for API key management
- Provider selection (Gemini or Anthropic)
- Complete documentation (README, TESTING, PUBLISHING, FREE-SETUP guides)

### Features
- Zero configuration required (just add API key)
- Instant cached explanations (<50ms)
- Smart file truncation for large files (6000 char limit)
- Persistent API key storage
- Automatic cache invalidation on file changes
- Professional GitHub-native UI design
- Cross-file navigation support

---

## [Unreleased]

### Planned Features
- Firefox and Edge browser support
- Additional AI provider options (OpenAI, Cohere)
- Customizable prompt templates
- Export explanations as markdown
- Keyboard shortcuts
- Batch explanation mode
- Settings page for advanced configuration
- Usage statistics dashboard

---

## Version History

- **1.0.0** (2026-07-04) - Initial release

---

**Note**: This is the first stable release. Future versions will maintain backward compatibility with cached explanations and API key storage.
