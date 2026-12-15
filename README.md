# Kouider-Bouabdallah Zouhir

Personal portfolio for Kouider-Bouabdallah Zouhir, a UI/UX designer and Flutter developer in Constantine. Static HTML, CSS, and JavaScript. No build step. Ready for GitHub Pages.

## Preview

From this folder:

```bash
python3 -m http.server 4173
```

Open [http://localhost:4173](http://localhost:4173).

## Structure

```
index.html
css/style.css          tokens, type, buttons, surfaces
css/responsive.css     tablet and mobile composition
css/animations.css     motion and reduced-motion
js/projects.js         canonical copy and project records
js/animations.js       scroll reveals
js/main.js             page boot
assets/fonts/          self-hosted latin subsets
assets/images/         portrait, grain, project placeholders
assets/icons/          favicon and icon sprite
projects/              case studies, added in a later phase
```

## Design system

| Token | Value |
| --- | --- |
| Background | `#100803` |
| Raised surface | `#1B0E08` |
| Text | `#F5F0E9` |
| Muted text | `#A99B91` |
| Accent | `#F07832` |
| Deep accent | `#C54A17` |
| Hairline | `rgba(255, 255, 255, 0.12)` |

Display type is Bebas Neue. Editorial headlines and labels are Barlow Condensed. Body text is Inter.

Reusable classes live in `css/style.css`: `display`, `headline`, `statement`, `title`, `label`, `btn`, `surface`, `frame`, `pill`, `container`.

## Content

`js/projects.js` is the source for projects, experience, expertise, technologies, and the sentences used across pages. Homepage sections will be marked up in HTML in later phases, using these strings.

LinkedIn, GitHub, and Behance are present as labels with empty URLs. Add the real profiles on `site.meta.socials` before launch.

`assets/images/portrait.svg` is a transparent placeholder bust. Replace it with a cutout portrait when one is available. Project covers in `assets/images/projects/` are identifiable placeholders, not product screenshots.

## Status

The home page includes the navigation, hero, marquee, about, selected work, expertise, experience, technologies, contact, and footer. Case studies live in `projects/`.
