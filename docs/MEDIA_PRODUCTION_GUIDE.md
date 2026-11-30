# Beyond Digital media production

The homepage film combines five original AI-generated photographic plates, the supplied handwritten Siddhi Tech mark, digital camera moves and cross-dissolves. The fictional architecture studio **forma.** gives the website, mobile screens and printed pieces one visual identity. Its imagery illustrates the studio’s services. No client work or measured marketing results appear in the film.

## Film edit

| Time | Plate and edit |
|---|---|
| 0–3 s | Macro shot of a dark card with the original Siddhi Tech mark. A slow push-in reveals the paper grain. |
| 3–7 s | A laptop and phone present the Forma architecture website. A gentle pull-back shows the responsive system. |
| 7–11 s | Letterpress cards, a letterhead and a packaging sleeve introduce the print identity. |
| 11–15 s | Three coordinated mobile campaign screens carry the visual identity into social content. |
| 15–20 s | A wide shot brings website, phone and printed assets together. The final half-second dissolves into frame one. |

The final website supplies the campaign headline and controls in HTML. Every image is hosted locally. Hero artwork reserves dark space on the left, and the portrait cut reframes the source photographs around the devices and print pieces. Both edits use 24 fps, no audio, a 20-second timeline and twelve-frame eased dissolves.

## Rebuild the reels

The production tool uses Python 3, Pillow, FFmpeg, an H.264 encoder and libvpx-vp9. These tools are only needed to regenerate the films. Vite serves the finished files directly.

```sh
python3 scripts/media/assemble-showreel.py
```

Use `--h264-encoder libopenh264` when the FFmpeg distribution provides OpenH264. Set `FFMPEG` to a custom executable path when needed. The command writes two formats each at 1920 × 1080 and 540 × 960. H.264 MP4 uses a front-loaded metadata atom for progressive playback. VP9 WebM gives browsers a second codec option.

To replace a shot, retain the filename or update the shot list in the [assembler](../scripts/media/assemble-showreel.py). Keep the original registration, handset proportions, shadow direction and wordmark intact. Review the first and final frames together for a smooth loop. Confirm text contrast and verify pause, resume, poster loading, reduced motion and the small-screen crop in a browser. New media can also replace either finished video pair directly while retaining its dimensions and filenames.

## Image production

Generated with the built-in ImageGen tool. Individual scene plates were converted to optimized WebP, with accompanying 640-pixel variants. The image prompts below describe the source art direction. The Siddhi Tech mark on the opening film card is composited from the supplied original logo.

### Hero poster

Photorealistic premium studio product still, 16:9 wide landscape, hero backdrop for a luxury creative agency. Almost black deep carbon violet gradient background and satin table, dramatic professional studio photography with rich lavender rim lighting, soft shadows and restrained reflections. Absolutely empty black negative space across the LEFT 47% for HTML headline. ALL objects concentrated in right half. Hero object large slim open graphite aluminum laptop turned slightly left on obsidian low plinth, its display shows refined monochrome editorial architecture studio website with a big sunlit layered brutalist concrete museum photograph and small black serif word “forma.” on warm white canvas. In front, slim smartphone, a couple of coordinated textured lavender/cream and charcoal stationery business cards with restrained editorial design. Framing like a high-end hardware campaign, polished detailed keys and materials, photography not cartoon, avoid generic neon, purple everywhere, floating objects, large extraneous lettering, abstract knots, watermarks, people or brands other than fictional “forma.” The display, lavender card stock and soft violet-lit studio back wall must be visible and recognizable even at medium thumbnail size.

### Shared editorial direction

High-end photorealistic product photography, full-bleed landscape framing, plausible studio shadows and material textures. Forma uses a lowercase editorial serif wordmark, monochrome architectural photography, ivory paper, charcoal and restrained royal lavender. Avoid watermarks, outside client marks and unsupported performance claims.



### Scene prompts for the film edit

Apply the shared editorial direction to each composition. Keep the hero text in the website layer so it stays sharp in every crop.

1. **Opening mark.** Photograph a plain horizontal charcoal business card on a second sheet of textured stock, on the right of a dark studio tabletop. Raking violet rim light reveals the grain. Keep the left side dark. Composite the supplied Siddhi Tech logo in soft ivory on the card.
2. **Website.** Frame a charcoal laptop and slim phone on a stone pedestal. The same monochrome Forma architecture website adapts from desktop to mobile. Use low lateral studio light, controlled highlights and a lavender backdrop.
3. **Identity.** Photograph a coordinated set of ivory letterheads, a charcoal packaging sleeve, an architectural postcard and a lavender business card. Use the fictional lowercase Forma wordmark, accurate paper edges and subtle embossing.
4. **Campaign.** Arrange three phones on a lavender stone surface, each showing a different crop of the same architecture open-studio campaign. Combine large editorial typography, architectural details and soft daylight.
5. **Complete identity.** Use the full hero-poster prompt above. Pull back gently to show the website, handset and printed pieces. Return to the opening card during the last twelve frames.

### Editorial companion scenes

For the six transformation chapters, progress from an architect’s sketchbook to the identity guidelines, a responsive website, a campaign pinboard, a site overview and the complete launch system. Use the Forma name and its architectural imagery throughout. For search, show a neutral local search interface with a business result. For maintenance, stage a three-item site-care checklist on a laptop. Light the about and contact scenes with natural window light, using working hands and envelopes as their respective focal points.

## File inventory

See the [asset inventory](ASSET_INVENTORY.md) for dimensions, scene usage and provenance.

