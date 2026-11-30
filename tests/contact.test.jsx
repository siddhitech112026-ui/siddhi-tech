import React from "react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import {
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
} from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import Contact from "../src/Contact";
import { env, whatsapp } from "../src/content";
import { packages } from "../src/catalogue";
function form() {
  render(
    <MemoryRouter
      initialEntries={[
        "/contact?service=website-development&package=business-website",
      ]}
    >
      <Contact />
    </MemoryRouter>,
  );
  return screen.getByRole("button", { name: "Send enquiry" }).closest("form");
}
afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
  delete env.VITE_WEB3FORMS_ACCESS_KEY;
});
describe("enquiries", () => {
  beforeEach(() => {
    env.VITE_WEB3FORMS_ACCESS_KEY = "mock-public-key";
  });
  it("validates required fields and keeps a selected package", () => {
    const f = form();
    expect(f.checkValidity()).toBe(false);
    expect(f.elements.package.value).toBe("business-website");
  });
  it("preserves failed submissions, retries and confirms only a successful response", async () => {
    const fetch = vi
      .fn()
      .mockResolvedValueOnce({
        ok: false,
        json: async () => ({ success: false }),
      })
      .mockResolvedValueOnce({
        ok: true,
        json: async () => ({ success: true }),
      });
    vi.stubGlobal("fetch", fetch);
    const f = form();
    fireEvent.change(f.elements.name, { target: { value: "Test enquiry" } });
    fireEvent.change(f.elements.email, {
      target: { value: "test@example.invalid" },
    });
    fireEvent.change(f.elements.message, {
      target: { value: "A responsive website" },
    });
    fireEvent.click(f.elements.consent);
    expect(f.checkValidity()).toBe(true);
    fireEvent.submit(f);
    await screen.findByRole("alert");
    expect(f.elements.message.value).toBe("A responsive website");
    fireEvent.submit(f);
    await waitFor(() =>
      expect(screen.getByText("Enquiry received.")).toBeTruthy(),
    );
    expect(fetch).toHaveBeenCalledTimes(2);
  });
  it("constructs an encoded WhatsApp URL only for a configured number", () => {
    expect(whatsapp("", "Hello")).toBe("");
    expect(whatsapp("+1 (202) 555-0100", "Brand & design")).toBe(
      "https://wa.me/12025550100?text=Brand%20%26%20design",
    );
  });
  it("preserves unresolved price evidence", () => {
    const pending = packages.filter((p) => p.priceType === "pending");
    expect(pending).toHaveLength(1);
    expect(pending[0].amount).toBeNull();
  });
});

it("accepts a phone-only homepage enquiry and omits detail-page fields", () => {
  render(
    <MemoryRouter>
      <Contact compact />
    </MemoryRouter>,
  );
  const form = screen.getByRole("button", { name: "Send enquiry" }).form;
  fireEvent.change(form.elements.name, { target: { value: "Test visitor" } });
  fireEvent.change(form.elements.service, {
    target: { value: "website-development" },
  });
  fireEvent.change(form.elements.message, {
    target: { value: "I would like a website." },
  });
  fireEvent.click(form.elements.consent);
  expect(form.checkValidity()).toBe(false);
  fireEvent.change(form.elements.phone, { target: { value: "5550100" } });
  expect(form.checkValidity()).toBe(true);
  expect(form.elements.budget).toBeUndefined();
});
