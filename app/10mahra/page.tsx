import { getMahraPageData } from "./_lib/release";
import MahraPageClient from "./MahraPageClient";

/**
 * Landing page for the 10 Mahra subdomain (served at `/` there via the
 * proxy rewrite; also reachable at `/10mahra` on the portfolio domain).
 *
 * Same fetching shape as app/typeshala/page.tsx: the latest GitHub release
 * (and the previous ones) are fetched server-side in ./_lib/release.ts —
 * cached for 300s, GitHub-token aware, rate-limit aware — and handed to the
 * client page as props. The client renders the download cards from the
 * release assets, so publishing a new tag is the only step needed to update
 * this page's downloads; no URL is ever hardcoded here.
 *
 * When GitHub cannot be reached, or no release exists, the client shows
 * the dedicated fallback cards instead of claiming there is nothing to
 * download — see MahraPageClient.tsx.
 */
export default async function MahraPage() {
  const data = await getMahraPageData();

  return <MahraPageClient data={data} />;
}
