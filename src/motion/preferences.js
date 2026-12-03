const desktopQuery =
  "(min-width: 1024px) and (hover: hover) and (pointer: fine)";
export function readMode() {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return "reduced";
  return matchMedia(desktopQuery).matches && !navigator.connection?.saveData
    ? "full"
    : "light";
}
export function watchMode(callback) {
  const sources = [
    matchMedia("(prefers-reduced-motion: reduce)"),
    matchMedia(desktopQuery),
    navigator.connection,
  ];
  sources.forEach((source) => source?.addEventListener("change", callback));
  return () =>
    sources.forEach((source) =>
      source?.removeEventListener("change", callback),
    );
}
