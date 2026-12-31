# Afnan Naseem, portfolio

Personal portfolio of Afnan Naseem, technical project manager. It opens on a real-time 3D scene: a liquid chrome core with chrome orbit rings that settle into one plane as you scroll. After that come a sideways-scrolling case study gallery, a career timeline, a toolkit and a contact section.

## Stack

- [Vite](https://vite.dev) + [React 18](https://react.dev)
- [three.js](https://threejs.org) through [React Three Fiber](https://r3f.docs.pmnd.rs) and [drei](https://drei.docs.pmnd.rs)
- [Lenis](https://lenis.darkroom.engineering) for smooth scrolling
- Inter Tight and Instrument Serif, self-hosted with Fontsource

## Run it

```bash
npm install
npm run dev       # local dev server at http://localhost:5173
npm run build     # production build in dist/
npm run preview   # serve the production build
npm run lint
```

## Editing content

All the copy (case studies, habits, timeline, toolkit and contact links) lives in `src/data/content.js`. Change it there and the page updates. A contact link left as an empty string is hidden.

## Structure

```
src/
  data/content.js          all site copy
  lib/store.js             shared scroll and pointer state, helpers
  lib/useSmoothScroll.js   Lenis setup
  components/
    Header.jsx             corner name, Index button, full-screen menu
    Cursor.jsx             custom cursor (fine pointers only)
    Hero.jsx               name and intro
    Align.jsx              scroll section that aligns the orbits
    Marquee.jsx            client and partner strip
    Work.jsx               horizontal case study gallery
    Approach.jsx           four habits with animated line drawings
    Path.jsx               career timeline and education
    Toolkit.jsx            skills
    Contact.jsx            contact and footer
    scene/
      Scene.jsx            canvas, studio lighting, camera rig
      LiquidCore.jsx       noise-displaced chrome with a thin-film sheen
      Orbits.jsx           five rings with satellites
      Dust.jsx             particle field
      noise.glsl.js        simplex noise and warp shader code
```

The 3D scene is lazy-loaded as its own chunk, so the text paints first. It stops rendering once it scrolls out of view, and every animation turns off when the visitor's system asks for reduced motion.
