# DESIGN.md: Yasmin Enterprise Co., Ltd. Design System Specification

> **Project**: `yasminmyanmar.com_vanilla`  
> **Extraction Method**: Tier 1 Static Codebase Extraction from `Source/yasminmyanmar.com/` (`style.css`, Dreamweaver `yasminmyanmr.dwt`, page templates, and extracted SWF/raster assets)  
> **Synchronized Stylesheet**: [`assets/css/theme.css`](assets/css/theme.css)

---

## 1. Visual Identity & Brand Philosophy

Yasmin Enterprise Co., Ltd. (established 1989) is a Myanmar agricultural and marine export-import company specializing in tamarind products, pulses & beans, turmeric, ginger, freshwater/seawater fish, and prawns.

### Core Visual Tenets
- **Cool Lavender-Grey Boxed Canvas (`#bbbbca`)**: Frames the centered `811px` editorial column, evoking a clean, structured B2B trade catalog aesthetic.
- **Marine & Cyan Brand Signature (`#6ae0fc`, `#27d6f1`–`#30a4ef`, `#338ab6`)**: Reflects fresh coastal seafood and trade reliability, showcased in the Yasmin `"Y"` emblem, top/bottom hero framing bars, active navigation gradients, and bottom wave motif.
- **High-Contrast Editorial Surfaces (`#ffffff`, `#fffbff`, `#f8f8f8`, `#c6c3d6`)**: Separates company overview, director contacts, office details, and 4-column product cards cleanly for rapid scanning by international buyers.

---

## 2. Design Tokens (`:root` CSS Custom Properties)

Exact mirror of [`assets/css/theme.css`](assets/css/theme.css):

```css
:root {
  /* --- Brand & Accent Palette --- */
  --color-brand-cyan-bar: #6ae0fc;
  --color-brand-cyan-top: #27d6f1;
  --color-brand-cyan-mid: #2cb2ef;
  --color-brand-cyan-bot: #30a4ef;
  --color-brand-teal: #338ab6;
  --color-brand-navy: #0e3a5c;
  --color-brand-ink: #112b3c;

  /* --- Canvas & Neutral Surfaces --- */
  --color-bg-canvas: #bbbbca;
  --color-bg-marquee: #bebdcd;
  --color-surface-white: #ffffff;
  --color-surface-intro: #fffbff;
  --color-surface-subtle: #f8f8f8;
  --color-surface-contact: #c6c3d6;
  --color-surface-contact-head: #e7dfe7;
  --color-surface-office-head: #cccccc;
  --color-surface-nav-rest: #c2cdd3;
  --color-surface-nav-top: #d4dde2;
  --color-surface-nav-bot: #b1bec6;

  /* --- Borders & Dividers --- */
  --color-border-office: #666666;
  --color-border-subtle: #b4b4c4;
  --color-border-input: #767676;

  /* --- Typography Colors --- */
  --color-text-primary: #14171f;
  --color-text-secondary: #2b3040;
  --color-text-muted: #4a5060;
  --color-link: #0b4f8a;
  --color-link-hover: #07345c;

  /* --- Semantic Validation Colors --- */
  --color-error: #b3261e;
  --color-error-bg: #fce8e6;
  --color-success: #146c2e;
  --color-success-bg: #e6f4ea;
  --color-focus-ring: #0b57d0;

  /* --- Typography Families & Scale --- */
  --font-family-base: Verdana, Arial, Helvetica, sans-serif;
  --font-family-heading: Arial, Helvetica, sans-serif;
  --font-family-marquee: Tahoma, Verdana, Arial, sans-serif;

  --font-size-xs: 0.75rem;      /* 12px */
  --font-size-sm: 0.8125rem;    /* 13px */
  --font-size-base: 0.875rem;   /* 14px */
  --font-size-md: 1rem;         /* 16px */
  --font-size-lg: 1.125rem;     /* 18px */
  --font-size-xl: 1.375rem;     /* 22px */
  --font-size-hero: clamp(1.15rem, 2.6vw, 1.75rem);

  --line-height-tight: 1.25;
  --line-height-base: 1.55;

  /* --- Layout & Spacing --- */
  --container-max-width: 811px;
  --wave-max-width: 1014px;
  --space-2xs: 0.25rem;
  --space-xs: 0.5rem;
  --space-sm: 0.75rem;
  --space-md: 1rem;
  --space-lg: 1.5rem;
  --space-xl: 2rem;

  /* --- Radii & Shadows --- */
  --radius-none: 0px;
  --radius-sm: 4px;
  --radius-md: 6px;
  --shadow-card: 0 2px 6px rgba(17, 43, 60, 0.12);
  --shadow-hover: 0 6px 14px rgba(17, 43, 60, 0.18);

  /* --- Transitions --- */
  --transition-fast: 180ms ease;
  --transition-med: 260ms ease;
}
```

