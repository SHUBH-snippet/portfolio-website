# Screen recordings for the work grid

Each project card fades a short loop over its generated poster on hover. Until a
recording exists the card shows the poster and nothing breaks — `HoverVideo`
latches the first load error and stays inert, so an empty folder is a valid
state, not a bug.

## Drop-in spec

| | |
|---|---|
| Path | `public/work/<slug>.mp4` — must match the slug in `content/work/projects.ts` |
| Dimensions | **1280 × 800** (16:10, matching the card's `aspect-16/10`) |
| Length | **~6 seconds**, cut so the last frame flows into the first |
| Audio | **None.** The element is `muted` and has no controls |
| Codec | h264 (`yuv420p`), MP4 container |
| Size | **under 1.5 MB.** It loads on hover, so this is a latency budget |
| Frame rate | 30fps is plenty; 60 doubles the size for no visible gain |

Current slugs: `realtime-notes`, `fleet-metrics`, `media-pipeline`, `schema-forge`.

## Recording it

Capture at 2560 × 1600 and downscale — recording natively at 1280 × 800 gives
soft text on a HiDPI display. Show one thing happening: a single interaction the
project is actually about, not a tour of the UI. Six seconds is roughly two
deliberate actions.

## Encoding

```bash
ffmpeg -i raw.mov -vf "scale=1280:800:flags=lanczos,fps=30" -an -c:v libx264 -crf 26 -preset slow -pix_fmt yuv420p -movflags +faststart realtime-notes.mp4
```

- `-an` strips audio — a muted track is wasted bytes.
- `-crf 26` is a starting point. Raise it until you can see the difference, then
  come back one step. UI footage is mostly flat colour and compresses well.
- `-movflags +faststart` puts the index at the front so playback can begin
  before the file finishes downloading.

Check the result:

```bash
ffprobe -v error -show_entries format=size,duration -show_entries stream=width,height,codec_name realtime-notes.mp4
```

## Poster art

Nothing to do. `components/work/PosterArt.tsx` generates each poster
deterministically from the slug, so a new project gets distinct art the moment
it is added to `projects.ts`. The video layers on top of it; the poster is what
shows before hover, on touch devices, and whenever `prefers-reduced-motion` is
set.
