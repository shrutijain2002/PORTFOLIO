# Grand Theft Developer: a GTA VI-style developer portfolio

A developer portfolio built on the layout and motion of the GTA VI website (https://www.rockstargames.com/VI). Fan-made, not affiliated with Rockstar Games.

- **Layout and motion** match the live site exactly: layout, type scale, colours, timing and easing.
- **Content and artwork** are ours: the text in `CONTENT.md`, and the illustrations, logo and videos in `src/assets/`.

## Inputs

1. The user's prompts.
2. This file, and `CONTENT.md` for every word on the page.
3. `src/assets/` (artwork, logo, fonts, `hosted-media.json`) and the screen recordings in `src/references/`.
4. The live site: the source for layout, sizes, timing and motion only.

There is no earlier code, notes or known values. Never assume a value from memory or from how similar sites usually work; find it on the live site.

## Stack

React + Vite, Tailwind CSS, GSAP (ScrollTrigger), Lenis for smooth scrolling. Plain JavaScript, no TypeScript.

## Method: Record → Measure → Extract → Rebuild → Diff

1. **Record:** `src/references/` holds one screen recording per section of the live site. They are the reference for motion and never ship.
2. **Measure:** with playwright-core and headless Chrome, dump computed styles and bounding boxes from the live site, sampling every 50px of scroll at 375, 768, 1024, 1440, 1920 and 2560px wide, plus phone landscape.
3. **Extract:** read the live site's front-end code for exact triggers, durations, eases and values. Prefer these to values fitted from recordings.
4. **Rebuild:** build from the numbers.
5. **Diff:** run the same measurement on localhost and compare.

Rules:
- Measure before building. When something looks off, measure both sites; never adjust by eye.
- Before trusting live-site numbers, check that headless Chrome received the same page a real browser does (compare with the recordings).
- When a value breaks the pattern found so far, measure it at every width instead of forcing it into the pattern.

## Definition of done

A section is done only when:
- its diff is within 1px / 1% at every width above. Mobile is part of the section, never a follow-up;
- its motion matches its recording, checked frame by frame;
- its handoffs work: what happens to the previous section as it arrives, pins, navbar changes, and the cursor glow (a soft light behind the page that follows the pointer: match its size, colour, blur, layering, and when it fades or returns);
- its text fits its artwork;
- `prefers-reduced-motion: reduce` gives a readable, static version, and everything clickable works by keyboard with a visible focus outline;
- nothing earlier broke: re-run earlier sections' checks after changing shared code.

Report what was checked and what still doesn't match.

## Tools

- Measuring and diff scripts live in `tools/` and stay reusable: they take a URL, a viewport width and selectors.
- Measurement output and temporary files go in `.measure/`, which is git-ignored.

## Assets

```
src/assets/
  brand/              the logo poster (VI + wordmark) and the loader logo
  fonts/              Outfit and Barlow Condensed (free, Google Fonts)
  site/               every image the page loads, already cut to size
    hero/             collage pieces + logo layers, desktop + mobile
    meet-the-developer/  services/  highlights/  clients/  blog/  footer/
  source/             the original artwork, grouped by shape, and the hero piece outlines
  hosted-media.json   Cloudinary links to the two scroll-scrubbed videos
```

- Use `site/` as delivered and never edit it by hand. If a slot needs a different crop, re-cut it from `source/` with a script in `tools/`.
- On the first pass through the assets, record which file belongs to which section under Findings, and keep that map current.

## Artwork

Our own artwork only. Never download, hotlink or trace Rockstar's images, video, logos or fonts.

- Measure each artwork slot on the live site (box size, aspect ratio, crop, focal point) at every width and fit our art to it. Never upscale past the original size. When square art fills a wide or tall slot, place it whole and fill the rest with a blurred extension, so text baked into the art stays readable.
- Check every crop at desktop and phone widths: the subject stays in view and clear of the text over it. Put a card's text on the side where the art leaves room.
- **Hero:** match the live site's layer count, canvas size and positions so the intro lines up; measure them first. The poster shown after the intro must match the intro's last frame pixel for pixel, or the logo flickers at the swap. All logo layers come from the same source, so they stack exactly.
- If no asset fits a slot, use a plain placeholder of the right size and list it under Open differences.

## Scroll-scrubbed videos

- Import their links from `src/assets/hosted-media.json`; never copy URLs into components.
- Build renditions with Cloudinary URL transformations: keep every frame, add a keyframe every few frames, drop the audio, and give portrait phones a 9:16 crop that follows the subject. The poster is the first frame of the same crop, so nothing jumps when the video takes over.
- Check each video's real length and frame count before mapping it to scroll, and how many pixels of scroll each frame gets. If a short clip would step, play it over part of the scroll range and hold the first and last frames either side.

## Page map

| Live section | Our section |
|---|---|
| Loader | Loader, with our loader logo as the shape |
| Navbar | GTD monogram, menu icon, and a "Hire Me" pill that appears as the hero scrolls away |
| Hero (layered intro) | Our collage and logo, tagline, "Hire Me" button, tech tags, fan-made line |
| Launch Trailer | Meet the Developer: pinned scene, a wide featured card, and three project cards |
| Ultimate Edition | Services: scroll-scrubbed video backdrop and two service cards |
| Vice City, USA. | Miami, USA.: bio over the scroll-scrubbed city video |
| Feature cards | Four wide cards: Open to Work, After Hours, Case Study, Off the Clock |
| Shop | Clients: two cards |
| Featured News | Blog: three posts |
| Footer | Logo, "Build Your Own" pill, socials, links, disclaimer, "Rated D for Developer" badge |

Keep our own titles whatever the live site's headings say, and don't build promo strips or banners above the page. When the live page has something this page map doesn't, ask the user before building it.

## Content

Use the content from `CONTENT.md`, next to this file: it holds every word on the page, section by section. Put it in one content file, `src/content.js`, with one object per section, and have components read from it. `CONTENT.md` is the source of truth: when it changes, update `src/content.js` to match. A viewer makes the site theirs by editing `CONTENT.md` and swapping the artwork. Several images have titles painted into them; the copy in `CONTENT.md` matches them, so if you change one, change the other.

- **Voice:** first person ("I build…"). The developer's name appears only in the page title, the meta description and the bio.
- **Samples:** the name, projects, clients, numbers and links are samples for viewers to replace. Keep every link in one `LINKS` object, all set to `#`. Never present samples as real: where artwork shows real company logos or badges, label it "Sample".
- **Disclaimer:** "Fan-made GTA VI-style portfolio. Not affiliated with Rockstar Games." appears in the hero, the footer and the meta description. Never remove it.

## Project memory

This file is the only context that carries between prompts and sessions. Keep it current so a new session can pick up exactly where the last one stopped.

- **Progress:** update it at the end of every task, before replying: done, in progress, next, and open differences from the live site. Write it for someone with no other context.
- **Findings:** add facts as they're established (asset map, how sizes scale, breakpoints, colours, fonts, code layout, non-obvious problems) with where each was measured.
- Keep both short. Delete anything proven wrong, and collapse finished work into one line.

## Git

- Commits are authored by the user. **Never add an AI co-author or attribution line** to commits or PRs.
- Commit only when asked. Never force-push.

## Progress

**Done:** Replaced the Vite demo with an empty, centered-logo landing page; installed Tailwind CSS and GSAP; set up local fonts, favicon, page title, and description; cataloged the supplied asset library.

**In progress:** none.

**Next:** build reusable live/local measurement tools, then begin the hero section.

**Open differences:** only the static page background was measured on the live site; layout, typography, and interaction have not been compared.

## Findings

- **Asset locations:** the complete supplied library is in `Downloads\assets & ref\assets & ref\assets`; only the two brand files and three fonts have been copied to `src/assets/`. The library's `README.md` documents the image-prep rules; `source/` holds originals, while `site/` holds the ready-to-use crops. `.DS_Store` files are Finder metadata and are not page assets.
- **Brand and fonts:** `brand/logo-poster.png` is the full Grand Theft Developer logo artwork; hero logo layers and footer logo are derived from it. `brand/loader-logo.svg` is the single-colour loader wordmark and is also the current favicon. `fonts/outfit-variable.woff2` is Outfit variable; `fonts/barlow-condensed-700.woff2` and `fonts/barlow-condensed-900.woff2` are Barlow Condensed bold and black weights.
- **Hosted video:** `hosted-media.json` holds Cloudinary URLs and notes for the two scroll-scrubbed clips: `services` is a 1280×720, 24fps, 1.42s (34-frame) neck-turn clip for the Services backdrop; `city` is a 1280×720, 24fps, 6.2s (149-frame) pullback for Miami, USA. Import URLs from this file; don't copy them into components.
- **Ready-to-use hero art:** `site/hero/desktop/` and `site/hero/mobile/` each contain `shard-01.avif` through `shard-10.avif` (the ten collage pieces), `poster.avif` (poster/background), `logo-vi.avif` and `logo-gta.avif` (logo layers), and `poster-logo.avif` (poster/logo composite). Use the matching viewport folder. The README does not identify which source image produced each numbered shard.
- **Ready-to-use Meet the Developer art:** `site/meet-the-developer/scene.avif` is the scene; `featured-desktop.avif` and `featured-mobile.avif` are desktop/mobile crops of the Ride Along sportbike card; `card-1.avif`, `card-2.avif`, and `card-3.avif` are the AI Book Assistant, 3D Basketball Website, and React Native Language App cards, respectively.
- **Ready-to-use Services art:** `site/services/card-tall-desktop.avif` and `card-tall-mobile.avif` are responsive crops for Code Rescue; `card-short.avif` is the Full-Stack Builds card. The moving backdrop comes from `hosted-media.json`.
- **Ready-to-use lower-page art:** `site/highlights/open-to-work.avif`, `after-hours.avif`, `the-heist.avif`, and `off-the-clock.avif` are the four wide feature cards in that order. `site/clients/clients.avif` is the key-rack client card; `testimonial.avif` is the postcard review. `site/blog/post-1.avif`, `post-2.avif`, and `post-3.avif` cover the three posts in CONTENT.md order. `site/footer/logo.avif` is the footer logo.
- **Source illustrations:** `source/posters/` has `full-stack-developer.png`, `off-the-clock.png`, `sunset-codeposter.png`, and `the-heist-case-study.png`; `source/squares/` has `achievements.png`, `beachfront-classic-car.png`, `performance-speedboat.png`, `supercar-projects-tower.png`, and `supercar-tech-stack.png`; `source/scenes/` has `after-hours-nightclub.png`, `code-master-supercar.png`, `projects-developer-supercar.png`, `rooftop-full-stack.png`, `site-glow-hotel-sign.png`, and `sportbike-rider.png`. These are originals for making/re-cutting artwork, not the optimized page assets. Known section matches are listed below.
- **Source-to-section matches:** `source/scenes/projects-developer-supercar.png` → Meet the Developer scene; `sportbike-rider.png` → Ride Along; `site-glow-hotel-sign.png` → Code Rescue; `rooftop-full-stack.png` → Full-Stack Builds; `after-hours-nightclub.png` → After Hours. The asset README says hero shards are cut from poster, square, and scene originals, but does not map each shard to its source.
- **Other source groups:** `source/banners/alligator-float.png`, `sunset-coast.png`, and `vault-heist.png` feed Off the Clock, Open to Work, and The Heist. `source/projects/3d-basketball-website.png`, `ai-book-assistant.png`, and `react-native-language-app.png` feed project cards 2, 1, and 3. `source/clients/happy-clients-key-rack.png` and `miami-postcard-testimonial.png` feed the Clients and testimonial cards. `source/blog/ai-agents-escaped.png`, `agentic-engineering-2026.png`, and `system-design-architecture.png` feed blog posts 1, 2, and 3.
- **Hero masks:** `source/hero-masks/desktop/` and `source/hero-masks/mobile/` each contain `shard-01.png` through `shard-10.png`; each is the matching viewport's outline/mask for the correspondingly numbered hero shard.
- **Asset sizing:** source posters are 941×1672; squares are about 1254×1254; blog originals are 1672×941. Most scenes are about 16:9 (`after-hours-nightclub.png` is 1024×572; `site-glow-hotel-sign.png` is 2:1). Banners are about 5:2 (`alligator-float.png` is 2:1). `site/` crops are prepared at the page slot sizes and should not be edited by hand or upscaled.
- **Current page assets:** `src/assets/brand/logo-poster.png` is the centered logo; `src/assets/brand/loader-logo.svg` supplies the favicon; the three files in `src/assets/fonts/` provide local fonts.
- **Background:** live page body computed to `rgb(12, 13, 27)` (`#0c0d1b`) at the desktop browser viewport on 2026-11-28.
- **Starter screen:** logo is capped at 36rem wide and 80svh high; verified fully visible at 375×812, 667×375, and 1440×900.
