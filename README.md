# Aidai Seidahmatova: 3D Artist & Animator Portfolio

A hand-built portfolio website for **Aidai Seidahmatova**, a 3D artist and animator who also works in motion graphics and 2D illustration. It's made for recruiters and studios, so her art is the first thing you see on every page.

**Live site → [aidai-design.vercel.app](https://aidai-design.vercel.app)**

![The home page's art wall: 3D renders, motion pieces and 2D illustrations to drag around](docs/home-canvas.jpg)

<table>
  <tr>
    <td width="72%"><img src="docs/process-page.jpg" alt="A How it was made page telling the story of the Calla Lily piece, step by step"></td>
    <td width="28%"><img src="docs/phone.jpg" alt="The site on a phone: the art wall becomes a strip to swipe"></td>
  </tr>
  <tr>
    <td align="center"><sub>How it was made: one piece's story, step by step</sub></td>
    <td align="center"><sub>On a phone</sub></td>
  </tr>
</table>

## Highlights

- **A draggable art wall.** The home page opens with a short intro, then 13 pieces across 3D, motion and 2D that you drag around with a mouse or swipe through on a phone. Click any piece to see it full size.
- **"How it was made" pages.** Pieces with a process story get a page of their own: the idea, the tests and the result, step by step.
- **The Work page, in four chapters.** 3D animation, 3D stills, motion graphics and 2D art, each with a layout that suits it, plus a full-screen viewer for images and video.
- **Ember Reveal.** On the 3D stills, a smouldering hole follows the cursor to peek at the next render; click to burn through.
- **A business page of its own.** "Work with Aidai" covers what she can help with, how working together goes, and how to get in touch, kept apart from the art.
- **Polished details.** A phone menu, smooth page transitions, keyboard controls in the viewer, a skip link, reduced motion respected, link previews for LinkedIn and messaging apps, her logo as the tab icon, and a custom 404 page.

## Built with

- **Plain HTML, CSS and JavaScript.** No framework and no build step, so it loads fast and is easy to host anywhere.
- **Data-driven content.** All the text and artwork lists live in one file (`script.js`), so the site can be updated, or reused for another artist, without touching the layout.
- **Instrument Serif and DM Sans** from Google Fonts.
- **Hosted on Vercel.**

## Credits

Designed and built by [yc82628](https://github.com/yc82628) for a friend. All artwork, renders and videos © Aidai Seidahmatova. Please don't reuse them without her permission.

---

## The design

Built for someone from a studio judging her as an artist: **the art comes first, and the business side lives on its own page**. Warm paper background, a serif for names and titles (Instrument Serif), a plain sans for reading (DM Sans), and one plum highlight (#7d4362) that suits her artwork. The Ember Reveal effect keeps its fire orange.

Navigation follows two references: a top bar that's always visible with the current page underlined (on phones it folds into a **Menu** button), centred page openings with one accented word, big faint words behind section headings, "01 — 04" counters, and a thin reading-progress line down the right edge. Every page ends with a "Next" link.

| Page | File | What's on it |
| --- | --- | --- |
| Home | `index.html` | **The intro**: her picture (a photo or an animated avatar) beside her name, role, a two-sentence summary, her tools, and buttons to the work, Work with, and the showreel. Then **the canvas**: a wall of her best pieces to drag around (a strip to swipe on phones); click one to see it full size, or, if it has a story, how it was made. Ends with one link to Work with. No contact details here. |
| Work | `work.html` | A centred heading with chapter buttons, then the work, in four chapters. |
| Upcoming | `upcoming.html` | What she's making next, as cards with a status (in progress, planned, idea), plus links to follow along. |
| About | `about.html` | Name, role, bio, portrait, experience, education, toolkit, and a link to Work with. |
| Work with | `connect.html` | The business page, in flipped (dark) colours: what she can help with (each linking to examples), how working together goes, email, an enquiry button and links. |
| How it was made | `process.html?piece=…` | One piece's story, step by step: the idea, the tries, the result. Opened from the canvas (pieces marked **Process**) and from the project on the Work page. Without `?piece=` it lists every piece that has a story. |
| Not found | `404.html` | Shown for any address that doesn't exist, with links back to Home and Work. |

### How each kind of work is shown (Work page)

| Chapter | Layout |
| --- | --- |
| 3D Animation | Title, then the video large ("Watch full screen" opens it), then the story and facts beside a smaller stills panel. |
| 3D Stills | Title, then the renders large and uncropped, with a strip of thumbnails, then the story and facts. |
| Motion Graphics | Cards that play in the viewer (YouTube or a file); the viewer steps through all four. |
| 2D Art & Animation | A wall of drawings with filters (Illustration, Characters, Studies, Storyboards, Animation). |

Ember Reveal: with a mouse, a smouldering hole follows the cursor to peek at the next image; click to burn through; the thumbnail strip burns to a chosen still; "View full size" opens the viewer. On phones, tap.

## Making it for another artist

1. **Text:** edit `SITE` at the top of `script.js` (name, full name, role, intro, the home page's `hello`, bio, email, location, toolkit, links, availability). Anything in the HTML marked `data-site="…"` shows that value.
2. **Picture:** `SITE.portrait` is her photo (portrait shaped, at least 1200px tall), on the home page and About. `SITE.avatar` is an optional animated avatar, a short looping video, shown over the photo on the home page. Until one is set, one of her renders stands in (`SITE.standIn`), captioned with its title. The site never shows a generic silhouette.
   **How it was made:** give a project in `PROJECTS` a `journey` and it gets its own page, `process.html?piece=its-slug`, linked from the canvas and the Work page. A journey is a title, an intro, and steps with a label, title, text, tools and an `img` or `video`. Sketches, tests and failed attempts make the best steps.
   **Canvas:** `CANVAS` lists the pieces on the home wall, in order: `"rain-doll/2"` (a project still), `"plough-fan"` (a project's poster and film), `"art/04"` (a 2D piece) or `"motion/after-effects"`. Eight to twelve, mixing the disciplines. A piece from a project with a `journey` opens its How it was made page.
3. **Look:** edit the settings at the top of `styles.css`: colours (`--paper`, `--ink`, `--accent`…), fonts (`--serif`, `--sans`; also change the Google Fonts link in each HTML file), corner rounding (`--radius`) and widths.
4. **Work:** edit the lists in `script.js`: `PROJECTS`, `MOTION`, `ART`, `REEL`, and `CHAPTERS` (in the Work section) for the chapter names.
5. **Upcoming and Work with:** `UPCOMING`, `SERVICES` and `STEPS` in `script.js`. Nothing made-up is ever shown: while `UPCOMING` is empty, Upcoming drops out of the menus; while `STEPS`, `SITE.email`, `SITE.availability`, `SITE.location`, `SITE.experience` or `SITE.education` are empty, their parts of the page are hidden (with no email, Work with points to LinkedIn). The Work with colours are set at `body[data-page="connect"]` in `styles.css`.

## Link previews and tab icon

When the link is shared (LinkedIn, Instagram, messages) it shows `images/share.jpg` with the page's title and description. Those tags sit at the top of each page and use the full address, `https://aidai-design.vercel.app/`: change it there if the site moves to its own domain. The tab icon is `favicon.png` (and `apple-touch-icon.png` for phones' home screens), the brush circle from her logo.

**Logo:** `SITE.logo` (`images/logo.png`) shows in the top bar of every page, with `SITE.logoLight` on the dark Work with page. Set `logo` to `""` to show her name in text instead.

## Changing the work

- Media lives in the repo: `images/<project>/1.webp, 2.webp…` with a small `1-thumb.webp` beside each, `images/art/01.webp…` for the drawings, and `videos/<project>.mp4`. `shots("rain-doll", 5)` lists a project's stills. Only the motion-graphics videos and their thumbnails come from YouTube.
- Adding a still: export it as WebP (about 1600px on the long side) plus a ~320px `-thumb.webp`, and raise the count in `shots(...)`.
- `PROJECTS`: `title`, `kind`, `tag`, `story` (paragraphs), `tools`, `facts` (pairs like `["Material", "Glass"]`), `stills`, and for animations `poster`, `loop` (plays inline) and `video` (plays in the viewer). `from: 2` starts its loops 2 seconds in (past a white opening).
- `MOTION`: `title`, `label`, `story`, `tools`, and `youtube` (a video id) or `video` (a file).
- `ART`: the filter tag of each drawing, in file order.
- Showreel: `REEL` is the YouTube id; use `{ type: "video", src: "videos/showreel.mp4" }` for a file.

## Preview locally

```bash
python -m http.server 5174
```
