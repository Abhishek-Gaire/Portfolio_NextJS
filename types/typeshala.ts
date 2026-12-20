export interface GitHubAsset {
  name: string;
  browser_download_url: string;
  size: number;
  content_type: string;
}

export interface GitHubRelease {
  tag_name: string;
  name: string;
  body: string | null;
  published_at: string;
  html_url: string;
  assets: GitHubAsset[];
  prerelease: boolean;
  draft: boolean;
}

/**
 * Whether a build is something a visitor can actually download today.
 *
 * `released` platforms have a live download: either a matching asset on the
 * latest GitHub release or a manual URL. `in-development` platforms render an
 * honest note instead of a button — the page used to advertise a platform in
 * its feature grid while the card below said "Not available in latest
 * release", and crawlers read the two places independently. Status lives in
 * the data so both places are derived from one array: if a build is not
 * published, the card says so out loud.
 */
export type PlatformStatus = 'released' | 'in-development';

export interface PlatformDownload {
  platform: 'macos-arm64' | 'macos-x64' | 'windows-exe' | 'windows-msi' | 'linux-appimage' | 'linux-deb' | 'linux-rpm' | 'android';
  label: string;
  description: string;
  icon: string;
  assetPatterns: string[];
  installInstructions?: string;
  /** Defaults to 'released'. See PlatformStatus. */
  status?: PlatformStatus;
  /**
   * Manual download URL used INSTEAD of matching a GitHub release asset.
   * Set for platforms distributed outside GitHub releases (e.g. a Play Store
   * listing). Empty/unset = fall back to release matching, which is how the
   * Android APK is published.
   */
  manualUrl?: string;
  /** Button label override, e.g. 'APK'. Defaults to derived asset pattern. */
  downloadLabel?: string;
}

export const PLATFORM_DOWNLOADS: PlatformDownload[] = [
  {
    platform: 'macos-arm64',
    label: 'macOS (Apple Silicon)',
    description: 'M1/M2/M3 chips — .dmg installer',
    icon: '🍎',
    assetPatterns: ['aarch64-apple-darwin', 'arm64.dmg', 'aarch64.dmg'],
    installInstructions: 'xattr -cr /Applications/Typeshala.app',
  },
  {
    platform: 'macos-x64',
    label: 'macOS (Intel)',
    description: 'Intel chips — .dmg installer',
    icon: '🍎',
    assetPatterns: ['x86_64-apple-darwin', 'x64.dmg'],
    installInstructions: 'xattr -cr /Applications/Typeshala.app',
  },
  {
    platform: 'windows-exe',
    label: 'Windows (.exe)',
    description: 'Windows 10/11 — recommended .exe installer',
    icon: '🪟',
    assetPatterns: ['.exe'],
    installInstructions: 'Run the .exe installer and follow the setup wizard.',
  },
  {
    platform: 'windows-msi',
    label: 'Windows (.msi)',
    description: 'Windows 10/11 — .msi installer',
    icon: '🪟',
    assetPatterns: ['.msi'],
    installInstructions: 'Run the .msi installer and follow the setup wizard.',
  },
  {
    platform: 'linux-appimage',
    label: 'Linux (AppImage)',
    description: 'Universal — runs on any distro',
    icon: '🐧',
    assetPatterns: ['.AppImage', 'x86_64.AppImage'],
    installInstructions: 'Make executable: chmod +x Typeshala-*.AppImage, then run.',
  },
  {
    platform: 'linux-deb',
    label: 'Linux (.deb)',
    description: 'Debian/Ubuntu/Mint — .deb package',
    icon: '🐧',
    assetPatterns: ['_amd64.deb', '.deb'],
    installInstructions: 'sudo dpkg -i Typeshala_*.deb && sudo apt-get install -f',
  },
  {
    platform: 'linux-rpm',
    label: 'Linux (.rpm)',
    description: 'Fedora/RHEL/openSUSE — .rpm package',
    icon: '🐧',
    assetPatterns: ['_x86_64.rpm', '.rpm'],
    installInstructions: 'sudo dnf install Typeshala_*.rpm',
  },
  {
    /*
     * The APK is attached to the GitHub releases, so it is matched by asset
     * pattern like every other platform — no manualUrl, no hardcoded version.
     * A new release with a new APK picks up its own size, date and download URL
     * automatically. The `.aab` uploaded alongside it is a bundle for stores,
     * not an installable file, so `.apk` is the only pattern that matches here.
     */
    platform: 'android',
    label: 'Android',
    description: 'Android phones — install directly from the APK',
    icon: '🤖',
    assetPatterns: ['.apk'],
    downloadLabel: 'APK',
    installInstructions:
      'Open the downloaded APK to install. If Android blocks it, allow installs from your browser or file manager when prompted.',
  },
];

export function matchAssetToPlatform(asset: GitHubAsset, platform: PlatformDownload): boolean {
  const name = asset.name.toLowerCase();
  return platform.assetPatterns.some(pattern => name.includes(pattern.toLowerCase()));
}

export function formatBytes(bytes: number): string {
  if (bytes === 0) return '0 B';
  const k = 1024;
  const sizes = ['B', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return parseFloat((bytes / Math.pow(k, i)).toFixed(1)) + ' ' + sizes[i];
}

export function formatDate(dateString: string): string {
  return new Date(dateString).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
}