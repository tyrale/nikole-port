# Portfolio Site — Build Plan (draft for review)

## 1. Goal

A high-fashion, editorial portfolio that puts the **made objects** first: upholstery, sewn garments and costumes. It supports a job application, so a hiring manager should, within about 30 seconds, see the best pieces, the range of skills, and how to get a résumé or make contact.

Principles:
- **Imagery leads, text supports.** Large, uncropped photos, plenty of white space, little chrome.
- **Show the craft, not only the result.** Process shots, materials, techniques and construction details, which are what a shop supervisor or designer hires on.
- **Fast and static.** No server, database, CMS or tracking. Deploys from git.

## 2. Tech stack (recommendation)

| Concern | Choice | Why |
| --- | --- | --- |
| Site generator | **Astro** (static output) | Ships zero JS by default. Built-in image optimization (AVIF/WebP, responsive `srcset`). Content collections keep projects as simple Markdown files. |
| Styling | Plain modern CSS with custom properties as design tokens from the style guide | No framework weight, full editorial control |
| Interactivity | A little vanilla JS, as islands: gallery lightbox, work filter | Progressive enhancement; works without JS |
| Fonts | Self-hosted (from the style guide, or a licensed or open editorial serif + sans) | No third-party requests; avoids layout shift |
| Hosting | **GitHub Pages**, deployed with the official GitHub Actions workflow | Free, custom domain, HTTPS |
| Contact | `mailto:` link and optional LinkedIn/Instagram links | Needs no form service |

Alternative if you want zero tooling: hand-written HTML/CSS. It's simpler, but we'd lose automatic image resizing, and that matters a lot on a photo-heavy site. I recommend Astro.

## 3. Site map

1. **Home**: full-bleed hero image (one signature piece), name and one-line positioning, then a curated "Selected Work" grid of 6–9 strongest pieces in a varied, magazine-style layout.
2. **Work** (index): every project, filterable by discipline (**Upholstery · Sewing · Costume**, plus any others that come out of the material).
3. **Project pages**, one per piece:
   - Hero image and title, year, production/client
   - Short narrative: the brief, the challenge, what she did
   - Spec sidebar: role, materials, techniques (e.g. hand-tied springs, channel back, boning, draping, pattern drafting), timeline or hours
   - Gallery: finished piece, detail and close-up shots, process/construction
   - Previous/next project navigation
4. **About**: portrait, bio, skills and equipment list, training, and a **Download Résumé (PDF)** button.
5. **Contact**: email and socials. This could also be just a footer plus a section on About.

## 4. Content model

Each project is one Markdown file with frontmatter, so adding a piece later means adding one file and a folder of photos:

```yaml
title: "Victorian Bodice — 'Production Name'"
slug: victorian-bodice
discipline: costume          # upholstery | sewing | costume
year: 2025
client: "Theatre / Client / Personal"
role: "Cutter / Draper / Stitcher"
materials: ["silk taffeta", "coutil", "spiral steel boning"]
techniques: ["flat patterning", "hand-finished eyelets"]
featured: true               # appears on Home
order: 3
cover: ./images/cover.jpg
gallery:
  - { src: ./images/detail-01.jpg, alt: "...", caption: "...", kind: detail }
  - { src: ./images/process-01.jpg, alt: "...", kind: process }
```

## 5. Design direction (refined once the style guide arrives)

- **Editorial / lookbook feel.** Asymmetric grids, generous margins, oversized display type paired with small, wide-tracked labels (the convention of fashion magazines and atelier sites).
- **Type:** a high-contrast display serif with a clean grotesk for UI and specs, unless the style guide says otherwise.
- **Color:** a restrained, mostly neutral ground so the textiles carry the color. Accent colors come from the style guide.
- **Motion:** subtle only: image fade-in on scroll and smooth lightbox. Respects `prefers-reduced-motion`.
- **Detail views:** let viewers zoom into stitching, tufting and fabric texture, because that's the evidence of skill.
- The style guide wins wherever it conflicts with any of the above.

## 6. Images (the most important technical piece)

1. **Pull from the PDF portfolio** with `pdfimages`/PyMuPDF at native resolution, and extract project text as a first content draft.
2. **Prefer original photos** wherever they exist. PDF-embedded images are usually compressed and downsized.
3. Astro generates responsive AVIF/WebP sizes at build time, with lazy loading and explicit dimensions (no layout shift).
4. Every image gets real `alt` text describing the piece and technique.
5. Strip EXIF/GPS metadata from originals before committing.

## 7. Quality bar

- Lighthouse 95+ on Performance, Accessibility, Best Practices and SEO.
- WCAG 2.2 AA: contrast, keyboard-navigable lightbox, focus states, semantic headings.
- Responsive from 360px phones to large desktop monitors, because recruiters often open links on a phone.
- SEO and sharing: per-page titles and descriptions, Open Graph images (a link pasted into an email or LinkedIn shows a good preview), `sitemap.xml`, JSON-LD `Person` schema.
- A print stylesheet so a project page prints cleanly as a leave-behind.

## 8. Repo structure (planned)

