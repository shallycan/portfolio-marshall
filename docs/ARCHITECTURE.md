# Architecture — Marshall Portfolio

**Project:** Marshall Satriani Portfolio  
**Architecture Status:** Planning — Awaiting Approval  
**Frontend Approach:** Static website with modular Vanilla JavaScript  
**Design Direction:** Cyberpunk  
**Animation Level:** Moderate

---

## 1. Architecture Principles

Project menggunakan struktur sederhana, modular, dan mudah dikembangkan.

Prinsip:
- Separation of concerns.
- Semantic HTML.
- Modular and maintainable CSS/JavaScript.
- Reusable patterns where they provide real value.
- Avoid code duplication.
- Progressive enhancement.
- Accessibility and performance.
- No unnecessary dependencies or abstractions.
- Implement only the agreed scope; do not over-engineer a static portfolio.

## 2. Technology Stack

| Technology | Purpose |
|---|---|
| HTML5 | Semantic website structure |
| CSS3 | Styling, layout, responsive design, and animation |
| Vanilla JavaScript | Navigation and interactive behavior |
| ES Modules | Split JavaScript into focused modules |
| SVG | Lightweight icons and visual assets |
| Google Fonts or local fonts | Typography, subject to loading/performance needs |

No frontend framework, CSS framework, backend, or database is required for the initial static portfolio. Vanilla means plain HTML, CSS, and JavaScript without React, Vue, Angular, Tailwind, Bootstrap, or another framework/library unless separately approved. This does not prohibit ordinary browser APIs.

## 3. Folder Structure

```text
marshall-portfolio/
│
├── docs/
│   ├── PRD.md
│   ├── ARCHITECTURE.md
│   └── TASKS.md
│
├── index.html
│
├── assets/
│   ├── images/
│   │   ├── profile/
│   │   └── projects/
│   ├── icons/
│   └── fonts/
│
├── css/
│   ├── style.css
│   ├── variables.css
│   ├── base.css
│   ├── layout.css
│   ├── responsive.css
│   └── components/
│       ├── navbar.css
│       ├── hero.css
│       ├── about.css
│       ├── skills.css
│       ├── projects.css
│       ├── experience.css
│       └── contact.css
│
├── js/
│   ├── main.js
│   └── modules/
│       ├── navigation.js
│       ├── animations.js
│       └── projects.js
│
└── README.md
```

Folder dan file boleh disederhanakan jika implementasi aktual tidak membutuhkan pemisahan tertentu. Jangan membuat file kosong hanya untuk memenuhi diagram. Jika interaksi project tidak diperlukan, `projects.js` boleh tidak dibuat.

## 4. File Responsibilities

### 4.1 HTML

`index.html`
- Menjadi entry point halaman.
- Menyediakan struktur semantic untuk setiap section.
- Memuat metadata dasar seperti title dan description.
- Menghubungkan stylesheet utama.
- Memuat `js/main.js` sebagai ES Module.
- Tidak menampung blok CSS atau JavaScript besar secara inline.

### 4.2 CSS

`variables.css`
- Design tokens: warna, typography, spacing, radius, shadow, dan transition.
- Menetapkan design system Cyberpunk: background dark, surface, neon cyan, violet/purple, text colors, border, focus, dan restrained glow.
- Menjadi sumber token utama; hindari hardcoded color values berulang di component styles.
- Nilai warna harus diuji untuk kontras dan keterbacaan.

`base.css`
- Reset ringan.
- Aturan dasar body, heading, link, button, dan elemen form.
- Focus state dasar.
- Default reduced-motion support jika sesuai.

`layout.css`
- Container, section spacing, grid, flex, dan layout umum.
- Definisikan reusable layout primitives seperlunya.

`style.css`
- Entry point CSS.
- Mengimpor file CSS lain menggunakan `@import` dengan urutan yang konsisten, atau menjadi satu entry point yang menggabungkan import.
- Hindari pola import yang membuat urutan cascade tidak jelas.

`responsive.css`
- Media queries untuk desktop, tablet, dan mobile.
- Penyesuaian layout, navigasi, typography, dan spacing.
- Breakpoints berdasarkan kebutuhan layout, bukan sekadar nama device.

`components/`
- Styling khusus tiap section/komponen.
- Setiap file hanya memuat aturan yang relevan dengan komponen tersebut.
- Gunakan component CSS variables/tokens; hindari selector terlalu spesifik dan duplikasi.

### 4.3 JavaScript

`main.js`
- Entry point JavaScript.
- Mengimpor dan menginisialisasi modul.
- Tidak menampung seluruh logika interaksi.
- Inisialisasi hanya behavior yang digunakan di halaman.

`modules/navigation.js`
- Mobile menu.
- Navigasi section.
- State menu dan aksesibilitas dasar seperti `aria-expanded`.
- Menutup menu setelah memilih link, jika behavior tersebut disetujui.

