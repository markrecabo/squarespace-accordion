# Free Squarespace Accordion Plugin (2026)

A lightweight, accessible vanilla JS accordion plugin for Squarespace 7.1. Automatically scans your page's `h2` and `h3` headings and wraps content sections into collapsible accordions. Zero dependencies, no jQuery required.

[View live demo →](https://markrecabo.github.io/squarespace-accordion/)

## What is a Squarespace Accordion?

An accordion organizes content into collapsible sections. Visitors see a list of headings and click to expand the section they want to read. This keeps pages clean, improves mobile experience, and lets you pack more content above the fold.

This plugin was built by [Mark Recabo](https://markrecabo.com), a WordPress and Squarespace web developer who needed a reliable, lightweight accordion that works with Squarespace's unique script-loading behavior. Unlike jQuery-dependent plugins, this one runs on pure vanilla JavaScript — no conflicts, no loading-order bugs.

## Features

- **Zero dependencies** — No jQuery, no framework. Runs standalone
- **Accessible** — ARIA attributes (`aria-expanded`, `aria-controls`, `role="region"`), keyboard navigation (Enter/Space)
- **Smooth animations** — CSS `grid-template-rows: 0fr → 1fr` for fluid open/close. No JavaScript height calculations
- **CSS variables** — Customize colors, spacing, border-radius, and arrow style without touching the JS
- **Configurable** — Choose which headings to target, whether the first item opens by default, and allow multiple open sections
- **Squarespace 7.1 ready** — Tested on Brine and Catalyst families. Works with Code Injection and Code Blocks
- **Reduced motion support** — Respects `prefers-reduced-motion` for accessibility

## How to Add Accordion to Squarespace 7.1

### Method 1: Site-wide (Recommended)

1. Go to **Settings → Advanced → Code Injection**
2. In the **Header** field, add the CSS link:
   ```html
   <link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/markrecabo/squarespace-accordion@latest/dist/squarespace-accordion.css">
   ```
3. Add the JS before `</head>`:
   ```html
   <script src="https://cdn.jsdelivr.net/gh/markrecabo/squarespace-accordion@latest/dist/squarespace-accordion.js"></script>
   ```
4. Add the init script after the JS:
   ```html
   <script>SquarespaceAccordion.init();</script>
   ```

### Method 2: Per-page (Code Block)

1. Add a **Code Block** to your page
2. Paste everything inside:

```html
<style>
  /* Copy from dist/squarespace-accordion.css */
</style>
<div id="sqs-accordion-page">
  <!-- Your page content with h2/h3 headings goes here -->
</div>
<script src="https://cdn.jsdelivr.net/gh/markrecabo/squarespace-accordion@latest/dist/squarespace-accordion.js"></script>
<script>SquarespaceAccordion.init({ scope: '#sqs-accordion-page' });</script>
```

## Customization

### CSS Variables

Override these in your custom CSS to match your site's design:

```css
:root {
  --sqs-accordion-bg: #ffffff;
  --sqs-accordion-hover-bg: #f7f7f7;
  --sqs-accordion-border: #e0e0e0;
  --sqs-accordion-radius: 6px;
  --sqs-accordion-padding: 16px 20px;
  --sqs-accordion-transition: 300ms ease;
  --sqs-accordion-arrow-color: #888;
  --sqs-accordion-arrow-size: 8px;
  --sqs-accordion-font-size: 1rem;
  --sqs-accordion-gap: 8px;
}
```

### Configuration Options

```js
SquarespaceAccordion.init({
  headingSelector: 'h2, h3',     // Which headings to scan
  firstItemOpen: true,           // Open the first accordion by default
  allowMultiple: false,          // Allow multiple sections open at once
  scope: null                    // Restrict to a container (CSS selector)
});
```

## FAQ

<details>
<summary><strong>Does this work with Squarespace 7.0?</strong></summary>
<p>This plugin was built and tested on Squarespace 7.1 (Brine and Catalyst). It may work on 7.0 templates, but results may vary. Test on a trial site first.</p>
</details>

<details>
<summary><strong>Will this conflict with my existing JavaScript?</strong></summary>
<p>No. The plugin runs as a self-executing IIFE and exposes a single global (<code>window.SquarespaceAccordion</code>). It does not modify any global prototypes or override existing functions.</p>
</details>

<details>
<summary><strong>Can I use this on a non-Squarespace site?</strong></summary>
<p>Yes. While optimized for Squarespace, the plugin works on any website. Just include the CSS and JS files and call <code>SquarespaceAccordion.init()</code>.</p>
</details>

<details>
<summary><strong>Does the plugin work with Squarespace's native accordion?</strong></summary>
<p>This plugin is an alternative to Squarespace's native accordion. It offers more customization, CSS variable theming, and auto-generates from your existing heading structure — no need to manually add accordion blocks.</p>
</details>

<details>
<summary><strong>How do I update the plugin?</strong></summary>
<p>If you're using the CDN link (<code>@latest</code>), the latest version loads automatically. For pinned versions, update the version tag in the URL.</p>
</details>

## More Plugins

Check out [more free Squarespace plugins and developer tools](https://markrecabo.com/downloads/category/squarespace-plugin/) for Squarespace optimization, SEO, and customization. This accordion plugin is part of a growing collection of free resources for the Squarespace community.

## License

MIT — free to use, modify, and distribute. Attribution appreciated but not required.

---

Built by [Mark Recabo](https://markrecabo.com) — WordPress and Squarespace web developer.