---

## 3. Color Palette & Typography Specification Tables

### 3.1 Color Palette Table

| Token Name | Hex Code | RGB Value | Role / Usage |
| :--- | :--- | :--- | :--- |
| `--color-bg-canvas` | `#bbbbca` | `rgb(187, 187, 202)` | Outer page background canvas |
| `--color-bg-marquee` | `#bebdcd` | `rgb(190, 189, 205)` | Homepage export marquee background |
| `--color-brand-cyan-bar` | `#6ae0fc` | `rgb(106, 224, 252)` | Top/bottom 24px hero border accents |
| `--color-brand-cyan-top` | `#27d6f1` | `rgb(39, 214, 241)` | Active/hover navigation gradient top |
| `--color-brand-cyan-mid` | `#2cb2ef` | `rgb(44, 178, 239)` | Active/hover navigation gradient middle |
| `--color-brand-cyan-bot` | `#30a4ef` | `rgb(48, 164, 239)` | Active/hover navigation gradient bottom |
| `--color-brand-teal` | `#338ab6` | `rgb(51, 138, 182)` | Marquee text, HACCP border accent, 404 numeral |
| `--color-brand-navy` | `#0e3a5c` | `rgb(14, 58, 92)` | Hero title, page headings, active nav indicator bar |
| `--color-surface-white` | `#ffffff` | `rgb(255, 255, 255)` | Hero center band, product cards, content paper |
| `--color-surface-intro` | `#fffbff` | `rgb(255, 251, 255)` | Homepage intro summary background |
| `--color-surface-subtle` | `#f8f8f8` | `rgb(248, 248, 248)` | Collage backdrop & director card surface |
| `--color-surface-contact` | `#c6c3d6` | `rgb(198, 195, 214)` | Homepage Contact Us panel surface |
| `--color-surface-contact-head` | `#e7dfe7` | `rgb(231, 223, 231)` | Homepage panel heading bar fallback |
| `--color-surface-nav-rest` | `#c2cdd3` | `rgb(194, 205, 211)` | Resting navigation button surface |
| `--color-text-primary` | `#14171f` | `rgb(20, 23, 31)` | Primary body & product caption text |
| `--color-link` | `#0b4f8a` | `rgb(11, 79, 138)` | Accessible anchor & email link color |

### 3.2 Typography System

- **Primary Body Stack**: `Verdana, Arial, Helvetica, sans-serif`
- **Heading / Panel Stack**: `Arial, Helvetica, sans-serif` (with `Georgia, "Times New Roman", serif` for uppercase navigation button labels matching source button bitmaps)
- **Marquee Stack**: `Tahoma, Verdana, Arial, sans-serif`

| Element / Class | Font Family | Desktop / Mobile Size | Weight | Line Height | Color Token |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `.hero-title` | `--font-family-heading` | `clamp(1.15rem, 2.6vw, 1.75rem)` | `700` | `1.15` | `--color-brand-navy` |
| `.page-title` (`h1`) | `--font-family-base` | `1.375rem` (`22px`) | `700` | `1.25` | `--color-brand-navy` |
| `.section-heading` (`h2`) | `--font-family-base` | `1.125rem` (`18px`) | `700` | `1.3` | `--color-brand-navy` |
| `body` | `--font-family-base` | `0.875rem` (`14px`) | `400` | `1.55` | `--color-text-primary` |
| `.site-menu a` | `Georgia, serif` | `0.78rem` wide / `0.9375rem` mobile | `700` | `1.2` | `--color-text-primary` |
| `.product-name` | `--font-family-base` | `0.75rem` (`12px`) | `700` | `1.35` | `--color-text-primary` |
| `.marquee-text` | `--font-family-marquee` | `0.75rem` (`12px`) | `700` | `1` | `--color-brand-teal` |
| `.site-footer` | `--font-family-base` | `0.75rem` (`12px`) | `400` | `1.5` | `--color-text-primary` |

