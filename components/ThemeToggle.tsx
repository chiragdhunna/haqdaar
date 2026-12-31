"use client";

import { useEffect, useSyncExternalStore } from "react";
import { Sun, Moon } from "lucide-react";
import { t } from "@/content/i18n";
import { THEME_COLORS } from "@/lib/theme";

type Theme = "light" | "dark";

/**
 * The one thing this app puts in browser storage, and deliberately the only one: a single
 * string, "light" or "dark". It is a display preference, not personal data — no answer, and
 * nothing derived from one, is ever persisted (see docs/privacy.md). Without it the theme resets
 * on every navigation, which is worse than storing five characters.
 */
const STORAGE_KEY = "haqdaar-theme";
const CHANGE_EVENT = "haqdaar-theme-change";
const DARK_QUERY = "(prefers-color-scheme: dark)";

/**
 * The theme lives in the DOM (`data-theme`) and the OS, not in React — so it is read with
 * `useSyncExternalStore` rather than mirrored into state by an effect. That keeps a single
 * source of truth and avoids the cascading render an effect-then-setState pair causes.
 */
function subscribe(onChange: () => void) {
  const media = window.matchMedia(DARK_QUERY);
  media.addEventListener("change", onChange);
  window.addEventListener(CHANGE_EVENT, onChange);
  return () => {
    media.removeEventListener("change", onChange);
    window.removeEventListener(CHANGE_EVENT, onChange);
  };
}

function readTheme(): Theme {
  const chosen = document.documentElement.dataset.theme;
  if (chosen === "light" || chosen === "dark") return chosen;
  return window.matchMedia(DARK_QUERY).matches ? "dark" : "light";
}

/** The server cannot know the visitor's theme; the label corrects itself on hydration. */
function serverTheme(): Theme {
  return "light";
}

export default function ThemeToggle({ langCode }: { langCode: string }) {
  const theme = useSyncExternalStore(subscribe, readTheme, serverTheme);
  const next: Theme = theme === "dark" ? "light" : "dark";
  const label = t(langCode, next === "dark" ? "theme.dark" : "theme.light");

  // Wait until hydration before changing the browser colours. The tags live in
  // the shared layout so they remain in place during client-side navigation.
  useEffect(() => {
    if (document.documentElement.dataset.theme !== theme) return;
    document.querySelectorAll<HTMLMetaElement>('meta[name="theme-color"]').forEach((tag) => {
      tag.content = THEME_COLORS[theme];
    });
  }, [theme]);

  function toggle() {
    document.documentElement.dataset.theme = next;
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Private browsing or a full quota: the theme still applies for this page view.
    }
    window.dispatchEvent(new Event(CHANGE_EVENT));
  }

  const Icon = next === "dark" ? Moon : Sun;

  return (
    <button
      type="button"
      onClick={toggle}
      // The label names the next theme. A pressed state would describe the current one.
      aria-label={label}
      title={label}
      className="pop bubble border border-border bg-surface text-text-muted hover:text-accent"
    >
      <Icon aria-hidden="true" className="size-[1.5rem]" strokeWidth={2} suppressHydrationWarning />
    </button>
  );
}
