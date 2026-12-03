// @vitest-environment jsdom
import React from "react";
import { beforeEach, afterEach, expect, test, vi } from "vitest";
import { render, screen, fireEvent, waitFor, cleanup } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";

beforeEach(() => {
  vi.resetModules();
  vi.stubEnv("VITE_GOOGLE_ANALYTICS_ID", "G-TEST123");
  localStorage.clear();
  delete window.gtag;
  delete window.dataLayer;
});
afterEach(() => { cleanup(); vi.unstubAllEnvs(); });

test("analytics requires consent and disables collection when withdrawn", async () => {
  const { default: Analytics, track } = await import("../src/seo/Analytics");
  render(<MemoryRouter><Analytics /></MemoryRouter>);
  await screen.findByRole("button", { name: "Allow analytics" });
  expect(document.querySelector('script[src*="googletagmanager"]')).toBeNull();
  fireEvent.click(screen.getByRole("button", { name: "Allow analytics" }));
  await waitFor(() => expect(document.querySelector('script[src*="googletagmanager"]')).not.toBeNull());
  track("generate_lead", { service: "website-development" });
  expect(window.dataLayer.some(entry => entry[0] === "event" && entry[1] === "generate_lead")).toBe(true);
  fireEvent.click(screen.getByRole("button", { name: "Privacy settings" }));
  fireEvent.click(screen.getByRole("button", { name: "Decline" }));
  await waitFor(() => expect(window["ga-disable-G-TEST123"]).toBe(true));
  const count = window.dataLayer.length;
  track("generate_lead");
  expect(window.dataLayer.length).toBe(count);
});
