import type { PlatformDownload } from "./typeshala";

export type { GitHubAsset, GitHubRelease, PlatformDownload } from "./typeshala";
export { formatBytes, formatDate, matchAssetToPlatform } from "./typeshala";

/**
 * The builds a 10 Mahra GitHub release can carry, as download cards.
 *
 * Mirrors PLATFORM_DOWNLOADS in ./typeshala.ts — same shape, same union of
 * platform ids, so the shared download/release components in
 * components/typeshala/ render Mahra releases unchanged. Only the patterns
 * differ, because the release CI (NepaliCardGame/.github/workflows/ci.yml)
 * names its assets differently from Typeshala's.
 *
 * Asset history matters here, and the patterns cover both generations:
 * v1.0.0 shipped `10mahra-windows-x64.zip` and macOS `.tar.gz` tarballs
 * (`10mahra-macos-arm64.tar.gz`, `10mahra-macos-intel.tar.gz`), while the
 * current workflow packages a Windows `.exe` installer and macOS `.dmg`
 * files (`10mahra-macos-arm64.dmg`, `10mahra-macos-x64.dmg`). The macOS and
 * Windows descriptions therefore name the platform, not the file format —
 * the button label is derived from the actual asset's extension, so it
 * stays accurate whichever generation is published. Windows gets two cards,
 * matching Typeshala: the NSIS `.exe` and the WiX `.msi` installer are both
 * attached to every release.
 *
 * Android is released — as the CI-built APK attached to the GitHub release
 * (`app-debug.apk`: a sideload/debug build, application id
 * com.nepalimahra.game.debug; the signed Play AAB is deliberately kept out
 * of the public release by the workflow). The `.apk` pattern matches that
 * file today and a signed release APK unchanged if one is ever published.
 */
/**
 * macOS install note for both architecture cards.
 *
 * Typeshala's equivalent is `xattr -cr /Applications/Typeshala.app`, because it
 * ships a real .app bundle. 10 Mahra does not: its CI packs the CMake install
 * tree (bin/nepali_rl_client + share/10mahra) into the dmg, so there is no
 * /Applications/10 Mahra.app to point at. The quarantine attribute an unsigned
 * download carries still has to be cleared, so the command targets the folder
 * the user copies instead. If the macOS build ever becomes an .app bundle, this
 * collapses back to the Typeshala form.
 */
const MACOS_INSTALL_INSTRUCTIONS =
  "Open the downloaded .dmg, copy the 10 Mahra folder into Applications, then run: xattr -cr '/Applications/10 Mahra'";

export const PLATFORM_DOWNLOADS: PlatformDownload[] = [
  {
    platform: "android",
    label: "Android (APK)",
    description: "Android phones — install directly from the APK",
    icon: "🤖",
    assetPatterns: [".apk"],
    downloadLabel: "APK",
    installInstructions:
      "Open the downloaded APK to install. If Android blocks it, allow installs from your browser or file manager when prompted.",
  },
  {
    platform: "macos-arm64",
    label: "macOS (Apple Silicon)",
    description: "Apple Silicon (M1/M2/M3…) Macs",
    icon: "🍎",
    // v1.0.0: 10mahra-macos-arm64.tar.gz · current CI: 10mahra-macos-arm64.dmg
    assetPatterns: ["macos-arm64"],
    installInstructions: MACOS_INSTALL_INSTRUCTIONS,
  },
  {
    platform: "macos-x64",
    label: "macOS (Intel)",
    description: "Intel Macs",
    icon: "🍎",
    // v1.0.0: 10mahra-macos-intel.tar.gz · current CI: 10mahra-macos-x64.dmg.
    // Bare "x64" is avoided on purpose — it also matches the Windows zip.
    assetPatterns: ["macos-intel", "macos-x64"],
    installInstructions: MACOS_INSTALL_INSTRUCTIONS,
  },
  {
    platform: "windows-exe",
    label: "Windows (.exe)",
    description: "Windows 10/11 — .exe installer",
    icon: "🪟",
    // Current CI: .exe installer · v1.0.0: 10mahra-windows-x64.zip
    assetPatterns: [".exe", "windows-x64.zip", "windows.zip"],
    installInstructions:
      "Run the installer — or, on older releases, extract the zip — then follow the setup steps.",
  },
  {
    platform: "windows-msi",
    label: "Windows (.msi)",
    description: "Windows 10/11 — .msi installer",
    icon: "🪟",
    assetPatterns: [".msi"],
    installInstructions: "Run the .msi installer and follow the setup wizard.",
  },
  {
    platform: "linux-appimage",
    label: "Linux (AppImage)",
    description: "Universal — runs on any distro",
    icon: "🐧",
    assetPatterns: [".appimage"],
    installInstructions:
      "Make executable: chmod +x 10mahra-*.AppImage, then run.",
  },
  {
    platform: "linux-deb",
    label: "Linux (.deb)",
    description: "Debian/Ubuntu/Mint",
    icon: "🐧",
    assetPatterns: [".deb"],
    installInstructions: "sudo dpkg -i 10mahra_*.deb && sudo apt-get install -f",
  },
  {
    platform: "linux-rpm",
    label: "Linux (.rpm)",
    description: "Fedora/RHEL/openSUSE",
    icon: "🐧",
    assetPatterns: [".rpm"],
    installInstructions: "sudo dnf install 10mahra*.rpm",
  },
];
