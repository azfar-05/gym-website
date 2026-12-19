# Gym website template (demo: Iron Forge Fitness)

A one-page gym website built with plain HTML, CSS and JavaScript.
No frameworks, no build step, no packages. The demo gym, its contact
details, trainers and reviews are all fictional.

## Run it

- **Locally:** double-click `index.html` (or open it in any browser).
- **Deploy:** drag the folder into Vercel (or connect the GitHub repo) as a
  static site. No build command, output directory is the project root.

## Files

| File | What it does |
| --- | --- |
| `index.html` | Page structure. Empty containers are filled from the config. |
| `css/style.css` | All styling. Mobile-first, dark theme, accent colour via CSS variables. |
| `js/config.js` | **Every gym-specific detail.** The only file to edit for a new gym. |
| `js/main.js` | Builds the sections from the config and handles menu, tabs, FAQ, form and animations. |
| `images/` | Put real photos here. |

## Adapting it for a new gym

Open `js/config.js` and change, top to bottom:

1. `gym` – name, logo text (two parts, second is in accent colour), tagline, meta description.
2. `theme` – `accent` and `accentStrong` colours (and background if wanted).
3. `contact` – **WhatsApp number** (digits only, e.g. `919876543210`), display phone,
   email, Instagram handle, address lines, Google Maps share link.
4. `messages` – prefilled WhatsApp texts.
5. `hero` – headline lines, subtext, button labels, optional background photo.
6. `stats` – members, trainers, years, classes per week.
7. `plans` – names, prices (₹, numbers only), periods, features, which one is `popular`.
8. `timetable` – classes per day (12-hour times).
9. `trainers`, `gallery`, `testimonials`, `faqs`, `hours`.
10. `credit` – your own Zyke Dev WhatsApp number for the footer link.

> The WhatsApp numbers are placeholders (`910000000000`). Replace both
> `contact.whatsapp` and `credit.whatsapp` before sending the demo.

## Image slots

Every photo is optional. If a path is left as `""`, a styled orange-gradient
placeholder with a label is shown instead. Drop the file into `images/` and set
the path in `js/config.js`.

| Slot | Config field | Current file | Size |
| --- | --- | --- | --- |
| Hero background | `hero.image` | `images/hero.jpg` | 257 KB (1400 × 932) |
| Trainer 1 (Rohan Shetty) | `trainers[0].image` | `images/trainer-1.jpg` | 82 KB (800 × 1000) |
| Trainer 2 (Sneha D'Souza) | `trainers[1].image` | *(placeholder — no female trainer photo yet)* | — |
| Trainer 3 (Arjun Kamath) | `trainers[2].image` | `images/trainer-3.jpg` | 80 KB (666 × 1000) |
| Gallery 1 – Free weights floor (tall on desktop) | `gallery[0].image` | `images/gallery-1.jpg` | 100 KB (733 × 1100) |
| Gallery 2 – Squat racks | `gallery[1].image` | `images/gallery-2.jpg` | 261 KB (867 × 1100) |
| Gallery 3 – Group class studio | `gallery[2].image` | `images/gallery-3.jpg` | 184 KB (933 × 1400) |
| Gallery 4 – Cardio zone | `gallery[3].image` | `images/gallery-4.jpg` | 171 KB (1100 × 825) |
| Gallery 5 – Boxing corner (wide on desktop) | `gallery[4].image` | `images/gallery-5.jpg` | 214 KB (1100 × 733) |
| Gallery 6 – Locker rooms | `gallery[5].image` | `images/gallery-6.jpg` | 116 KB (733 × 1100) |

Also update each gallery item's `alt` text to describe the real photo.
Compress photos (e.g. squoosh.app) to under ~300 KB each to keep the site fast.

## Notes

- The trial-class form has no backend: it opens WhatsApp with the visitor's
  details filled in. Nothing is stored.
- Animations are turned off automatically for visitors who prefer reduced motion.
- Tested at 360px, 768px and 1280px widths.
