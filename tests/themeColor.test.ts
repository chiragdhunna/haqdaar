import { readFileSync } from "node:fs";
import { describe, it, expect } from "vitest";

import { themeColor as colors } from "@/lib/theme";

const css = readFileSync("app/globals.css", "utf8");

/** The colour the layout gives the browser bar in one colour scheme. */
const themeColor = (scheme: string) =>
  colors.find(({ media }) => media === `(prefers-color-scheme: ${scheme})`)?.color;

/** On many phones the browser bar takes this colour, so it has to be the page background. */
describe("browser bar colour", () => {
  it("matches the page in light mode", () => {
    expect(css).toMatch(/--bg: var\(--paper\);/);
    expect(themeColor("light")).toBe(css.match(/--paper: (#[0-9a-f]{6});/)?.[1]);
    expect(themeColor("light")).toBeDefined();
  });

  it("matches the page in dark mode, chosen by the phone or by the button", () => {
    const system = css.match(/:root:not\(\[data-theme="light"\]\) \{\s*--bg: (#[0-9a-f]{6});/)?.[1];
    const button = css.match(/:root\[data-theme="dark"\] \{\s*--bg: (#[0-9a-f]{6});/)?.[1];
    expect(themeColor("dark")).toBeDefined();
    expect(system).toBe(themeColor("dark"));
    expect(button).toBe(themeColor("dark"));
  });
});
