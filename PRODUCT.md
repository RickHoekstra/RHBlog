# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Fellow IT admins: engineers and MSP technicians working with Microsoft 365, UniFi networking and 3CX telephony. They usually arrive from a search engine in the middle of a problem or a project, looking for a fix, a how-to, a checklist or a reusable script, and want to get the answer and get back to work.

## Product Purpose

A personal technical blog by Rick Hoekstra: "Notes from the field on Microsoft 365, UniFi and 3CX." Rick writes down what he learns on the job (how-tos, troubleshooting notes, lessons learned) so readers don't have to figure it out twice. A Tools page shares the scripts, templates and checklists he uses himself.

Success means posts and tools that people find, trust and reuse. There is no commercial goal: no lead generation, no selling, no client acquisition.

## Positioning

First-hand field notes from one working engineer across three specific stacks (M365, UniFi, 3CX), written from real customer work rather than vendor documentation or SEO content.

## Operating Context

- Readers: often mid-task, on a desktop next to an admin portal or terminal; copying commands, tables (VLAN plans, subnets) and checklist steps straight into their work.
- Content formats in use: Markdown posts with code blocks (PowerShell and others), tables, ordered checklists, GitHub-style callouts (NOTE, TIP, IMPORTANT, WARNING, CAUTION), screenshots, automatic table of contents for longer posts.
- Navigation: Blog (home with featured post + cards, paginated archive), Topics (categories: M365, UniFi, 3CX; plus tags), Tools, About, client-side search, RSS.
- Author workflow: Rick writes a post with `hugo new content posts/<slug>`, edits Markdown in VS Code, previews with `hugo server -D`, and publishes with `git push`.

## Capabilities and Constraints

- Stack: Hugo (extended) static site with a custom theme fully contained in this repo (`layouts/`, `assets/css/main.css`, `assets/js/`). Hosted free on GitHub Pages, built by `.github/workflows/deploy.yml`, custom domain rickhoekstra.com.
- **No third-party assets:** no external themes, fonts, trackers, analytics or scripts. A strict Content-Security-Policy in `layouts/_partials/head.html` allows only self-hosted scripts and styles (external https images allowed). Any font or asset must be self-hosted.
- **Easy to maintain:** publishing must stay "write Markdown, push". No build steps, CMS or tooling beyond Hugo that Rick would need to run or maintain.
- Light and dark theme, with theme set before paint (`theme-init.js`). Posts without a cover image get a generated tile with the category name.
- New categories appear automatically in the topic filter and Topics page; nothing must be hand-wired per category.
- Terminology: "posts" (articles), "Topics" (categories), "tags", "Tools".

## Brand Commitments

- Name: Rick Hoekstra (site title and author).
- **Existing logo stays** as the identity mark: `static/avatar.png`, `static/favicon.ico`, `static/favicon-96x96.png`, `static/apple-touch-icon.png`.
- **English only** for site content (the README for maintaining the site is in Dutch, which is fine).
- Voice, as in the existing copy: first person, plain and practical, modest, peer-to-peer ("so you don't have to figure it out twice"). No marketing language.
- Social links: GitHub, LinkedIn, email (set in `hugo.toml`).

## Evidence on Hand

- Three posts exist but are explicitly sample content (marked "This is a sample post") on a 3CX SIP trunk go-live checklist, Microsoft Graph PowerShell, and a UniFi VLAN plan.
- `data/tools.yaml` holds three placeholder tool cards; no real tools are published yet.
- About page: two short paragraphs of real bio.
- No testimonials, client names, case studies, readership numbers or certifications are on hand. Do not invent any.

## Product Principles

1. The answer comes first: readers are mid-problem, so content must be fast to scan, copy and act on.
2. Trust through honesty: real field experience, clear caveats and warnings, no inflated claims.
3. Self-contained and private: nothing third-party, nothing that tracks the reader.
4. Writing stays effortless: anything that makes publishing harder than Markdown + push is a regression.
5. Knowledge sharing, not selling: no calls to action beyond reading, reusing and getting in touch.

## Accessibility & Inclusion

No formal standard set. Existing commitments to keep: skip link, visible focus styles, light/dark themes, readable body size. Code blocks and tables must stay usable on small screens.
