# Arsitektur BentoFolio Kit

**Versi:** 2.0.0  
**Stack:** React 18 + TypeScript 5.9 + Vite 6 + Tailwind 3.4 + Framer Motion 12

---

## 1. Overview Arsitektur

```
┌─────────────────────────────────────────────────────────────────┐
│                        Browser                                   │
├─────────────────────────────────────────────────────────────────┤
│  index.html (SPA entry)                                          │
│  └── #root → React 18 createRoot                                 │
│       └── <ErrorBoundary>                                        │
│            └── <MotionConfig reducedMotion="user">               │
│                 └── <PortfolioShowcase />                        │
│                      │                                           │
│                      ├── <CurrentView />  ← 1 of 5 views         │
│                      ├── <CommandPalette />  ← Portal (⌘K)       │
│                      └── <Toast />  ← AnimatePresence            │
└─────────────────────────────────────────────────────────────────┘
```

**Prinsip desain:**
- **Single State Source**: `PortfolioShowcase` mengelola state global (route, theme, modal, toast)
- **Hash Routing**: `#/overview`, `#/projects`, dll — no server config needed
- **Portal-based UI**: Modal, Command Palette, Toast render via `createPortal` ke `document.body`
- **Theme via CSS Variables**: HSL di `tokens.css`, toggle class `.dark` di `<html>`
- **Animation Config**: `MotionConfig reducedMotion="user"` + preset spring di `presets.ts`

---

## 2. Data Flow

```
┌─────────────┐     ┌──────────────────┐     ┌────────────────────┐
│  portfolio.ts │────▶│  View Components │────▶│  DOM (React 18)    │
│  (source of   │     │  (OverviewView,  │     │  + Framer Motion   │
│   truth)      │     │   ProjectsView,  │     │  (60fps GPU)       │
└─────────────┘     │   ExplorationView,│     └────────────────────┘
                    │   ClientsView,    │
                    │   StackView)      │
                    └────────┬──────────┘
                             │
                    ┌────────▼──────────┐
                    │  Shared Components│
                    │  (Chart, Panel,   │
                    │   Modal, Spotlight)│
                    └───────────────────┘
```

**State Management:**
- **Local state**: `useState` per view (filter, search, hover, active item)
- **Global state**: `PortfolioShowcase` (route, theme, activeProject, contactOpen, toast)
- **Persisted state**: `useTheme` → `localStorage`, `useHashRoute` → `window.location.hash`
- **Cross-component events**: `CustomEvent` (`bentofolio:open-contact`, `bentofolio:open-project`, `bentofolio:toast`)

---

## 3. Komponen Utama

### 3.1 PortfolioShowcase (Shell)

**File:** `src/features/overview/PortfolioShowcase.tsx`

**Tanggung jawab:**
- Provider state global (route, theme, modal, toast)
- Render `CurrentView` berdasarkan hash route
- Mount `CommandPalette` + `Toast` (portal)
- Listen `CustomEvent` dari CommandPalette & View

**State:**
```typescript
const [activeProject, setActiveProject] = useState<CaseStudyItem | null>(null);
const [contactOpen, setContactOpen] = useState(false);
const [toastMessage, setToastMessage] = useState<string | null>(null);
```

### 3.2 View Components (5 View)

| View | File | Fitur Utama |
|------|------|-------------|
| Overview | `OverviewView.tsx` | KPI, ImpactChart, ProjectsPanel, SkillRadial, ClientReach, Spotlight |
| Projects | `ProjectsView.tsx` | Search, Filter, Sort, Grid, Modal Detail |
| Exploration | `ExplorationView.tsx` | Motion Lab (6 preset), Copy Config, Catatan Proses |
| Clients | `ClientsView.tsx` | Region Detail, Impact Chart, Summary Stats |
| Stack | `StackView.tsx` | Color Tokens, Motion Presets, Tech Stack, Filosofi |

**Shared Props:** `darkMode: boolean` (dari `useTheme`)

### 3.3 CommandPalette

