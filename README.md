# Nana's Table — food blog portfolio

React + Vite site animated with GSAP (ScrollTrigger, SplitText) and Lenis smooth scrolling.

```bash
npm install
npm run dev      # local dev server
npm run build    # production build in dist/
```

## Editing content

All copy, recipes, events, journal posts and image paths live in `src/data/content.js`.
Photos are in `public/images/` (Unsplash, free to use). Swap in the blogger's own shots and update the paths.

## Structure

- `src/lib/gsap.js`: registers GSAP plugins and holds the motion helpers
- `src/lib/SmoothScroll.jsx`: sets up Lenis, keeps it in sync with ScrollTrigger, and provides `useScrollTo()`
- `src/components/`: one component and one CSS file per section

| Section | Motion |
| --- | --- |
| Preloader | counter, cycling words, two-layer wipe |
| Hero | SplitText character rise, pointer and scroll parallax photos, spinning sticker |
| Marquee | crossing tapes whose speed and direction follow scroll velocity |
| Intro | words light up as you scroll, image pills pop in |
| Featured recipes | pinned horizontal scroll, cards tilt in, images parallax (swipe carousel on mobile) |
| Recipe index | hover list with a photo that follows the cursor |
| About | clip-path photo reveal, count-up stats |
| Supper club | tour-style date list with drawn rules |
| Journal / Gallery | clip reveals, columns drifting at different speeds |
| Newsletter | bobbing photos, magnetic button, success state |
| Footer | giant wordmark that rises as you scroll |

Animations are skipped when the visitor has `prefers-reduced-motion` turned on.
The newsletter form only shows a thank-you message. Connect it in `Newsletter.jsx` (`onSubmit`) to your email provider.