---

## 4. Spacing, Border Radii & Elevation / Shadow Systems

- **Container Max-Width**: `811px` for core shell (`.page-shell`), `1014px` for homepage decorative bottom wave (`.wave-banner`).
- **Spacing Scale**: `0.25rem` (`--space-2xs`), `0.5rem` (`--space-xs`), `0.75rem` (`--space-sm`), `1rem` (`--space-md`), `1.5rem` (`--space-lg`), `2rem` (`--space-xl`).
- **Border Radii**: `0px` on boxed header/navigation/showcase frames (preserving crisp 2007 sliced-panel edges); `4px` (`--radius-sm`) on product cards, form controls, buttons, and mobile popover drawer.
- **Shadows**:
  - Resting product card: `0 2px 6px rgba(17, 43, 60, 0.12)`
  - Hover card & mobile popover menu: `0 6px 14px rgba(17, 43, 60, 0.18)`

---

## 5. Layout Architecture & Responsive Breakpoints

- **Header**: `.site-hero` (`137px` min-height, `#6ae0fc` 24px top/bottom borders, left `"Y"` logo, animated wordmark) + `.site-nav-bar` (`<nav aria-label="Primary">`).
- **Navigation Adaptation**: Uses `ResizeObserver` width measurement (without fixed magic breakpoints for links) to toggle `.is-wide` inline flex tabs vs a native `popover="auto"` anchored mobile drawer (`.menu-button`).
- **Homepage Grid**: `.home-showcase` uses a 2-column CSS Grid (`443px minmax(0, 1fr)`) pairing the composited `443x396` hero product collage (`home-collage.jpg`, unified from 12 legacy Dreamweaver slices) with `.home-panels` (overview, directors, contact card).
- **Product Grids**: `.product-grid` flows `4 columns` on desktop (`> 820px`), `3 columns` (`<= 820px`), and `2 columns` on mobile (`<= 580px`).

| Viewport Tier | Breakpoint | Layout Behavior |
| :--- | :--- | :--- |
| **Desktop** | `> 820px` | Centered `811px` shell, 2-column home showcase, 4-column product grids, inline 6-tab navbar |
| **Tablet** | `<= 820px` | Stacked home showcase (`minmax(0, 1fr)`), fluid `home-collage.jpg`, 3-column product grids |
| **Mobile** | `<= 580px` | Compact `100px` hero (`14px` cyan bars), `56px` logo, popover menu button, 2-column product grids |

---

## 6. Modernization & Architectural Upgrade Changelog

1. **Flash Elimination (`Movie1.swf`, `text.swf`)**: Extracted the Yasmin `"Y"` logo raster directly from `Movie1.swf` (`yasmin-logo.png`) and rebuilt the hero banner and `"Fresh Prawn, Fish, Bean & Tamarind for you"` marquee using pure CSS/HTML5 animations with `prefers-reduced-motion` support.
2. **Dreamweaver Table & `MM_swapImage` Decoupling**: Replaced nested `<table>` layout slicing, `margin-left: 1in`, `<font>` tags, and `MM_swapImage()` JPG swaps with semantic HTML5 landmarks, CSS Grid/Flexbox, and gradient-styled `<nav>` links featuring `aria-current="page"`.
3. **Restored Missing Fish Catalog Photos**: Restored `boal.jpg`, `hilsa.jpg`, `pomfret.jpg`, and `pangush.jpg` beneath their orphaned labels on `fish-prawns.html`.
4. **Contact Form & Link Hardening**: Purged `sentmail.php`; implemented accessible `:user-invalid` + `aria-invalid` validation and a formatted `mailto:` draft adapter on `contact-us.html`; fixed broken `mailto:` and `https://` links across all pages.
5. **Security & Analytics**: Purged `.git/`, `.htaccess`, `sentmail.php`, `.psd`, `.swi`/`.sbk`/`.swf` files, and `Thumbs.db`. Sanitized and propagated Statcounter (`4822425` / `6d79d02c`) over HTTPS across all 7 HTML files.