**File:** `src/components/ui/CommandPalette.tsx`

**Fitur:**
- Trigger: `⌘K` / `Ctrl+K`
- Kategori: Navigasi, Aksi Cepat, Studi Kasus, Pengaturan
- Search fuzzy (label, description, keywords, shortcut)
- Keyboard nav: `↑↓` pilih, `Enter` jalankan, `Esc` tutup
- Dispatch `CustomEvent` untuk aksi cross-component

### 3.4 ModalShell

**File:** `src/components/ui/ModalShell.tsx`

**Aksesibilitas (WAI-ARIA):**
- `role="dialog" aria-modal="true" aria-label="..."`
- Portal ke `document.body` (z-index 100)
- Focus trap: `Tab`/`Shift+Tab` loop di dalam modal
- `Escape` → tutup
- Restore focus ke trigger saat tutup
- Lock `body.style.overflow = "hidden"`
- Backdrop click → tutup (optional)

**Digunakan oleh:** `ProjectDetailModal`, `ContactModal`

### 3.5 Animated Icons

**File:** `src/components/icons/AnimatedIcons.tsx`

| Icon | Variants | Digunakan Di |
|------|----------|--------------|
| `AnimatedSparkleIcon` | `active` (rotate+scale), `whileHover` | KPI, Badge, Toast, Brand |
| `AnimatedCompassIcon` | `active` (rotate loop), `whileHover` | Sidebar Eksplorasi |
| `AnimatedLayersIcon` | `active` (3 path translateY), `whileHover` | KPI Produk, Sidebar Stack |
| `AnimatedPulseChartIcon` | `active` (pathLength draw), `whileHover` | KPI Konversi |
| `AnimatedArrowIcon` | `whileHover` (translateX) | CTA Buttons |
| `AnimatedBoltIcon` | `active` (pulse), `whileHover` | Sidebar CTA, Motion Lab |

**Type Workaround:** `drawAnimation(from)` cast `Pick<MotionProps, "initial" | "animate">` untuk `pathLength` di Framer Motion 12.

---

## 4. Hooks

### 4.1 useTheme

**File:** `src/hooks/useTheme.ts`

```typescript
const { theme, isDark, setTheme, toggleTheme } = useTheme();
```

**Behavior:**
- Init: `localStorage` → `prefers-color-scheme` → `"light"`
- Toggle: update state + `document.documentElement.classList.toggle("dark")`
- Persist: `localStorage.setItem("bentofolio:theme", theme)`
- CSS: `.dark` class di `<html>` + `color-scheme` meta

### 4.2 useHashRoute

**File:** `src/hooks/useHashRoute.ts`

```typescript
const { route, navigate } = useHashRoute();
```

**Behavior:**
- Parse `window.location.hash` → `RouteId` (fallback `"overview"`)
- Listen `hashchange` event
- `navigate(id)` → update state + `window.location.hash = "/${id}"`
- Deep-linkable, browser back/forward works

---

## 5. Styling System

### 5.1 Tailwind Config

**File:** `tailwind.config.js`

- `darkMode: "class"` → manual toggle via `.dark` di `<html>`
- Color palette mapped ke CSS variables (`hsl(var(--primary))`, dll)
- Container max-width 1400px centered
- Custom radius: `lg: var(--radius)`, `md: calc(var(--radius) - 2px)`

### 5.2 CSS Tokens

**File:** `src/styles/tokens.css`

```css
:root {
  --primary: 240 85% 55%;        /* HSL */
  --background: 0 0% 100%;
  --foreground: 222.2 84% 4.9%;
  /* ... */
}
.dark {
  --background: 222.2 84% 4.9%;
  /* ... */
}
```

**Utility helpers:** `src/utils/styles.ts`
- `cn(...classes)` → join classnames, filter falsy
- `cardSurface(darkMode, extra?)` → card bg/border/shadow
- `mutedText(darkMode)` → text-slate-500/400
- `subtleSurface(darkMode, extra?)` → subtle bg/border

### 5.3 Motion Presets

