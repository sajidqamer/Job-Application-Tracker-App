/**
 * Spacing and sizing tokens — Stage 1, Phase 1.3 (specs/roadmap.md Phase 1.3).
 *
 * Extracted from `design/job app tracker reference.png`: rounded inputs,
 * chips, and cards on a light lavender canvas with generous whitespace.
 *
 * Values follow a 4pt base grid; names are role-based where the
 * reference fixes a control size (input, button, chip, tabBar).
 */

/** 4pt-base spacing scale. */
export const space = {
  /** Tightest — icon-to-label inside chips/badges. */
  xs: 4,
  /** Intra-card element gap. */
  sm: 8,
  /** Card inner stack gap. */
  md: 12,
  /** Standard layout gap; card padding baseline. */
  lg: 16,
  /** Section separation. */
  xl: 20,
  /** Screen content margin (default screen horizontal padding). */
  xxl: 24,
  /** Hero separations (header to content). */
  xxxl: 32,
} as const;

/** Border radii — the reference's rounded inputs, buttons, and cards. */
export const radii = {
  /** Inputs, text fields (≈10–12). */
  sm: 12,
  /** Buttons, metric cards (≈12–14). */
  md: 14,
  /** Standard cards, app bars (≈16). */
  lg: 16,
  /** Hero containers, illustrated panels (≈20+). */
  xl: 20,
  /** Pills, circular chips and FABs. */
  full: 9999,
} as const;

/** Fixed control heights, from the reference's touch targets. */
export const controlHeight = {
  /** Text inputs and select fields. */
  input: 50,
  /** Primary/secondary buttons ("Add Application", "Sign In"). */
  button: 50,
  /** Filter chips and status pills. */
  chip: 34,
  /** Bottom tab bar. */
  tabBar: 60,
  /** Standard icon button (header bell, add actions). */
  iconButton: 40,
} as const;

/** Icon sizes. */
export const iconSize = {
  /** Small inline icons (calendar glyphs inside inputs). */
  sm: 16,
  /** Default icons (tab bar, card metadata rows). */
  md: 20,
  /** Prominent icons (header bell with badge, FAB icon). */
  lg: 24,
  /** Feature icons (empty states, illustration accents). */
  xl: 32,
} as const;

/** Layout paddings. */
export const padding = {
  /** Card inner padding. */
  card: 16,
  /** Larger card padding for metric/dashboard cards. */
  cardLg: 20,
  /** Default screen horizontal padding. */
  screen: 20,
  /** Bottom sheet / modal horizontal padding. */
  sheet: 24,
} as const;
