/**
 * Instagram feed — SEAM, not an integration.
 *
 * The homepage grid currently renders nine hardcoded ImageSlots. This file is
 * where a live feed would plug in, and the shape below is what the component
 * expects, so swapping it is a one-file change.
 *
 * TODO (client's technical colleague): to go live you need either
 *
 *   a) Instagram Basic Display API — requires a Meta app, a long-lived access
 *      token, and a refresh job every 60 days. The token cannot live in this
 *      bundle (it would be public), so it needs a serverless function or a
 *      build-time fetch that writes a JSON file into /public.
 *
 *   b) A third-party embed (Behold, EmbedSocial, LightWidget) — simpler, gives
 *      you a public JSON endpoint, costs a few francs a month.
 *
 * Recommended: (b) at build time. Fetch during CI, write public/instagram.json,
 * and serve it statically. No runtime token, no rate limit, no CORS.
 */

export interface InstagramPost {
  id: string;
  /** Square-cropped image URL. */
  imageUrl: string;
  permalink: string;
  caption?: string;
}

/** The nine manifest slot ids used while there is no live feed. */
export const INSTAGRAM_SLOT_IDS = Array.from(
  { length: 9 },
  (_, index) => `home-instagram-${index + 1}`,
);

/**
 * Returns an empty list today. When a feed exists, fetch it here and the grid
 * will prefer real posts over placeholders.
 */
export async function fetchInstagramPosts(): Promise<InstagramPost[]> {
  const endpoint = import.meta.env.VITE_INSTAGRAM_ENDPOINT as string | undefined;
  if (!endpoint) return [];

  try {
    const response = await fetch(endpoint);
    if (!response.ok) return [];
    const data = (await response.json()) as { posts?: InstagramPost[] };
    return data.posts?.slice(0, 9) ?? [];
  } catch {
    return [];
  }
}