**File:** `src/components/motion/presets.ts`

```typescript
export const SPRING_TACTILE: Transition = { type: "spring", stiffness: 420, damping: 30, mass: 0.8 };
export const SPRING_FLOATING: Transition = { type: "spring", stiffness: 220, damping: 22 };
export const TRANSITION_SMOOTH: Transition = { duration: 0.36, ease: [0.22, 1, 0.36, 1] };
export const MOTION_EASE = [0.22, 1, 0.36, 1] as const;
```

**Usage:** Spread ke `transition` prop Framer Motion.

---

## 6. Routing & Navigation

### 6.1 Hash Routes

| Hash | View | Dock | Group |
|------|------|------|-------|
| `#/overview` | OverviewView | ✅ | MENU |
| `#/projects` | ProjectsView | ✅ | MENU |
| `#/exploration` | ExplorationView | ✅ | EKSPLORASI |
| `#/clients` | ClientsView | ❌ | EKSPLORASI |
| `#/stack` | StackView | ✅ | STACK |

### 6.2 Sidebar Navigation

- Grouped: `MENU` → `EKSPLORASI` → `STACK`
- Active indicator: `layoutId="sidebarActivePill"` (Framer Motion layout animation)
- Icon: Lucide + AnimatedIcon

### 6.3 Floating Dock

- Fixed bottom, 4 tab (overview, projects, exploration, stack)
- Active indicator: `layoutId="floatingDockIndicator"`
- Click → `navigate(id)` + toast

---

## 7. Animasi & Performa

### 7.1 Strategi Animasi

| Jenis | Contoh | Teknik |
|-------|--------|--------|
| **Layout** | Sidebar pill, Dock indicator | `layoutId` + `transition: { type: "spring", stiffness: 380, damping: 30 }` |
| **Hover** | Card lift, Button scale | `whileHover={{ y: -4, scale: 1.02 }}` |
| **Tap** | Button press | `whileTap={{ scale: 0.98 }}` |
| **Entrance** | Staggered grid | `initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: index * 0.05 }}` |
| **Ambient** | Spotlight float, Compass rotate | `animate={{ y: [0, -5, 0] }} transition={{ duration: 4.2, repeat: Infinity }}` |
| **Draw** | Sparkle, Pulse chart | `pathLength` animate 0.7 → 1 |
| **Chart** | Bar grow, Ring draw | `motion.div` height, `motion.circle` strokeDashoffset |

### 7.2 Performa

- **GPU-only**: `transform`, `opacity` only (no layout thrashing)
- **will-change**: Minimal, hanya pada elemen yang benar-benar animasi
- **Reduced motion**: `MotionConfig reducedMotion="user"` + `@media (prefers-reduced-motion)`
- **Bundle**: ~378 kB JS (gzipped ~108 kB), code-split per view via dynamic import (future)

### 7.3 Framer Motion 12 + motion-dom 12.16

**Masalah:** Framer Motion 12.17+ breaking `transform-box: fill-box` pada SVG path.

**Solusi:** Override di `package.json`:
```json
"overrides": {
  "motion-dom": "12.16.0",
  "motion-utils": "12.12.1"
}
```

---

## 8. Aksesibilitas (a11y)

| Fitur | Implementasi |
|-------|--------------|
| **Keyboard nav** | Semua interaktif: `Tab`, `Enter`, `Escape`, `Arrow keys` |
| **Focus visible** | `focus-visible:ring-2 focus-visible:ring-[#4b55f6]` (Tailwind) |
| **ARIA** | `role="dialog"`, `aria-modal`, `aria-label`, `aria-expanded` |
| **Focus trap** | `ModalShell` loop `Tab`/`Shift+Tab` di dalam modal |
| **Restore focus** | Trigger element difokuskan saat modal tutup |
| **Reduced motion** | `prefers-reduced-motion: reduce` → disable non-essential animasi |
| **Color contrast** | AA+ di kedua tema (verified via axe-core) |
| **Screen reader** | Semantic HTML, `aria-hidden` pada dekoratif, label pada input |
| **Live region** | Toast pakai `aria-live="polite"` (implisit via AnimatePresence) |

