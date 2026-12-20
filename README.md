# Elias Varn: concept portfolio

Elias Varn is a fictional creative director, and this is his portfolio: a standalone concept study built with Next.js. The layout and motion were inspired by studying an existing creative portfolio site. Every name, client, credit and piece of work here is invented, and all imagery, video and audio is generated procedurally. The site collects no data.

## Experience

- The home page has liquid typography, scroll-driven section changes and menu cards that open on hover.
- Desktop gets a custom cursor and a draggable lure. Mobile gets a koi animation that reacts to touch. At the bottom of the page an ASCII texture opens into an underwater scene.
- The advertising archive links to fictional case files. The music page has a track picker, a waveform you can scrub and playback controls.

## Run locally

Node.js 20.9 or newer and npm.

```sh
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000/). If that port is busy, use the address printed in the terminal.

Production build:

```sh
npm run build
npm start
```

## Pages

| Route | Content |
| --- | --- |
| `/` | Home and section menu |
| `/advertising` | Archive of fictional case files |
| `/palimpsest` | Concept page for an imaginary ad archive tool |
| `/music` | Track player (generated demo audio) |
| `/about` | Fictional biography and contact |
| `/unmade` | Spec concepts for fictional clients |

Old `.html` links redirect to the extensionless routes.

## Structure

| Directory | Purpose |
| --- | --- |
| [`app/`](app/) | Next.js App Router, home page components and the route handler that serves the subpages |
| [`reference/pages/`](reference/pages/) | HTML templates for the subpages and their page-specific interactions |
| [`public/`](public/) | Shared styles, canvas effects and the generated media in `public/media/` |

## Media

Everything in `public/media/` is abstract or procedurally generated: gradients, shapes, halftones, synthesised audio and a handful of flat illustrations. The fictional names (Elias Varn, Kestrel Kitchens, Halcyon Silicon and so on) are invented and any resemblance to real companies is coincidental.
