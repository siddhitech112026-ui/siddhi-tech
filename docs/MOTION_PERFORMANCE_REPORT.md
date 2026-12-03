# Royal Motion performance report

## Desktop interaction profile

Local Linux headless browser at 1440 × 900 CSS pixels with a 4× CPU slowdown. The sample records 90 requestAnimationFrame intervals while scrolling the service directory six pixels per callback. Five service-detail and Back round trips followed. Both browsers completed all five trips without a page error.

| Browser | Median interval | 95th percentile | Intervals over 32 ms | JS heap before / after round trips |
| --- | ---: | ---: | ---: | ---: |
| Chrome 156.0.8078.47 | 16.7 ms | 16.8 ms | 1 of 90 | 2.46 / 4.30 MB |
| Brave 158.0.8127.92 | 16.7 ms | 16.7 ms | 0 of 90 | 2.79 / 4.56 MB |

Heap readings followed forced garbage collection. The first navigation also initializes lazy code. These short samples cannot establish long-session memory behavior or physical display frame rate. The persistent scroll controller replaces per-route imports and initialization. Touch and reduced-motion configurations omit smooth wheel scrolling, shared snapshots and About parallax. The marquee pauses offscreen.

## Coverage limits

Chrome and Brave both use Chromium. Phone and tablet coverage used browser emulation. Physical devices, dynamic mobile browser chrome, Safari, Firefox, high-refresh displays and field INP were unmeasured. Real enquiry delivery was outside the motion tests.

## Mobile Lighthouse comparison

Local production homepage, Lighthouse 13.6.0 mobile configuration, headless Chrome. One baseline run on the existing build and one final run on the completed build.

| Measurement | Before | After |
| --- | ---: | ---: |
| Performance | 92 | 92 |
| Accessibility / Best practices / SEO | 100 / 100 / 100 | 100 / 100 / 100 |
| First contentful paint | 0.8 s | 0.8 s |
| Largest contentful paint | 3.3 s | 3.4 s |
| Total blocking time | 60 ms | 0 ms |
| Cumulative layout shift | 0 | 0 |

The final sample had less blocking time and a 0.1 s slower largest paint. A single before/after pair does not establish causation. Largest contentful paint remains above the 2.5 s target. [Final machine-readable results](lighthouse.json)
