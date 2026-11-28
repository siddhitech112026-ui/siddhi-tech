import { StrictMode } from "react";
import { render, waitFor, cleanup } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";

import { phases, duration, phaseAt } from "../src/hero/phases";
import BrandTransformationEngine from "../src/hero/BrandTransformationEngine";
afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});
it("keeps one live master timeline through StrictMode and releases it on unmount", async () => {
  const observers = new Set();
  vi.stubGlobal(
    "IntersectionObserver",
    class {
      constructor(cb) {
        this.cb = cb;
      }
      observe() {
        observers.add(this);
      }
      disconnect() {
        observers.delete(this);
      }
    },
  );
  vi.stubGlobal(
    "ResizeObserver",
    class {
      observe() {}
      disconnect() {}
    },
  );
  vi.stubGlobal("matchMedia", () => ({
    matches: true,
    addEventListener() {},
    removeEventListener() {},
  }));
  const mounted = render(
    <StrictMode>
      <BrandTransformationEngine />
    </StrictMode>,
  );
  const board = mounted.getByRole("region");
  await waitFor(() => expect(board.dataset.ready).toBe("true"));
  const { gsap } = await import("gsap");
  const timelines = () =>
    gsap.globalTimeline
      .getChildren(false, false, true)
      .filter((t) => t.labels?.["Complete inspected"] !== undefined);
  expect(timelines()).toHaveLength(1);
  expect(timelines()[0].paused()).toBe(true);
  expect(observers.size).toBe(1);
  mounted.unmount();
  expect(timelines()).toHaveLength(0);
  expect(observers.size).toBe(0);
});
it("assigns each inspection pose and boundary to its labelled stage", () => {
  phases.forEach((phase, i) => {
    expect(phaseAt(phase.start)).toBe(i);
    expect(phaseAt(phase.inspect)).toBe(i);
    expect(phase.inspect).toBeLessThan(phases[i + 1]?.start ?? duration);
  });
});
