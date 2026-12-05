/**
 * Every claim the 10 Mahra pages make about the app, written down once.
 *
 * Mirrors lib/typeshala-content.ts: the <title>, meta description, JSON-LD
 * and visible copy render from these constants so they cannot drift apart.
 *
 * Sources (checked, not invented):
 * - Privacy wording: ~/Desktop/NepaliCardGame/PRIVACY_POLICY.md — the four
 *   sections below reproduce it verbatim; keep them in sync when that file
 *   changes. The one deliberate substitution is the contact address: the
 *   markdown still says `[your email]`, so the page renders CONTACT_EMAIL
 *   from lib/site-urls.ts instead of a placeholder.
 * - Game description: ~/Desktop/NepaliCardGame/README.md ("10 Mahra" — a
 *   Nepali trick-taking game for four players; first team to capture three
 *   tens wins).
 *
 * Nothing about downloads is claimed here yet. There is no published APK /
 * installer URL to link to, so the landing page says downloads will be
 * published on this subdomain instead of pointing at a guessed URL. When a
 * real download path exists, add it here and render it — do not hardcode a
 * URL in the page.
 */

import { CONTACT_EMAIL } from "./site-urls";

/** Canonical name. Used for <title>, og:site_name and JSON-LD `name`. */
export const MAHRA_NAME = "10 Mahra";

/** The Devanagari spelling, as written in the app's own policy header. */
export const MAHRA_DEVANAGARI = "दस";

/** Android application id, from PRIVACY_POLICY.md. */
export const MAHRA_PACKAGE_ID = "com.nepalimahra.game";

export const MAHRA_AUTHOR = "Abhishek Gaire";
export const MAHRA_AUTHOR_URL = "https://www.abhishekgaire.com.np";

/**
 * `dateModified` for the privacy policy (PRIVACY_POLICY.md: "Last updated:
 * 5 December 2026"). ISO form for schema.org; the human form is rendered
 * from MAHRA_PRIVACY_LAST_UPDATED_LABEL below so the two cannot disagree.
 */
export const MAHRA_PRIVACY_LAST_UPDATED = "2026-12-05";
export const MAHRA_PRIVACY_LAST_UPDATED_LABEL = "5 December 2026";

/** ~160 characters: the point at which Google stops truncating. */
export const MAHRA_DESCRIPTION =
  "10 Mahra (दस) is a Nepali card game played with friends on the same Wi-Fi network. No account, no ads, no tracking — your data never leaves your device.";

/** Landing-page privacy summary (the policy's own first paragraph). */
export const MAHRA_INTRO: string[] = [
  "10 Mahra is a Nepali card game played with friends on the same Wi-Fi network. It does not require an account and it does not send your data to us.",
  "Four players, two partnerships, no bidding and no points: the first team to capture three tens wins. Player names and game events are exchanged only directly between the devices at your table, on your own local network.",
];

export const MAHRA_KEYWORDS = [
  "10 mahra",
  "दस महरा",
  "nepali card game",
  "mahra card game",
  "10 mahra download",
  "nepali trick taking game",
  "local multiplayer card game",
  "com.nepalimahra.game",
];

/**
 * The privacy policy body, ported section-for-section from
 * PRIVACY_POLICY.md. Rendered by app/10mahra/privacy-policy/page.tsx.
 * `body` paragraphs are plain text; emphasis in the source (e.g. **Nothing.**)
 * is kept as the first sentence standing on its own where the source does.
 */
export type MahraPrivacySection =
  | { id: string; heading: string; paragraphs: string[]; list?: string[] }
  | { id: string; heading: string; table: { permission: string; why: string }[] };

export const MAHRA_PRIVACY_SECTIONS: MahraPrivacySection[] = [
  {
    id: "what-we-collect",
    heading: "What we collect",
    paragraphs: [
      "Nothing. We do not collect, store, sell or share personal data. There are no accounts, no analytics, no advertising, no crash reporting and no tracking.",
    ],
  },
  {
    id: "what-stays-on-your-device",
    heading: "What stays on your device",
    paragraphs: [
      "The app stores a few things locally so it works the way you expect:",
      "These files stay on your device. Uninstalling the app deletes them, and the in-app Reset buttons clear them too.",
    ],
    list: [
      "your settings (language, sound, difficulty, house rules, player names),",
      "lifetime statistics and the current match snapshot,",
      "nothing else.",
    ],
  },
  {
    id: "permissions-and-why-they-are-used",
    heading: "Permissions and why they are used",
    table: [
      {
        permission:
          "Internet, network and Wi-Fi state, Wi-Fi multicast",
        why: "Play with friends on the same local network and discover nearby tables. Traffic stays on your local network; there is no game server on the internet.",
      },
      {
        permission:
          "Nearby devices / Bluetooth (Android 12+), Bluetooth and location on Android 11 and below",
        why: "Local multiplayer over Bluetooth. On old Android versions the system requires location permission while scanning for nearby devices; the app does not use or store your location.",
      },
      {
        permission: "Camera",
        why: "Scan the host's QR code to join a game. The camera image is processed on the device and is not saved or uploaded.",
      },
      {
        permission: "Notifications",
        why: "Show that a hosted game is still running in the background. Optional.",
      },
      {
        permission: "Vibration",
        why: "Short feedback on your turn or when a ten is captured.",
      },
      {
        permission: "Foreground service",
        why: "Keep a hosted table alive while the app is in the background.",
      },
    ],
  },
  {
    id: "sharing",
    heading: "Sharing",
    paragraphs: [
      "We do not share data with anyone. There are no third-party SDKs for ads, analytics or tracking. Player names and game events are exchanged only directly between the devices at your table, on your own local network.",
    ],
  },
  {
    id: "children",
    heading: "Children",
    paragraphs: [
      "The game is suitable for a general audience and does not knowingly collect information from anyone, including children.",
    ],
  },
  {
    id: "changes",
    heading: "Changes",
    paragraphs: [
      "If a future version adds online play, accounts or analytics, this policy will be updated before that version is released.",
    ],
  },
  {
    id: "contact",
    heading: "Contact",
    paragraphs: [
      `Questions about this policy: ${CONTACT_EMAIL}`,
    ],
  },
];
