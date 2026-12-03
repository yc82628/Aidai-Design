# Aidai-Design

Portfolio site for Aidai Seidahmatova, 3D artist and animator. The work and its write-ups were moved over from her old Wix site (aidaianimation.wixsite.com/moonlife). The About page details (experience, education, portrait, email, links) are still placeholders.

## The idea

Built for someone from a studio judging her as an artist: **the work is the first thing on every page**. Warm paper background, a serif for names and titles (Instrument Serif), a plain sans for reading (DM Sans), and one ember-orange highlight. A corner **Menu** opens a full-screen menu, and every page ends with a "Next" link.

| Page | File | What's on it |
| --- | --- | --- |
| Home | `index.html` | Her work fills the first screen (an Ember Reveal burning through the featured projects, with the project's name in the corner linking to it), her name and a one-line intro, **Watch showreel** (YouTube) and **See all work**. Then big tiles of every project, and a short hello with links to About and email. |
| Work | `work.html` | A short heading with chapter buttons, then straight into the work, in four chapters. |
| About | `about.html` | Name, role, bio, portrait, experience, education, toolkit, contact. |

### How each kind of work is shown (Work page)

| Chapter | Layout |
| --- | --- |
| 3D Animation | Title, then the video large ("Watch full screen" opens it), then the story and facts beside a smaller stills panel. |
| 3D Stills | Title, then the renders large and uncropped, with a strip of thumbnails, then the story and facts. |
| Motion Graphics | Cards that play in the viewer (YouTube or a file); the viewer steps through all four. |
| 2D Art & Animation | A wall of drawings with filters (Illustration, Characters, Studies, Storyboards, Animation). |

Ember Reveal: with a mouse, a smouldering hole follows the cursor to peek at the next image; click to burn through; the thumbnail strip burns to a chosen still; "View full size" opens the viewer. On phones, tap.

## Making it for another artist

1. **Text:** edit `SITE` at the top of `script.js` (name, full name, role, intro, bio, email, location, toolkit, links). Anything in the HTML marked `data-site="…"` shows that value.
2. **Look:** edit the settings at the top of `styles.css`: colours (`--paper`, `--ink`, `--accent`…), fonts (`--serif`, `--sans`; also change the Google Fonts link in each HTML file), corner rounding (`--radius`) and widths.
3. **Work:** edit the lists in `script.js`: `PROJECTS`, `MOTION`, `ART`, `REEL`, and `CHAPTERS` (in the Work section) for the chapter names.

## Changing the work

- Media lives in the repo: `images/<project>/1.webp, 2.webp…` with a small `1-thumb.webp` beside each, `images/art/01.webp…` for the drawings, and `videos/<project>.mp4`. `shots("rain-doll", 5)` lists a project's stills. Only the motion-graphics videos and their thumbnails come from YouTube.
- Adding a still: export it as WebP (about 1600px on the long side) plus a ~320px `-thumb.webp`, and raise the count in `shots(...)`.
- `PROJECTS`: `title`, `kind`, `tag`, `story` (paragraphs), `tools`, `facts` (pairs like `["Material", "Glass"]`), `stills`, and for animations `poster`, `loop` (plays inline) and `video` (plays in the viewer). `featured: true` puts it in the home hero.
- `MOTION`: `title`, `label`, `story`, `tools`, and `youtube` (a video id) or `video` (a file).
- `ART`: the filter tag of each drawing, in file order.
- Showreel: `REEL` is the YouTube id; use `{ type: "video", src: "videos/showreel.mp4" }` for a file.

## Preview locally

```bash
python -m http.server 5174
```
