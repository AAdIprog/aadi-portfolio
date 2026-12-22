# Aadi Shah — portfolio

A portfolio built as a flight: takeoff on the runway, mission logs for the work,
squadron ops for open source, a cockpit panel for the stack, and a radio tower
to get in touch. The jet is one persistent React Three Fiber canvas that never
unmounts between routes; each route gives it a different flight path.

## Stack

- Next.js (App Router) + React + TypeScript
- Tailwind CSS with design tokens in `app/globals.css` (no inline CSS in JSX)
- No animation library: the motion is CSS transitions plus a few small hooks
- Content lives in `lib/content.ts` as typed local data. No CMS in v1.

## Running it

```bash
pnpm install     # or npm install
pnpm dev         # http://localhost:3100
pnpm build && pnpm start
```

## Routes

| Route | Metaphor | What it is |
| --- | --- | --- |
| `/` | Runway | Hero, takeoff intro, highlights |
| `/about` | Pilot dossier | Who I am |
| `/projects` | Mission logs | Radar of projects, with a plain list underneath |
| `/projects/[slug]` | Mission briefing | Problem, approach, my contribution, result |
| `/open-source` | Squadron ops | Contributions with links to each PR |
| `/stack` | Cockpit panel | Tools as switches, no invented percentages |
| `/contact` | Radio tower | Email, GitHub, and a message form |
| `/review` | — | Private list of every fact still marked to confirm |
| `not-found` | — | The 404, built as a page rather than a default |

## Design tokens

Everything lives in `app/globals.css`: paper, ink, one signal colour, one
hairline. Changing the palette is a three-line edit, and the loud colour is
deliberately used on a single word or a hover state rather than spread across
buttons.

## Honesty rules

- No invented metrics, clients, testimonials or experience.
- Every project states the real role and status, including where someone else
  did the hard part.
- Anything unconfirmed renders as a visible `to confirm` marker and is listed on
  `/review`. Nothing is guessed to fill a gap.

## Accessibility and performance

Keyboard navigation with visible focus states, a skip link, semantic headings,
reduced-motion support (static jet, no intro, no flight paths), a static SVG jet
fallback when WebGL is unavailable or the viewport is small, and the 3D layer
lazy-loads after the text is readable.

## Licence

All rights reserved for now. If you want people to reuse the code, swapping in
the MIT licence is a one-line change to `LICENSE.md`.

See `CREDITS.md` for assets and licences.
