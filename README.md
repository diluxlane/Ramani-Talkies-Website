# Ramani Talkies — Website

A Zyberlane concept project: the Ramani Talkies film production studio site built from a single
full-page design reference, with its own type system, layout and motion.

**Live:** https://ramani-talkies-website-zyberlane.vercel.app

![Ramani Talkies](screenshot.jpg)

## What it is

Ramani Talkies is a film production studio: production, editing, visual effects, sound design, live
streaming and animation, from first concept to final cut. This build follows the reference page for
page: a hero with a cut-out camera on the studio gradient and a full-bleed marquee wordmark, service
tabs, the studio statement with its four counters, a behind the scene gallery, a testimonial, the
contact call to action and the footer with the credits card. Inner pages for privacy, terms and
credits, plus a 404.

## Stack

- Static HTML, CSS and JavaScript. No framework and no build step.
- GSAP 3.12.5 with ScrollTrigger, and Lenis 1.1.14, both vendored so nothing loads from a CDN.
- Archivo for display and Inter Tight for body text, from Google Fonts.
- Images as webp ladders at two to three widths each, served through `srcset`.

## Motion

Scroll is smoothed with Lenis (lerp 0.09) driven by the GSAP ticker, so every scroll-linked tween
reads off one clock.

| Element | Motion |
| --- | --- |
| Page intro | Hero camera settles from a slight scale-up, 1.5s expo.out; labels fade up; wordmark rises into place, 1.2s |
| Hero wordmark | Infinite marquee, `xPercent -50` loop, 30s linear, slows to a quarter on hover |
| Section headings | Word mask reveal, 1.05s expo.out, 0.045s stagger |
| Paragraphs and blocks | Fade and rise, 0.85s power3.out, 0.07s stagger inside a group |
| Behind the scene figures | Clip-path reveal, 1.15s power4.inOut; parallax layers scrub ±12% |
| Statement counters | Count up over 1.7s power2.out, fired once at 88% of the viewport |
| Service tabs | Panel fade 0.55s with a clip-path image wipe, 0.9s power4.inOut |
| Testimonial | Quote out 0.24s power2.in, in 0.45s power3.out |
| Nav | Hides on scroll down, returns on scroll up, solid past 60px |

All motion is off under `prefers-reduced-motion: reduce`, and the page renders complete without
JavaScript.

## Repository layout

```
index.html            the home page
privacy.html          inner pages
terms.html
credits.html
404.html
assets/css/style.css  tokens, layout, responsive rules
assets/js/main.js     motion and interaction
assets/js/vendor/     GSAP, ScrollTrigger, Lenis
assets/img/           webp ladders, favicons, share image
```

## Run locally

Any static server works:

```
python3 -m http.server 8099
```

## Credits

Inspired by Ramani Talkies. Presented by Zyberlane — https://zyberlane.com

This is a concept project. It is not affiliated with, endorsed by or operated by any studio of the
same name. Photography is free-licence stock from Pexels. Type belongs to its foundries, and GSAP,
ScrollTrigger and Lenis to their authors. Site build and code © Zyberlane.
