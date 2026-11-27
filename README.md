# Yasmin Enterprise Co., Ltd. — Vanilla Web Stack

Zero-dependency static HTML5, CSS3, and native ES6+ JavaScript transformation of `Source/yasminmyanmar.com`, configured for both local offline viewing and Vercel production edge hosting.

## Project Structure

- `index.html` — Homepage with company showcase, directors, contact panel, CSS marquee, and wave footer
- `profile.html` — Company introduction (est. 1989), Group of Companies, Exports, and Imports *(legacy `profied.html`)*
- `tamarind-other.html` — 20 tamarind, ginger, turmeric, and juice products *(legacy `tamarind & other.htm`)*
- `bean-pulses.html` — 12 beans & pulses products *(legacy `bean & pulses.htm`)*
- `fish-prawns.html` — 13 fish products (including 4 restored top photos) + 20 prawn & marine products *(legacy `fish & prawns.htm`)*
- `contact-us.html` — Accessible client-side inquiry form (`mailto:` draft adapter) + office contact card *(legacy `contactus.html`)*
- `404.html` — Branded error page
- `assets/css/theme.css` — Centralized `:root` design tokens and CSS reset
- `assets/css/style.css` — Responsive Grid/Flexbox layouts, hero banner, marquee, and form styles
- `assets/js/main.js` — Adaptive popover/inline navigation + accessible `:user-invalid` `mailto:` adapter
- `vercel.json` — Clean URLs, legacy filename rewrites, and immutable `/assets/` cache headers
- `DESIGN.md` — Complete 6-section design system specification

## Local Preview

```bash
cd Transformed/yasminmyanmar.com_vanilla
python -m http.server 8080
```

Open `http://localhost:8080/index.html` (or open `index.html` directly via `file:///`).

## Transformation Changelog

- Replaced obsolete Flash embeds (`Movie1.swf`, `text.swf`) with a CSS-animated HTML5 hero banner using the extracted Yasmin logo and a smooth CSS marquee.
- Upgraded Dreamweaver `MM_swapImage` JPG rollover navigation to a responsive, accessible `<nav>` with native `popover="auto"` mobile drawer and inline wide layout.
- Decoupled Dreamweaver table slicing into semantic HTML5 and responsive CSS Grid/Flexbox.
- Restored the 4 missing top fish images (`Boal`, `Hilsa`, `Pomfret`, `Pangush`) on `fish-prawns.html`.
- Purged `sentmail.php`, `.htaccess`, `.git/`, `Templates/`, Flash sources (`*.swf`, `*.swi`, `*.sbk`), `.psd`, and `Thumbs.db`.
- Fixed malformed email/website links and adapted the contact form to a client-side `mailto:` workflow.
- Preserved and universally propagated Statcounter (`sc_project=4822425`, `sc_security="6d79d02c"`, `sc_invisible=0`) over HTTPS across all 7 HTML documents.
