/**
 * Typography tokens — Stage 1, Phase 1.2 (specs/roadmap.md Phase 1.2).
 *
 * Type scale extracted from `design/job app tracker reference.png`:
 * geometric sans (Inter), bold display headings, clear hierarchy.
 * Loaded at the app root via `useFonts` in `src/app/_layout.tsx`.
 *
 * Scale entries are named for their role in the reference, not their
 * size: consumers pick by purpose (`pageTitle` for "Applications").
 */

/** Font family constants — the faces loaded in `src/app/_layout.tsx`. */
export const fontFamily = {
  /** Inter Regular (400). */
  regular: "Inter_400Regular",
  /** Inter Medium (500) — labels, chips, emphasized body. */
  medium: "Inter_500Medium",
  /** Inter SemiBold (600) — section headings, card titles. */
  semiBold: "Inter_600SemiBold",
  /** Inter Bold (700) — page titles, metric values. */
  bold: "Inter_700Bold",
  /** Inter ExtraBold (800) — display greeting ("Alex 👋"). */
  extraBold: "Inter_800ExtraBold",
} as const;

export type TypeScaleEntry = {
  /** Font size in points. */
  fontSize: number;
  /** Line height in points; ~1.25–1.4 × fontSize for the reference's rhythm. */
  lineHeight: number;
  /** One of the `fontFamily` keys. */
  fontFamily: keyof typeof fontFamily;
};

export const typography = {
  /**
   * Display heading — the dashboard greeting "Good morning, Alex 👋".
   * Largest text in the app.
   */
  displayHeading: {
    fontSize: 28,
    lineHeight: 34,
    fontFamily: "extraBold",
  },

  /**
   * Page title — top-level screen titles ("Applications", "Companies",
   * "Profile & Settings", "Add Application").
   */
  pageTitle: {
    fontSize: 26,
    lineHeight: 32,
    fontFamily: "bold",
  },

  /**
   * Section heading — in-screen group headers ("Application Activity",
   * "Recent Applications", "Application Timeline").
   */
  sectionHeading: {
    fontSize: 18,
    lineHeight: 24,
    fontFamily: "semiBold",
  },

  /** Body — primary reading text: descriptions, notes, detail rows. */
  body: {
    fontSize: 15,
    lineHeight: 21,
    fontFamily: "regular",
  },

  /**
   * Label — interactive text: chips ("All", "Applied"), tab bar labels,
   * buttons, small emphasized metadata ("Hybrid · Full-time").
   */
  label: {
    fontSize: 13,
    lineHeight: 18,
    fontFamily: "medium",
  },

  /** Caption — timestamps ("Sep 15, 2025"), subtitles, helper text. */
  caption: {
    fontSize: 12,
    lineHeight: 16,
    fontFamily: "regular",
  },
} as const;
