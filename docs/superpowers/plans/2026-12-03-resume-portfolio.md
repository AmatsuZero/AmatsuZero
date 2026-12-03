# Resume Portfolio Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox syntax for tracking.

**Goal:** Ship the approved A portfolio layout with verified cases, three languages, a favicon and WeChat contact.

**Architecture:** Keep the GitHub Pages entry point static. Put language variants in the HTML, presentation in the existing stylesheet, and language persistence, scroll progress and the KMP chart playback in a small deferred browser script.

**Tech Stack:** HTML, CSS, JavaScript, local image assets and Chromium QA.

**Spec:** `docs/superpowers/specs/2026-12-03-resume-portfolio-design.md`

## Global Constraints

- Preserve `#main`, `#summary`, `#skills`, `#experience`, `#projects`, `#output` and `#education`.
- Preserve `resume-lang` and support `zh-CN`, `en` and `ja`, browser detection, and persisted manual selection.
- Follow the approved A preview, including the native chart, actual 3D App screen and separate PC screen.
- Use relative paths and local assets. Include only the confirmed screenshot from the supplied PDF and the approved technical claims.
- Retain the prior public contact methods and add the supplied WeChat image. Preserve all existing employers and education entries.

## Review Focus

- A Pages install under `/AmatsuZero/` loads its CSS, scripts, favicon and images.
- App logos and legacy anchors reach the relevant sections. The 3D and PC screen links lead to different images.
- Unsupported saved language and unavailable storage leave a usable page. Script-free rendering starts in Chinese.
- Narrow layouts keep navigation and content readable. Reduced motion leaves the two numbers readable and skips playback.
- Technical results retain their measurement scope. The 3D screenshot contains only the original embedded product screen.

### Task 1: Build and verify the A portfolio

**Files:** Modify `index.html` and `assets/css/style.css`. Create `assets/js/resume.js`, `assets/img/favicon.png`, the seven images under `assets/img/products/`, and `assets/img/{tencent-sports-3d-app.png,pc-watch-party.webp,wechat-contact.jpg}`.

**Interfaces:** Static markup uses `span.zh`, `span.en` and `span.ja` and sets the document language. The browser script uses `#language`, `#timing` and `#replay`. Local assets resolve from the existing relative Pages base.

- [ ] Define the static assertions for seven product shortcuts, the legacy anchors, two independent case images, both confirmed employment dates, all language options and local image paths. Run the assertions against the current page and confirm the missing portfolio features are detected.
- [ ] Replace the page with the confirmed A layout and its localized case narratives. Carry over the prior skills, education and contact destinations into the relevant sections.
- [ ] Use the approved local visual assets and bind language switching, storage fallback and reduced-motion behavior. Guard chart playback so the results render with JavaScript disabled.
- [ ] Serve the checkout under `/AmatsuZero/` and check assets, all anchors, desktop/tablet/mobile widths and all language paths in Chromium. Confirm that the original screenshot and QR load and that the summary contains no internal business metrics.
- [ ] Review the final diff and commit the verified update.