`modules/animations.js`
- Scroll reveal dan interaksi animasi ringan.
- Menggunakan `IntersectionObserver` jika sesuai.
- Menghormati `prefers-reduced-motion`.
- Menyediakan fallback agar konten tetap terlihat jika JavaScript atau observer tidak tersedia.
- Animasi reveal tidak boleh menyebabkan content hidden permanen jika initialization gagal.

`modules/projects.js`
- Interaksi project jika dibutuhkan, misalnya filter atau detail.
- Jika project hanya ditampilkan sebagai kartu statis, jangan menambahkan JavaScript yang tidak diperlukan.

## 5. CSS and JavaScript Loading Rules

- HTML memuat satu stylesheet entry point: `css/style.css`.
- `style.css` mengimpor CSS tokens, base, layout, components, dan responsive dengan urutan yang terdokumentasi.
- HTML memuat `js/main.js` menggunakan `type="module"`.
- Gunakan relative paths yang konsisten.
- Jalankan project melalui local development server; jangan mengandalkan pembukaan `index.html` melalui `file://` untuk menguji ES Modules.
- Hindari inline event handlers seperti `onclick`; pasang event listener dari modul JavaScript.
- Pastikan module path dan asset path berfungsi pada local development serta deployment.

## 6. Coding Rules

1. Do not place all CSS in one file.
2. Do not place all JavaScript in one file.
3. Keep HTML semantic and accessible.
4. Use clear and consistent naming conventions.
5. Avoid inline styles and inline JavaScript unless there is a documented reason.
6. Avoid duplicated code and unnecessary abstractions.
7. Keep each module focused on a specific responsibility.
8. Do not introduce libraries without approval.
9. Do not modify unrelated files.
10. Do not create empty or unnecessary files.
11. Preserve existing design and architecture decisions unless a change is approved.
12. Do not invent profile, skill, project, or experience content.
13. Keep browser-console output free of errors and avoid unnecessary console logging in production.
14. Use accessible native elements where possible; do not recreate native controls without a clear need.

## 7. Design System Rules

- Use CSS custom properties from `variables.css`.
- Cyberpunk palette: dark background, cyan primary accent, violet/purple secondary accent; optional magenta only as a restrained highlight.
- Keep cyberpunk accents consistent; avoid using every neon color in every section.
- Maintain readable text/background contrast.
- Define consistent spacing, typography scale, border radius, and interaction states.
- Use glow and glitch effects sparingly.
- Use visible hover and keyboard focus states.
- Prefer CSS transitions for simple interactions; use JavaScript only when behavior requires it.
- Avoid a visual style that makes the portfolio look like an admin dashboard; retain clear portfolio storytelling and project presentation.
- Design desktop-first exploration is allowed, but final layout must adapt to tablet and mobile without overflow.

## 8. Animation and Motion Rules

- Animation intensity: moderate.
- Prefer opacity and transform for reveal effects.
- Avoid animating layout properties where possible.
- Avoid continuous decorative movement that distracts from content.
- Respect `prefers-reduced-motion: reduce`.
- Ensure content remains available when motion is disabled or JavaScript fails.
- Do not animate every element; establish a purposeful motion hierarchy.
- Use short transitions for hover/focus and simple entrance/reveal effects.
- Avoid heavy parallax, excessive glitch, and motion that delays interaction.

## 9. Responsive Strategy

Target:
- Desktop.
- Tablet.
- Mobile.

Rules:
- Use flexible layouts and relative units where appropriate.
- Avoid fixed widths that cause horizontal overflow.
- Test navigation and project cards at narrow widths.
- Check text wrapping, image scaling, and CTA spacing.
- Choose breakpoints based on content/layout needs rather than device names alone.
- Ensure tap targets and mobile navigation remain comfortable.

## 10. Accessibility and SEO

- Use landmark elements such as `header`, `nav`, `main`, `section`, and `footer`.
- Use a logical heading hierarchy.
- Provide meaningful alt text for informative images; decorative images use empty alt text.
- Ensure keyboard access and visible focus states.
- Use descriptive link text.
- Include page title and meta description.
- Use reduced-motion support.
- Verify contrast for body text and interactive elements.
- Ensure mobile menu state is communicated through appropriate ARIA attributes.

## 11. Development and Review Strategy

Each task follows this cycle:
1. Read relevant documentation.
2. Confirm the task scope.
3. Inspect existing files before editing.
4. Implement only the agreed scope.
5. Review code and affected files.
6. Test behavior and responsive layout.
7. Update `TASKS.md` only after verification.
8. Summarize files changed, tests performed, and remaining issues.

Do not mark a task complete merely because code was generated.

## 12. Quality Standards

- No broken internal or external links.
- No nonfunctional buttons.
- No known JavaScript console errors.
- No horizontal overflow at target viewport sizes.
- No unnecessary duplicated CSS/JavaScript.
- No unused assets or dead code without reason.
- No significant accessibility regressions.
- Clear naming and predictable file responsibilities.
- Cyberpunk visual direction remains cohesive and readable.
- Motion is moderate and respects reduced-motion preference.
