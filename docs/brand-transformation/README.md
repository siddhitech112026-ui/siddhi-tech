# Brand transformation artwork

The homepage uses an illustrative interior design brand, **forma.**, to show how a name develops into a visual identity, a website, a campaign and an ongoing digital presence. The illustrated website and its marketing materials are fictional. The name needs owner clearance before commercial use.

## Playback

The master timeline loops in 20 seconds. Select any of the six stage buttons to pause on a composed inspection frame. Play continues from that frame, Pause holds the exact playhead, and Restart returns to the opening. With reduced motion enabled the initial view is the completed brand, stage selection is immediate, and Restart opens the idea stage paused. A visitor can explicitly choose Play.

The controller pauses when less than 22% of the panel is visible or when the tab is hidden. Coming back resumes previously playing work. Explicit pause survives scrolling and viewport resizing. Desktop pointer depth uses separate wrappers from the timeline. Artwork and decorative navigation are excluded from the tab order. Only deliberate control actions write to the live announcement.

## Editing

| Change | Source |
| --- | --- |
| Stage names, captions and inspection frames | `src/hero/phases.js` |
| Durations | Phase boundaries and total duration in `phases.js` and corresponding absolute-time cues in `transformationTimeline.js`. Keep inspection poses within their phase and update the loop-reset cues when changing the end time. |
| Identity, monogram, wordmark, typography, printed pieces and sample technical indicators | `src/hero/BrandScene.jsx`. The shared mark path is used in its drawn and filled versions. Update all fictional website and campaign copy when renaming the brand. |
| Brand colors | Swatches in `phases.js`, the ink and violet colors in `BrandScene.jsx`, and illustrative website colors in `brandTransformation.css`. The studio's surrounding UI uses the existing Royal Violet tokens. |
| Architectural artwork | Replace `public/forma/gallery.svg`. The same local image is cropped for desktop, mobile, journal and print. Preserve a useful crop through the center of the image. |
| Final composition | The wide and compact coordinate sets in `BrandScene.jsx` position the same assets in two arrangements. Each pose contains x, y, scale and rotation. The timeline reads these positions when assembling the final spread. |
| Intermediate composition | In `transformationTimeline.js`, the paired poses position objects during construction. Use absolute values so jumping backward can reproduce an earlier scene. |
| Controls and behavior | `BrandTransformationEngine.jsx` contains the accessible controls. `useEngine.js` owns visibility, user intent, progress, pointer depth and cleanup. |

The homepage integration is in `src/Sections.jsx`. A still, complete board renders in the initial HTML. The controller imports GSAP after mount. ResizeObserver switches to the compact artboard for a panel narrower than 450px. Motion settings, browser visibility and intersection state are tracked independently.

## Asset attribution

The architectural courtyard illustration, geometric monogram, construction drawing, stationery, browser design and campaign layouts were created for this project using SVG, HTML and CSS. All display assets are local. The typography comes from the existing licensed studio fonts, and Lucide supplies the playback icons. The original abstract form remains in earlier site sections that already use it.

## Visual review

[Idea](phase-1.png) · [Identity](phase-2.png) · [Website](phase-3.png) · [Campaign](phase-4.png) · [Visibility and care](phase-5.png) · [Complete](phase-6.png)

[Desktop hero](hero-1440.png) · [Mobile hero](hero-390.png) · [Recorded loop](preview.webm)

The WebM is a browser recording for review. The website renders the live layers and does not download the recording.

## Verification

The production build rendered all 16 routes. Six unit/component tests and nine Chrome browser test groups passed. These checks cover the full loop, forward and backward stage inspection, manual pause and restart, pointer reset, tab and viewport visibility, reduced motion, route changes, StrictMode cleanup and control bounds across nine viewport widths from 320px to 1920px. The local mobile Lighthouse run recorded zero layout shift and a 3.2-second largest contentful paint. [Full QA report](../QA.md)
