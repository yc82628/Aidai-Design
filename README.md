# Aidai-Design

Portfolio site for Aidai, 3D animator. The work and its write-ups were moved over from Aidai's old Wix site (aidaianimation.wixsite.com/moonlife); the About page is still placeholder.

## The idea

Laid out like a printed portfolio: paper pages with big type for titles, black stages where the work plays, and one highlighter colour. No nav bar: a corner **Menu** opens a full-screen menu on every page, and every page ends with a "Next" link so a visit never dead-ends.

| Page | File | What's on it |
| --- | --- | --- |
| Home | `index.html` | Cover, showreel panel (an Ember Reveal burning through the featured projects' images: hover to peek through a hole that follows the cursor, click to burn through, with "Play with sound" for the YouTube showreel), snippets from featured projects (each links to that project on Work), and "Where to start" doors to Work and About. |
| Work | `work.html` | Index grouped into four chapters, each opened by a black divider page. The layout suits the kind of work (see below). |
| About | `about.html` | Bio, portrait, experience, education, toolkit, contact (placeholder). |

### How each kind of work is shown

| Chapter | Layout |
| --- | --- |
| 3D Animation | A spread per project: title page with the story and a facts list (software, material, inspiration…), the video looping on a black stage ("Watch full screen" opens it), then stills as an Ember Reveal with a strip of thumbnails. |
| 3D Stills | The same spread without the video; renders are shown whole (never cropped) in the Ember Reveal. |
| Motion Graphics | Cards with title, a one-word theme, tools and the story. Click plays it in the viewer (YouTube or a file), and the viewer steps through all four. |
| 2D Art & Animation | A wall of drawings with filters (Illustration, Characters, Studies, Storyboards, Animation). Click opens the viewer, stepping through what the filter shows. |

Ember Reveal: with a mouse, a smouldering hole follows the cursor to peek at the next image; click to burn through to it; the thumbnail strip burns to a chosen still; "View full size" opens the viewer. On phones, tap to burn.

## Files

| File | What's in it |
| --- | --- |
| `styles.css` | Shared look and layout. Colours and fonts are tokens at the top (`--accent`, `--paper`, `--stage`). |
| `script.js` | Shared script. The content is at the top: `REEL`, `PROJECTS` (3D animation and stills), `MOTION`, `ART`, then the viewer, Ember Reveal, menu and page building. `CHAPTERS` (in the Work section) sets the chapter names and blurbs. |

## Changing the work

- Media lives in the repo (copied from the old Wix site): `images/<project>/1.webp, 2.webp…` with a small `1-thumb.webp` beside each, `images/art/01.webp…` for the drawings, and `videos/<project>.mp4`. `shots("rain-doll", 5)` lists a project's stills. Only the motion-graphics videos and their thumbnails come from YouTube.
- Adding a still: export it as WebP (about 1600px on the long side) plus a ~320px `-thumb.webp`, and raise the count in `shots(...)`.
- `PROJECTS`: `title`, `kind`, `tag`, `story` (paragraphs), `tools`, `facts` (pairs like `["Material", "Glass"]`), `stills`, and for animations `poster`, `loop` (plays inline) and `video` (plays in the viewer). `featured: true` puts it on the home page.
- `MOTION`: `title`, `label`, `story`, `tools`, and `youtube` (a video id) or `video` (a file).
- `ART`: an image and its filter `tag`.
- Showreel: `REEL` is the YouTube id; use `{ type: "video", src: "videos/showreel.mp4" }` for a file.

## Preview locally

```bash
python -m http.server 5174
```
