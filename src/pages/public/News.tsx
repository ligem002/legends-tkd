import { useEffect, useState } from "react";
import PageHero from "../../components/ui/PageHero";
import Callout from "../../components/ui/Callout";
import { FALLBACK_POSTS, fetchPublishedPosts, formatDate, type Post } from "../../lib/posts";

export default function News() {
  const [posts, setPosts] = useState<Post[]>(FALLBACK_POSTS);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    fetchPublishedPosts()
      .then((p) => { if (!cancelled) setPosts(p); })
      .finally(() => { if (!cancelled) setLoading(false); });
    return () => { cancelled = true; };
  }, []);

  const [lead, ...rest] = posts;

  return (
    <>
      <PageHero
        hangul="소식"
        crumb="News"
        title={<>Club <em className="italic text-crimson">news</em>.</>}
        lead="Gradings, competitions, events and anything else worth knowing. Every post is checked by an instructor before it goes live."
      />

      <section className="mx-auto max-w-6xl px-5 py-20 sm:px-8" aria-busy={loading}>
        {lead ? (
          <article className="mb-8 grid overflow-hidden rounded-[18px] border border-ink/10 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md lg:grid-cols-[1.1fr_1fr]">
            <img src={lead.image_url} alt="" loading="lazy" className="aspect-[16/9] w-full object-cover lg:aspect-auto lg:h-full" />
            <div className="p-6 sm:p-8">
              <p className="mb-2.5 flex flex-wrap items-center gap-3 text-[0.72rem] text-muted">
                <span className="rounded-full bg-crimson/10 px-2.5 py-1 text-[0.64rem] font-semibold uppercase tracking-wider text-crimson">
                  {lead.tag}
                </span>
                <time dateTime={lead.published_at}>{formatDate(lead.published_at)}</time>
              </p>
              <h2 className="mb-2.5 font-serif text-[clamp(1.6rem,2.6vw,2rem)] font-semibold leading-tight text-ink">
                {lead.title}
              </h2>
              <p className="text-[0.92rem] leading-relaxed text-muted">{lead.excerpt}</p>
            </div>
          </article>
        ) : null}

        {rest.length > 0 ? (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {rest.map((p) => (
              <article
                key={p.id}
                className="overflow-hidden rounded-[18px] border border-ink/10 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md"
              >
                <img src={p.image_url} alt="" loading="lazy" className="aspect-[16/10] w-full object-cover" />
                <div className="p-5">
                  <p className="mb-2 flex flex-wrap items-center gap-3 text-[0.72rem] text-muted">
                    <span className="rounded-full bg-crimson/10 px-2.5 py-1 text-[0.64rem] font-semibold uppercase tracking-wider text-crimson">
                      {p.tag}
                    </span>
                    <time dateTime={p.published_at}>{formatDate(p.published_at)}</time>
                  </p>
                  <h3 className="mb-1.5 font-serif text-xl font-semibold leading-snug text-ink">{p.title}</h3>
                  <p className="text-[0.92rem] leading-relaxed text-muted">{p.excerpt}</p>
                </div>
              </article>
            ))}
          </div>
        ) : null}

        <Callout
          title="Get club news by email"
          text="Announcements are sent to members who opt in. You can unsubscribe in one click from any email."
          to="/enquire"
          cta="Join the club"
        />
      </section>
    </>
  );
}