import { isSupabaseConfigured, supabase } from "./supabaseClient";

export type Post = {
  id: string;
  title: string;
  excerpt: string;
  image_url: string;
  tag: string;
  published_at: string;
};

/** Shown until the admin has published anything, so News is never empty. */
export const FALLBACK_POSTS: Post[] = [
  {
    id: "seed-1",
    title: "Grading results — November 2026",
    excerpt:
      "Thirty-two students graded this weekend, with six new black belts. Congratulations to everyone who stepped on the floor.",
    image_url: "https://picsum.photos/seed/tkd-grading/1200/800",
    tag: "Grading",
    published_at: "2026-11-24",
  },
  {
    id: "seed-2",
    title: "Squad success at the regional championships",
    excerpt:
      "Three golds and two silvers from the competition squad in Guildford, including a first national qualification for Aisha.",
    image_url: "https://picsum.photos/seed/tkd-squad/1200/800",
    tag: "Competition",
    published_at: "2026-11-09",
  },
  {
    id: "seed-3",
    title: "New Saturday family class",
    excerpt:
      "From January, parents and children can train together at 09:00 on Saturdays. Same fee, one mat, twice the fun.",
    image_url: "https://picsum.photos/seed/tkd-family/1200/800",
    tag: "Club news",
    published_at: "2026-10-30",
  },
];

export async function fetchPublishedPosts(limit = 9): Promise<Post[]> {
  if (!isSupabaseConfigured || !supabase) return FALLBACK_POSTS;

  const { data, error } = await supabase
    .from("posts")
    .select("id, title, excerpt, image_url, tag, published_at")
    .eq("status", "published")
    .order("published_at", { ascending: false })
    .limit(limit);

  if (error) {
    console.error("[posts] fetch failed", error.message);
    return FALLBACK_POSTS;
  }
  return (data as Post[]) ?? [];
}

export function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}