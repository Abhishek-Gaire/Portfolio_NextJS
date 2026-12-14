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
 * Downloads are not claimed here at all: the landing page fetches the
 * latest GitHub release server-side (app/10mahra/_lib/release.ts, same
 * pattern as Typeshala) and renders its assets, so no download URL is ever
 * hardcoded in a page or in this file. GitLab is the source of truth and
 * GitHub its CI mirror, exactly as with Typeshala.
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

/** GitLab is the source of truth; GitHub is a CI mirror that carries releases. */
export const MAHRA_REPO_URL = "https://gitlab.com/abhishek_gaire/10mahara";
export const MAHRA_GITHUB_URL = "https://github.com/Abhishek-Gaire/10Mahra";

/**
 * The app's first public release (v1.0.0 on the GitHub mirror). This is the
 * `datePublished` in the JSON-LD — it moves only if the app is ever
 * re-released under a new name, which is to say never. The *latest* release
 * date comes from the GitHub API at render time instead; see getReleaseMeta
 * in app/10mahra/layout.tsx.
 */
export const MAHRA_DATE_PUBLISHED = "2026-12-07";

/**
 * One line, for the `featureList` in the JSON-LD. Schema.org wants a single
 * text value here rather than an array, so this stays a string even though it
 * reads like a list.
 */
export const MAHRA_FEATURE_LIST =
  "Four-player local multiplayer over Wi-Fi or Bluetooth, no accounts, no ads or tracking, works on your local network";

/** Every platform a release ships builds for. Keep in sync with types/mahra.ts. */
export const MAHRA_PLATFORMS = "Android, Windows, macOS, Linux";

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

/**
 * Landing-page FAQ.
 *
 * Every answer is assembled from facts already written down elsewhere in this
 * file or in the app's README and PRIVACY_POLICY.md: platforms from
 * MAHRA_PLATFORMS, privacy from the policy sections, the rules from the game
 * description. Nothing here is new marketing copy, and nothing invents a price,
 * a date or a user count.
 *
 * The same array also feeds the FAQPage JSON-LD in app/10mahra/page.tsx, so the
 * structured data cannot describe an answer that is not visible on the page.
 */
export type MahraFaqEntry = {
  question: string;
  answer: string;
};

export const MAHRA_FAQ: MahraFaqEntry[] = [
  {
    question: "Is 10 Mahra free?",
    answer: `Yes. ${MAHRA_NAME} is free to download and play, with no ads and no account.`,
  },
  {
    question: "Does 10 Mahra collect my data?",
    answer:
      "No. There are no accounts, no analytics, no advertising, no crash reporting and no tracking. Your settings and statistics stay on your device, and uninstalling the app deletes them.",
  },
  {
    question: "Which platforms can I install it on?",
    answer: `${MAHRA_PLATFORMS}. Installers are published on the releases page, and the download cards above list what the latest release ships for each platform.`,
  },
  {
    question: "Do I need an internet connection to play?",
    answer:
      "No. One phone hosts the table and the others join over the same Wi-Fi network or over Bluetooth. There is no game server on the internet, and traffic stays on your local network.",
  },
  {
    question: "How many players, and how do you win?",
    answer:
      "Four players in two partnerships: South and North against West and East. There is no bidding and there are no points. Rounds are independent, and the first team to capture three tens wins the match.",
  },
  {
    question: "Where is my progress stored?",
    answer:
      "On your own device: settings, lifetime statistics and the current match snapshot. Nothing is synced to a cloud, and the in-app Reset buttons clear it.",
  },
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
