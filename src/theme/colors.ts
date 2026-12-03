/**
 * Color tokens — Stage 1, Phase 1.1 (specs/roadmap.md Phase 1.1).
 *
 * Palette extracted from `design/job app tracker reference.png`:
 * light lavender background, white surfaces, purple/violet accent,
 * semantic status colors, pastel dashboard metric tints.
 *
 * Light theme only (decision D2) — a dark palette can be added later
 * as a sibling without rewriting consumers (specs/2026-12-03-stage-1-design-system/requirements.md).
 */

export const colors = {
  /** Purple/violet accent: primary buttons, active tabs, selected chips, chart bars. */
  primary: {
    /** "Add Application", "Save Application", "Update Status", "Sign In" buttons. */
    default: "#6C5CE7",
    /** Pressed state of primary elements. */
    pressed: "#5A4BD1",
    /** Light tint used behind selected chips and soft purple accents. */
    light: "#EDE9FB",
    /** Gradient start for the illustrated welcome screen. */
    gradientStart: "#7C6FF0",
  },

  /** Screen backgrounds. */
  background: {
    /** Light lavender page background. */
    default: "#EFEDFA",
    /** Lavender decorative blobs on the sign-in / detail screens. */
    blob: "#DCD6F7",
  },

  /** White content surfaces: cards, inputs, sheets, tab bar. */
  surface: {
    /** Standard card / input background. */
    default: "#FFFFFF",
    /** Slightly dimmed surface (pressed card, input fill). */
    muted: "#F7F6FC",
  },

  /** Text hierarchy. */
  text: {
    /** Headings and key values ("Good morning, Alex", "24"). */
    primary: "#1A1A2E",
    /** Secondary descriptions ("Manage your job search."). */
    secondary: "#6B7280",
    /** Tertiary captions and timestamps. */
    tertiary: "#9CA3AF",
    /** Text on purple fills (buttons, selected chips). */
    inverse: "#FFFFFF",
  },

  /** Light gray borders on inputs, cards, and dividers. */
  border: {
    /** Default hairline border. */
    default: "#E5E7EB",
    /** Slightly stronger border for focused inputs. */
    focus: "#6C5CE7",
  },

  /**
   * Destructive-action family — distinct from the `status.rejected`
   * badge tint: deeper red for fills/text on white, used by the
   * destructive button, error feedback, and delete actions
   * (Stage 2 decision D7).
   */
  destructive: {
    /** Destructive button fill. */
    default: "#DC2626",
    /** Pressed state of destructive fills. */
    pressed: "#B91C1C",
    /** Soft red tint for error surfaces. */
    light: "#FDE8E8",
    /** Deep red text/icons on light surfaces. */
    text: "#B91C1C",
  },

  /**
   * Semantic application-status colors, each as a tinted badge:
   * background + text pair, matching the reference badges.
   */
  status: {
    applied: {
      /** Soft green badge background. */
      bg: "#E6F6EC",
      /** Deep green badge text. */
      text: "#1B7A3D",
    },
    interview: {
      /** Soft purple badge background. */
      bg: "#EDE9FB",
      /** Deep purple badge text. */
      text: "#5B4BC4",
    },
    offer: {
      /** Soft teal badge background. */
      bg: "#E0F5F3",
      /** Deep teal badge text. */
      text: "#0F7B6C",
    },
    rejected: {
      /** Soft red badge background. */
      bg: "#FDE8E8",
      /** Deep red badge text. */
      text: "#C43C3C",
    },
  },

  /**
   * Pastel dashboard metric-card tints (Total / Applied / Interviews /
   * Offers cards on the home screen), each with a deep accent for the
   * card's icon and value (Stage 2 token amendment, like D7).
   */
  metricTints: {
    /** "24 Total" card. */
    lavender: {
      bg: "#EDE9FB",
      icon: "#6C5CE7",
    },
    /** "12 Applied" card. */
    green: {
      bg: "#E6F6EC",
      icon: "#1B7A3D",
    },
    /** "7 Interviews" card. */
    orange: {
      bg: "#FDEFDD",
      icon: "#D97706",
    },
    /** "2 Offers" card. */
    red: {
      bg: "#FDE8E8",
      icon: "#C43C3C",
    },
  },

  /** Bottom tab bar. */
  tabBar: {
    /** Inactive tab icon/label. */
    inactive: "#9CA3AF",
    /** Active tab icon/label (purple). */
    active: "#6C5CE7",
    /** Tab bar background. */
    background: "#FFFFFF",
  },

  /** Modal/sheet scrim over the screen (near-black at 40%). */
  overlay: {
    scrim: "rgba(26, 26, 46, 0.4)",
  },
} as const;
