# Ramani Talkies

A concept website for **Ramani Talkies**, a film production studio. Built from a single full-page design reference: same name, same content, same layout intent.

Adapted by Zyberlane. Presented by [zyberlane.com](https://zyberlane.com).

## What is here

- `index.html` — home page: hero with the marquee wordmark, service tabs, studio statement with counters, behind the scene gallery, testimonial, contact call to action, footer with the credits card.
- `privacy.html`, `terms.html`, `credits.html` — inner pages.
- `404.html` — not-found page.
- `assets/css/style.css` — design tokens, type scale, layout, responsive rules.
- `assets/js/main.js` — motion and interaction.
- `assets/js/vendor/` — GSAP 3.12.5, ScrollTrigger 3.12.5, Lenis 1.1.14 (vendored, no CDN at runtime).
- `assets/img/` — webp image ladders at two to three widths per image, plus favicons and the share image.

## Motion

Scroll is smoothed with Lenis (lerp 0.09) driven by the GSAP ticker, so every scroll-linked tween reads off one clock.

| Element | Motion |
| --- | --- |
| Page intro | Hero camera settles from a slight scale-up over 1.5s expo.out, hero labels fade up from CSS, wordmark rises into place over 1.2s |
| Hero wordmark | Infinite marquee, `xPercent -50` loop, 30s linear, repeat -1; slows to a quarter speed on hover |
| Section headings | Word mask reveal, 1.05s expo.out, 0.045s stagger, triggered at 72% of the viewport |
| Paragraphs and blocks | Fade and rise, 0.85s power3.out; grouped children stagger 0.07s |
| Behind the scene figures | Clip-path reveal, `inset(0 0 100% 0)` to `inset(0)`, 1.15s power4.inOut, 0.09s between figures |
| Parallax layers | ±12% `yPercent` scrub across the section |
| Statement counters | Count up over 1.7s power2.out, fired once at 88% of the viewport |
| Service tabs | Panel fades in 0.55s power3.out; the image wipes with a clip-path over 0.9s power4.inOut |
| Testimonial | Quote swaps out at 0.24s power2.in and back in at 0.45s power3.out, driven by prev/next |
| Nav | Hides on scroll down and returns on scroll up, gains a solid background past 60px |
| Credits card | Dialog opens from the "i" button in the footer |

Every animation is disabled under `prefers-reduced-motion: reduce`, and the page renders complete without JavaScript.

## Run locally

Any static server works:

```bash
python3 -m http.server 8099
```

## Images

Photography is free-licence stock (Pexels), compressed to webp and served through `srcset` so phones fetch the small file and desktops the large one. Licence details are on `credits.html`.

## Credits

Adapted by Zyberlane. Presented by [zyberlane.com](https://zyberlane.com). This is a concept project and is not affiliated with any existing studio of the same name.
