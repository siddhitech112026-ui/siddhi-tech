export const phases = [
  ["Idea", "The first idea", "A name and a space to explore.", 0, 1.85],
  [
    "Identity",
    "Brand identity",
    "A mark, a palette and a typographic voice.",
    2,
    4.85,
  ],
  [
    "Website",
    "Digital experience",
    "One identity, composed for every screen.",
    5,
    8.85,
  ],
  [
    "Marketing",
    "Creative campaign",
    "From a printed edition to a social story.",
    9,
    12.22,
  ],
  [
    "Growth",
    "Visibility & care",
    "Search, monitoring and ongoing support.",
    13,
    15.85,
  ],
  [
    "Complete",
    "Complete digital brand",
    "From the first idea to a complete digital presence.",
    16,
    18.65,
  ],
].map(([label, title, description, start, inspect]) => ({
  label,
  title,
  description,
  start,
  inspect,
}));
export const duration = 20;
export const palette = ["#171338", "#6D28D9", "#A78BFA", "#EDE9FE", "#F4C66C"];
export const phaseAt = (time) => phases.findLastIndex((p) => time >= p.start);
