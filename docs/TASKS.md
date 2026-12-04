# Development Tasks — Marshall Portfolio

**Project:** Marshall Portfolio  
**Status:** Planning and Approval  
**Design:** Cyberpunk  
**Stack:** HTML5, CSS3, Vanilla JavaScript  
**Animation:** Moderate  
**Initial Release:** Static website

Task hanya boleh ditandai selesai setelah hasilnya diperiksa. Jangan mengubah status menjadi selesai hanya karena kode telah dibuat oleh AI.

---

## Phase 1 — Planning and Approval

- [x] Define project objectives.
- [x] Define target audience.
- [x] Define website sections.
- [x] Select technology stack: HTML, CSS, Vanilla JavaScript.
- [x] Select visual direction: Cyberpunk.
- [x] Select animation intensity: Moderate.
- [x] Draft architecture and folder structure.
- [x] Clarify initial Cyberpunk art direction: dark-first, cyan primary, purple/violet secondary, restrained accent/glow.
- [x] Clarify moderate motion scope and reduced-motion requirement.
- [ ] Review and approve PRD.md.
- [ ] Review and approve ARCHITECTURE.md.
- [ ] Review and approve TASKS.md.
- [ ] Confirm profile and project content to be published.

**Definition of Done:**
- Ketiga dokumen konsisten.
- Tidak ada keputusan utama yang masih bertentangan.
- Konten yang akan ditampilkan dapat diverifikasi.
- Design direction dan batas motion telah disetujui.

## Phase 2 — Project Setup

- [ ] Create project folder.
- [ ] Add approved documentation under `docs/`.
- [ ] Create `index.html`.
- [ ] Create CSS entry point and required CSS files.
- [ ] Create JavaScript entry point and required modules.
- [ ] Create assets folders.
- [ ] Connect stylesheet and JavaScript module.
- [ ] Start project using a local development server.

**Definition of Done:**
- Folder sesuai architecture yang disetujui.
- `index.html` dapat dibuka melalui local server.
- CSS dan JavaScript berhasil dimuat.
- Tidak ada error awal di browser console.

## Phase 3 — Design System and Visual Foundation

- [ ] Define dark background and surface colors.
- [ ] Define cyan primary and violet/purple secondary accents.
- [ ] Define optional accent color use (limited, if needed).
- [ ] Define text colors and contrast states.
- [ ] Select typography and fallback fonts.
- [ ] Define spacing scale and container widths.
- [ ] Define buttons, links, cards, borders, and focus states.
- [ ] Define cyberpunk visual motifs (grid, line, panel, restrained glow) and where they may be used.
- [ ] Define moderate motion and transition rules.
- [ ] Verify `prefers-reduced-motion` behavior.
- [ ] Review design tokens and visual direction before section implementation.

**Definition of Done:**
- Design tokens tersimpan terpusat.
- Warna dan typography konsisten.
- Konten tetap terbaca dan contrast diperiksa.
- Efek cyberpunk tidak mengganggu penggunaan.
- Motion rules disepakati dan reduced-motion diperhatikan.

## Phase 4 — Section Development

### 4.1 Navbar
- [ ] Build desktop navbar.
- [ ] Add section navigation links.
- [ ] Add Contact CTA.
- [ ] Build mobile menu.
- [ ] Add keyboard and focus behavior.
- [ ] Set and test `aria-expanded`/menu state.
- [ ] Verify all navigation targets.

**Definition of Done:** Semua tautan bekerja, mobile menu dapat digunakan, dan navigasi dapat diakses dengan keyboard.

### 4.2 Hero
- [ ] Add full name and role.
- [ ] Add factual short introduction.
- [ ] Add View Projects CTA.
- [ ] Add Contact Me CTA.
- [ ] Add approved cyberpunk visual treatment.
- [ ] Add optional restrained entrance animation.
- [ ] Verify desktop and mobile layout.

**Definition of Done:** Identitas mudah dipahami, CTA berfungsi, teks tetap terbaca, dan visual/animasi tidak menghalangi konten.

### 4.3 About
- [ ] Add personal introduction.
- [ ] Add education information.
- [ ] Add web development background.
- [ ] Review accuracy of all statements.

**Definition of Done:** Informasi sesuai riwayat pemilik dan tidak memuat klaim yang belum terverifikasi.

