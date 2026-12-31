import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import ThemeToggle from "@/components/ThemeToggle";

it("keeps both browser bar colours in sync across repeated switches", () => {
  vi.stubGlobal("matchMedia", () => ({
    matches: false,
    addEventListener() {},
    removeEventListener() {},
  }));
  vi.stubGlobal("localStorage", { setItem: vi.fn() });
  const tags = ["light", "dark"].map((scheme) => {
    const tag = document.createElement("meta");
    tag.name = "theme-color";
    tag.media = `(prefers-color-scheme: ${scheme})`;
    tag.content = scheme === "light" ? "#faf6f0" : "#14121d";
    document.head.append(tag);
    return tag;
  });
  try {
    render(<ThemeToggle langCode="en-IN" />);
    for (const [name, colour] of [["Dark", "#14121d"], ["Light", "#faf6f0"]]) {
      fireEvent.click(screen.getByRole("button", { name }));
      expect(tags.map((tag) => tag.content)).toEqual([colour, colour]);
    }
  } finally {
    tags.forEach((tag) => tag.remove());
  }
});

afterEach(() => {
  cleanup();
  delete document.documentElement.dataset.theme;
  vi.unstubAllGlobals();
});

it("names the theme the button switches to without announcing a pressed state", () => {
  vi.stubGlobal("matchMedia", () => ({
    matches: true,
    addEventListener() {},
    removeEventListener() {},
  }));
  vi.stubGlobal("localStorage", { setItem: vi.fn() });
  render(<ThemeToggle langCode="en-IN" />);

  const light = screen.getByRole("button", { name: "Light" });
  expect(light.hasAttribute("aria-pressed")).toBe(false);
  fireEvent.click(light);
  expect(document.documentElement.dataset.theme).toBe("light");

  const dark = screen.getByRole("button", { name: "Dark" });
  expect(dark.hasAttribute("aria-pressed")).toBe(false);
  fireEvent.click(dark);
  expect(document.documentElement.dataset.theme).toBe("dark");
});
