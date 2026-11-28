import { layouts } from "./BrandScene";
import { phases, duration } from "./phases";
const pose = ([x, y, scale, angle = 0]) => ({
  transform: `translate(${x} ${y}) rotate(${angle}) scale(${scale})`,
});
export function buildTimeline(gsap, root, compact) {
  const q = gsap.utils.selector(root),
    end = layouts[compact ? "compact" : "wide"];
  const timeline = gsap.timeline({
    paused: true,
    repeat: -1,
    defaults: { ease: "power2.inOut" },
  });
  const location = (wide, small) => (compact ? small : wide);
  const idea = location([135, 95, 1.37, -2], [44, 116, 1.2, -2]);
  const at = (key) => q('[data-layer="' + key + '"]');
  const place = (key, position, time, seconds, opacity = 1) =>
    timeline.to(
      at(key),
      { attr: pose(position), opacity, duration: seconds },
      time,
    );
  const initial = {
    identity: idea,
    card: location([289, 227, 0.75, -12], [167, 249, 0.65, -12]),
    palette: location([168, 256, 1.06, -3], [49, 272, 0.91, -3]),
    browser: location([126, 120, 1.18, 0], [44, 118, 1.1, 0]),
    phone: location([495, 184, 0.85, -3], [325, 197, 0.75, -3]),
    poster: location([307, 183, 0.3, 0], [210, 185, 0.3, 0]),
    book: location([267, 247, 0.6, -12], [132, 247, 0.6, -12]),
    growth: location([158, 281, 0.87, 0], [54, 282, 0.8, 0]),
    health: location([439, 295, 0.8, 1], [217, 282, 0.71, 1]),
  };
  phases.forEach((p) => {
    timeline.addLabel(p.label, p.start);
    timeline.addLabel(p.label + " inspected", p.inspect);
  });
  Object.entries(initial).forEach(([key, pos]) =>
    timeline.set(
      at(key),
      { attr: pose(pos), opacity: key === "identity" ? 1 : 0 },
      0,
    ),
  );
  timeline
    .set(q(".bt-plan"), { opacity: 0.65 }, 0)
    .set(q(".bt-letter"), { opacity: 0.12 }, 0)
    .set(q(".bt-mark-line"), { strokeDashoffset: 1 }, 0)
    .set(
      q(".bt-mark-fill,.bt-selection,.bt-guides,.bt-feed,.bt-cursor"),
      { opacity: 0 },
      0,
    )
    .set(q(".bt-wire"), { opacity: 1 }, 0)
    .set(q(".bt-chart"), { strokeDashoffset: 1 }, 0)
    .to(q(".bt-guides"), { opacity: 0.9, duration: 0.48 }, 0.12)
    .to(q(".bt-letter"), { opacity: 1, stagger: 0.12, duration: 0.25 }, 0.57)
    .to(q(".bt-selection"), { opacity: 1, duration: 0.28 }, 1.18);
  const cursor = q(".bt-cursor");
  const moveCursor = (x, y, time, d) =>
    timeline.to(
      cursor,
      { attr: { transform: `translate(${x} ${y})` }, duration: d },
      time,
    );
  const cx = compact ? 256 : 416,
    cy = compact ? 236 : 226;
  timeline
    .set(cursor, { attr: { transform: `translate(${cx + 24} ${cy + 18})` } }, 0)
    .to(cursor, { opacity: 1, duration: 0.25 }, 0.5);
  moveCursor(cx, cy, 0.65, 0.7);
  timeline
    .to(q(".bt-selection"), { opacity: 0, duration: 0.35 }, 2.02)
    .to(q(".bt-mark-line"), { strokeDashoffset: 0, duration: 0.85 }, 2)
    .to(q(".bt-mark-fill"), { opacity: 1, duration: 0.45 }, 2.68)
    .to(q(".bt-guides,.bt-plan"), { opacity: 0.2, duration: 0.6 }, 3.05);
  place(
    "identity",
    location([86, 69, 1.14, -3], [24, 96, 1.08, -3]),
    3.05,
    0.97,
  );
  place(
    "palette",
    location([89, 311, 1.31, -2], [36, 310, 1.02, -2]),
    3.36,
    0.72,
  );
  timeline.fromTo(
    q(".bt-chip"),
    { opacity: 0, y: 6 },
    { opacity: 1, y: 0, stagger: 0.09, duration: 0.25 },
    3.44,
  );
  place("card", location([390, 212, 1.28, 8], [253, 268, 1.01, 7]), 4.13, 0.69);
  timeline.to(cursor, { opacity: 0, duration: 0.25 }, 3.1);
  // Keep the identity and paper on the table as the wireframe takes their place.
  for (const key of ["identity", "card", "palette"])
    place(key, end[key], 5, 0.95);
  timeline.to(q(".bt-plan,.bt-guides"), { opacity: 0, duration: 0.5 }, 5);
  place("browser", location([88, 68, 1.5, 0], [39, 92, 1.15, 0]), 5.12, 0.76);
  timeline.fromTo(
    q(".bt-wire-piece"),
    { x: -8, opacity: 0.1 },
    { x: 0, opacity: 1, stagger: 0.12, duration: 0.38 },
    5.55,
  );
  moveCursor(compact ? 246 : 352, compact ? 174 : 154, 5.42, 0.02);
  timeline.to(cursor, { opacity: 1, duration: 0.2 }, 5.6);
  moveCursor(compact ? 360 : 488, compact ? 232 : 211, 5.76, 0.68);
  timeline
    .to(q(".bt-wire"), { opacity: 0, duration: 0.82 }, 6.38)
    .to(cursor, { opacity: 0, duration: 0.25 }, 6.84);
  place(
    "phone",
    location([561, 194, 1.18, 3], [354, 215, 1.02, 3]),
    7.24,
    0.79,
  );
  place("browser", end.browser, 8.13, 0.75);
  place("phone", end.phone, 8.18, 0.7);
  // Reframe the same browser as the campaign art moves into the foreground.
  place("browser", location([33, 94, 0.89, -4], [17, 99, 0.82, -3]), 9, 0.84);
  place(
    "poster",
    location([269, 95, 1.62, -5], [148, 124, 1.38, -4]),
    9.1,
    0.73,
  );
  place(
    "phone",
    location([503, 143, 1.37, 4], [336, 184, 1.19, 3]),
    9.64,
    0.62,
  );
  place(
    "poster",
    location([493, 173, 0.84, 4], [327, 195, 0.7, 3]),
    9.99,
    0.61,
  );
  timeline.to(q(".bt-feed"), { opacity: 1, duration: 0.4 }, 10.23);
  place(
    "poster",
    location([287, 100, 1.35, -5], [198, 109, 1.1, -6]),
    10.72,
    0.68,
  );
  place(
    "book",
    location([145, 208, 1.22, -10], [63, 226, 1.12, -8]),
    11.49,
    0.7,
  );
  place("book", end.book, 12.35, 0.55);
  place("poster", end.poster, 12.37, 0.54);
  place(
    "growth",
    location([112, 244, 1.58, -2], [27, 229, 1.45, -2]),
    13.04,
    0.74,
  );
  timeline.to(
    q(".bt-chart"),
    { strokeDashoffset: 0, duration: 0.87, ease: "power1.out" },
    13.78,
  );
  place(
    "health",
    location([411, 331, 1.25, 2], [258, 333, 1.12, 2]),
    14.58,
    0.65,
  );
  timeline.fromTo(
    q(".bt-check"),
    { opacity: 0 },
    { opacity: 1, stagger: 0.11, duration: 0.23 },
    14.8,
  );
  // The closing spread and the next opening share the same identity artboard.
  for (const [i, key] of [
    "browser",
    "phone",
    "poster",
    "book",
    "growth",
    "health",
  ].entries())
    place(key, end[key], 16 + i * 0.045, 0.88);
  timeline.to(q(".bt-feed"), { opacity: 0, duration: 0.6 }, 16.2);
  place(
    "phone",
    [end.phone[0], end.phone[1] - 3, end.phone[2], end.phone[3] - 0.45],
    17.1,
    1.1,
  );
  for (const key of Object.keys(end).filter((k) => k !== "identity"))
    place(key, initial[key], 19.45, 0.5, 0);
  place("identity", idea, 19.46, 0.54);
  timeline
    .to(q(".bt-mark-fill,.bt-mark-line"), { opacity: 0, duration: 0.38 }, 19.55)
    .to(q(".bt-letter"), { opacity: 0.12, duration: 0.35 }, 19.65)
    .to(q(".bt-plan"), { opacity: 0.65, duration: 0.4 }, 19.6)
    .set(q(".bt-mark-line"), { opacity: 1, strokeDashoffset: 1 }, duration);
  return timeline;
}
