# Kyrillos Maher Nassief — Portfolio

A research/industry-hybrid portfolio for an AI researcher specializing in
speech recognition. Built with React + Vite, animated with Framer Motion,
and architected so the current static data can be swapped for a real
backend API without touching any component.

**Visual direction:** "Signal Console" — a dark, instrument-panel aesthetic
(amber/cyan accents, monospace data labels, an animated waveform motif)
that literalizes speech recognition as the page's recurring visual idea,
instead of a generic dark-mode gradient portfolio.

---

## Quick start

```bash
npm install
npm run dev      # http://localhost:5173
```

```bash
npm run build    # production build → dist/
npm run preview  # preview the production build locally
```

---

## Project structure

```
src/
├── components/
│   ├── layout/        Header, Footer, Layout, PageHeader
│   ├── sections/       Hero, PreviewSection, SkillsSection, ContactCta...
│   ├── cards/           PublicationCard, ProductionCard, RepoCard
│   ├── ui/              Button, Tag, StatusBadge, Waveform, Reveal, Loader...
│   ├── chatbot/         ChatbotWidget (future-feature placeholder, see below)
│   └── utility/         ScrollToTop
├── pages/                One file per route (HomePage, PublicationsPage, ...)
├── data/                  STATIC data only. Edit these files to update content.
├── services/              The data access layer — see "Static → API" below.
├── hooks/                 useAsyncData (shared loading/error/data pattern)
└── styles/                tokens.css — all design tokens (colors, type, spacing)
```

---

## Editing your content (today)

Everything you'll want to personalize lives in `src/data/`:

| File | Controls |
|---|---|
| `data/profile.js` | Name, tagline, bio, links, highlights, skills |
| `data/publications.js` | Papers, preprints, theses |
| `data/productionProjects.js` | Shipped / industrial / "in production" work |
| `data/repositories.js` | Open-source repos |

Each entry is a plain JS object — add, remove, or edit array items directly.
No other file needs to change for content updates.

To swap in real photos/screenshots, drop images in `src/assets/` and set
the `image` field on any data entry to the imported path.

---

## Static → API: how the swap works

The whole point of the `services/` layer is that **components never call
`fetch` and never import from `data/` directly** — they call a service
function like `getPublications()`. Today that function returns the static
array (with a small simulated delay so loading states are visible). Later,
flip one setting and the exact same function calls your real backend.

### Step 1 — point at your backend

Copy `.env.example` to `.env` and set:

```
VITE_DATA_SOURCE=api
VITE_API_BASE_URL=https://your-api.example.com/api
```

### Step 2 — implement matching endpoints

Each service function maps to one REST endpoint. Build these on your
backend (any framework — Express, FastAPI, Django, etc.) and return JSON
shaped like the corresponding file in `src/data/`:

| Service function | Endpoint | Shape reference |
|---|---|---|
| `getProfile()` | `GET /profile` | `data/profile.js` → `profile` |
| `getSkills()` | `GET /skills` | `data/profile.js` → `skills` |
| `getPublications()` | `GET /publications` | `data/publications.js` |
| `getPublicationById(id)` | `GET /publications/:id` | single object from above |
| `getProductionProjects()` | `GET /projects/production` | `data/productionProjects.js` |
| `getRepositories()` | `GET /repositories` | `data/repositories.js` |
| `submitContactForm(data)` | `POST /contact` | `{ name, email, subject, message }` |
| `sendChatMessage(msg, history)` | `POST /chat` | `{ message, history }` → `{ reply }` |

That's it — no component code changes. `apiClient.js` already handles
base URL, JSON headers, timeouts, and error wrapping.

### Optional: per-feature override

If you want some data live and some static (e.g. publications from a real
CMS, but repos still static), you can ignore the global `DATA_SOURCE` flag
and edit a single service file's `if (DATA_SOURCE === 'api')` branch to
always be true/false for that resource.

---

## The chatbot — future feature, already wired

`components/chatbot/ChatbotWidget.jsx` is a fully working floating chat
panel (open/close, message history, typing indicator, input). It currently
calls `services/chatbotService.js`, which returns rotating placeholder
replies and is clearly labeled "Future Feature · Not Yet Connected" in the
UI so visitors aren't misled.

To go live: implement a `POST /chat` endpoint (e.g. calling an LLM with
context about Kyrillos's work) and flip `VITE_DATA_SOURCE=api` — the
widget will start sending real conversations automatically.

---

## Design tokens

All colors, type, spacing, and motion timing live in
`src/styles/tokens.css` as CSS custom properties. Change a value once
there and it propagates everywhere — there are no hard-coded hex codes
in component CSS.

Fonts: **Space Grotesk** (display), **IBM Plex Sans** (body),
**IBM Plex Mono** (data labels/instrument readouts), loaded via Google
Fonts in `index.html`.

## Tech stack

- React 18 + Vite
- React Router v6 (client-side routing)
- Framer Motion (scroll reveals, hero entrance, chatbot transitions)
- lucide-react (icons)

## Accessibility & performance notes

- All interactive elements have visible keyboard focus states.
- Animations respect `prefers-reduced-motion`.
- Images are lazy by default via native `loading="lazy"` once you add real ones.
- Skeleton loaders and error states are built into every data-fetching page.