```
/
├── public/
│   ├── CNAME                # custom domain
│   ├── resume.pdf
│   └── fonts/
├── src/
│   ├── content/projects/    # one folder per project: index.md + images/
│   ├── components/          # Hero, ProjectGrid, Gallery, Lightbox, SpecList, Filter…
│   ├── layouts/
│   ├── pages/               # index, work/, work/[slug], about
│   └── styles/tokens.css    # design tokens from the style guide
├── .github/workflows/deploy.yml
└── astro.config.mjs
```

## 9. Deployment: GitHub Pages and custom domain

1. GitHub Actions workflow (`withastro/action` → `actions/deploy-pages`) builds and deploys on every push to `main`.
2. Repo **Settings → Pages → Source: GitHub Actions**.
3. `public/CNAME` contains the domain. In repo settings, set the custom domain and tick **Enforce HTTPS**.
4. DNS at the registrar:
   - Apex (`example.com`): `A` records → `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`, plus `AAAA` records for IPv6
   - `www`: `CNAME` → `tyrale.github.io`
5. Recommended: verify the domain under your GitHub account's Pages settings, which prevents domain takeover.

## 10. Phases

| # | Phase | Output |
| --- | --- | --- |
| 0 | **Repo prep** (done) | Public site repo `tyrale/nikole-port`; private asset vault `tyrale/nikole-portfolio` (`source-materials/`) |
| 1 | Intake | Read the résumé, PDF and style guide. Extract images and text. Write a content inventory listing every project, its images and the gaps. **Review checkpoint.** |
| 2 | Design tokens and layout prototype | Type, color, spacing and grid built as a home page plus one project page with real content. **Review checkpoint.** |
| 3 | Full build | All pages and projects, gallery/lightbox, filter, About and résumé |
| 4 | Polish and QA | Accessibility and Lighthouse passes, cross-device screenshots, copy edit, OG images |
| 5 | Launch | Actions deploy, custom domain, HTTPS, DNS check |

## 11. Findings from the Google Drive (Dec 7)

Everything in the shared "Nikole Diane" folder has been read: 381 files. Raw copies and notes are in the private vault, not here.

**Brand (binding):** Deep Plum `#6A1E3A`, Warm Ivory `#F4EFEA`, Charcoal `#2B2B2B`, Olive `#7A8B3C`; Playfair Display + Montserrat. The style guide PDF's swatches show this same palette. Its "Cyan Blue / Bondi Blue / Metallic Gold" labels are template leftovers, and the 2023 Style Guide doc is superseded. Logos: the "Nikole Diane" signature is the maker's mark (footer), and the "ND" monogram is the favicon.

**Audience (decided):** **Trove Brands, Pattern & Sample Maker, Bags & Accessories** (Lehi, UT). Bags and pattern → prototype lead the site. Name: **Nikole Koch**. Public contact: email + Orem, Utah. Stack: Astro. See `PRODUCT.md`.

**Site map (to be re-weighted for the Trove role; bags first)** (from the helper's site map and blueprint):
1. Home: a costume shown with its process, from rendering to pattern to performer
2. Costume & Gowns: medieval bell-sleeve gown (rendering, pattern and finals all exist), 3D-flower ball gown (sketch and editorial shoot), butterfly tulle gown (sketch and shoot), teal crystal ball gown, lavender lace beaded gown, leather corset with armor
3. Pattern Engineering & Construction: NK001 shirt production pattern, Stone cushion pattern, beetle bag pattern sets, muslin and crinoline
4. Upholstery: red scalloped velvet chair, blue tufted loveseat, sculptural chairs; shown as cutouts on ivory
5. Leather Goods & Accessories: beetle bags (with their patterns), duffels and totes
6. Textile & Soft Furnishings: poufs, pyramid pillows, beetle pillow, patchwork quilt
7. Surface & Illustration: moths, beetle, dahlia repeat, folk florals (new section; strong work)
8. About + Skills + Recognition (Smithsonian, WSJ, Seattle Magazine) + Résumé download

**Photography plan:** most photos are phone shots in a workshop. Furniture, bags and soft goods get AI background removal onto ivory (tested: works well). Garment and on-model shots are cropped and lightly corrected. Three files over 10 MB could not be fetched by the connector and must be downloaded by hand.

**Design concepts:** three first-viewport sketches (A "The Fitting", B "Pattern Paper", C standard editorial) are in the private vault under `design/`. Awaiting a choice.

## 12. Open questions
1. Which concept direction: A, B or C?
2. Which piece is the site map's "Purple Couture Gown"?
3. Consent from the people shown in on-model photos (one may be a minor), and photographer credit for the editorial shoot.
4. Can productions and clients be named?
5. Custom domain.
6. Catalog the 223 raw photos in the Drive's "Made" folder too?

## 13. Next session (to do)
- **Furniture pattern work:** Nikole will add photos of her furniture/upholstery patternmaking. Add them to "Pattern work beyond bags" as pattern → finished piece pairs (same pattern-piece panels), next to the red scalloped chair.
- **Sketches:** add the sketch stage for bags when they arrive.
- **Go live:** merge to `main`, set Pages source to "GitHub Actions", choose the custom domain.