---

## 9. Testing Strategy

### 9.1 Unit Tests (Vitest + React Testing Library)

```
src/
├── data/portfolio.test.ts       # Data integrity, types
├── utils/styles.test.ts         # cn(), cardSurface(), mutedText()
├── utils/clipboard.test.ts      # copyText() navigator + fallback
├── hooks/useTheme.test.ts       # Theme init, toggle, persist, prefers-color-scheme
└── hooks/useHashRoute.test.ts   # parseRoute, navigate, hashchange
```

**Run:** `npm run test:run`

### 9.2 Visual Regression (CDP)

**Script:** `/tmp/opencode/flow.mjs`, `flow2.mjs`

- Headless Chromium via CDP
- Capture screenshot setiap step
- Compare pixel diff vs referensi Dashboard1.html
- Verify state (route, modal, toast, sidebar, dock) via DOM query

**Run manual:** `node flow.mjs <url> <output_prefix>`

### 9.3 CI Pipeline

**File:** `.github/workflows/ci.yml`

1. `lint-and-typecheck` → `tsc --noEmit`
2. `test` → `vitest --run`
3. `build` → `tsc && vite build`
4. `smoke-test` → Preview server + CDP smoke test
5. `deploy-preview` → Netlify preview (PR only)

---

## 10. Deployment & Hosting

### 10.1 Build Output

```
dist/
├── index.html                    # 1.84 kB
├── assets/
│   ├── index-[hash].css          # 30.24 kB (6.03 kB gzip)
│   └── index-[hash].js           # 378.17 kB (108.56 kB gzip)
└── favicon.svg, manifest.webmanifest, etc.
```

### 10.2 SPA Fallback Config

**Vercel:** `vercel.json`
```json
{
  "rewrites": [{ "source": "/(.*)", "destination": "/index.html" }]
}
```

**Netlify:** `_redirects`
```
/*  /index.html  200
```

**Nginx:**
```nginx
location / {
  try_files $uri $uri/ /index.html;
}
```

### 10.3 Cache Headers

```
index.html          → no-cache, must-revalidate
assets/*.js         → immutable, max-age=31536000
assets/*.css        → immutable, max-age=31536000
favicon.*, manifest → max-age=86400
```

---

## 11. Extensibility Points

| Titik | Cara Extend |
|-------|-------------|
| **View baru** | 1. Buat `NewView.tsx` 2. Daftar di `VIEW_COMPONENTS` 3. Tambah route di `useHashRoute` + `navigation.ts` |
| **Icon animasi baru** | Buat di `AnimatedIcons.tsx` mengikuti pola `AnimatedIconProps` |
| **Preset spring baru** | Tambah ke `SPRING_PRESETS` di `ExplorationView` + `presets.ts` |
| **Token warna baru** | Update `tokens.css` + `tailwind.config.js` + `navigation.ts` dockDot |
| **Modal baru** | Extend `ModalShell` dengan props custom |
| **CommandPalette action** | Tambah item ke `allItems` array di `CommandPalette.tsx` |
| **Data source** | Ganti `portfolio.ts` static → fetch dari CMS/API (SW pattern) |

---

## 12. Known Limitations

1. **Hash routing only** — no server-side rendering, SEO terbatas (meta di `index.html` statis)
2. **Single bundle** — all views loaded upfront (~378 kB JS). Code-splitting via `React.lazy` direncanakan v2.1
3. **LocalStorage sync** — multi-tab theme sync tidak diimplementasikan (pakai `storage` event)
4. **Framer Motion 12 pin** — upgrade major butuh testing visual regression penuh
5. **No i18n** — hardcoded Bahasa Indonesia. v2.1 rencana `next-intl` / `react-i18next`

---

*Arsitektur ini dirancang untuk maintainability, performa, dan kustomisasi buyer. Setiap keputusan terdokumentasi dengan trade-off yang jelas.*