### 4.4 Skills
- [ ] Add frontend skills.
- [ ] Add backend skills.
- [ ] Add database skills.
- [ ] Add relevant development tools.
- [ ] Review skill claims for accuracy.

**Definition of Done:** Setiap skill benar-benar dikuasai dan dapat dijelaskan oleh pemilik.

### 4.5 Projects
- [ ] Add palm-oil seedling inventory project.
- [ ] Describe problem and main features.
- [ ] Explain personal contribution accurately.
- [ ] Add library website project.
- [ ] Explain team and individual contribution.
- [ ] Add Laravel project with accurate status and role.
- [ ] Prepare project screenshots.
- [ ] Add demo/repository links only when available.
- [ ] Verify all project descriptions and technologies.

**Definition of Done:** Setiap project memiliki deskripsi, kontribusi, teknologi, visual yang sesuai, dan tautan yang valid jika tersedia.

### 4.6 Experience
- [ ] Add internship experience.
- [ ] Add organizational experience.
- [ ] Verify dates, roles, and responsibilities.

**Definition of Done:** Riwayat pengalaman akurat dan ringkas.

### 4.7 Contact
- [ ] Add email link.
- [ ] Add LinkedIn link.
- [ ] Add GitHub link if ready to display.
- [ ] Add functional contact CTA.
- [ ] Verify external links.

**Definition of Done:** Semua tautan menuju alamat yang benar dan dapat digunakan.

## Phase 5 — Motion and Interaction

- [ ] Implement smooth section navigation where appropriate.
- [ ] Implement moderate scroll reveal with fallback behavior.
- [ ] Add hover and focus transitions.
- [ ] Implement mobile navigation transitions.
- [ ] Add purposeful micro-interactions.
- [ ] Verify reduced-motion behavior.
- [ ] Check for distracting, excessive, or performance-heavy effects.

**Definition of Done:** Animasi halus, tidak menghalangi konten, tidak menyebabkan layout shift yang mengganggu, dan tetap nyaman digunakan.

## Phase 6 — Responsive Testing

- [ ] Test desktop layout.
- [ ] Test tablet layout.
- [ ] Test mobile layout.
- [ ] Test navbar and mobile menu.
- [ ] Test project cards and images.
- [ ] Check text wrapping and CTA spacing.
- [ ] Check horizontal overflow.
- [ ] Check tap target usability.

**Definition of Done:** Tidak ada konten terpotong atau horizontal overflow yang tidak diinginkan pada ukuran layar yang diuji.

## Phase 7 — Quality Assurance

- [ ] Check all internal links.
- [ ] Check all external links.
- [ ] Check all buttons and interactions.
- [ ] Check browser console.
- [ ] Check image loading and alt text.
- [ ] Check keyboard navigation and focus states.
- [ ] Check color contrast.
- [ ] Check page title and meta description.
- [ ] Check reduced-motion mode.
- [ ] Review unused files and duplicated code.
- [ ] Re-test after fixes.

**Definition of Done:** Tidak ada masalah kritis yang diketahui; semua fitur utama telah diuji.

## Phase 8 — Deployment

- [ ] Select hosting suitable for a static website.
- [ ] Prepare production files.
- [ ] Deploy website.
- [ ] Verify live website on desktop and mobile.
- [ ] Verify live links and assets.
- [ ] Complete README.md with project overview and run instructions.

**Definition of Done:** Website dapat diakses publik, seluruh aset termuat, tautan utama berfungsi, dan README menjelaskan project.

---

## Current Status

**Current Phase:** Planning and Approval  
**Current State:** Revised documentation prepared; approval pending.  
**Next Task:** Review and approve PRD.md, ARCHITECTURE.md, and TASKS.md. Do not start implementation before approval.

## Change Log

### Cyberpunk / Vanilla / Moderate Revision
- Retained original portfolio sections, project list, experience, and constraints.
- Clarified Cyberpunk visual direction: dark-first, cyan primary, violet/purple secondary, limited accent color, restrained glow, readable typography.
- Clarified Vanilla stack and prohibited unapproved frameworks/libraries.
- Expanded moderate motion guidelines and reduced-motion/fallback expectations.
- Added design-system tasks and review checkpoints.
- Maintained Planning and Approval status; coding tasks remain unchecked.
