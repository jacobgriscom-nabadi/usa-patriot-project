import {
  formatPostDate,
  getXUpdates,
  linkifyPostText,
} from "@/lib/x-updates";

export async function XFeed() {
  const feed = await getXUpdates();

  return (
    <section
      id="updates"
      className="bg-navy px-5 py-20 text-ivory sm:px-8 sm:py-28"
    >
      <div className="mx-auto max-w-3xl">
        <div className="section-rule mb-6" />
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="font-[family-name:var(--font-display)] text-3xl font-bold sm:text-4xl">
              Live Updates
            </h2>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-ivory/80">
              Latest posts from{" "}
              <a
                href={feed.profileUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-gold-soft underline decoration-gold/40 underline-offset-4 transition hover:text-gold-bright"
              >
                @{feed.username}
              </a>{" "}
              on X.
            </p>
          </div>
          <a
            href={feed.profileUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center justify-center rounded-sm border border-gold/70 bg-navy-deep/70 px-4 py-2.5 text-xs font-semibold tracking-[0.14em] text-gold-soft uppercase transition hover:border-gold-bright hover:bg-navy-deep"
          >
            Follow on X
          </a>
        </div>

        <ul className="mt-10 space-y-4">
          {feed.posts.map((post) => {
            const parts = linkifyPostText(post.text);
            return (
              <li key={post.id}>
                <article className="rounded-sm border border-gold/25 bg-navy-deep/55 p-5 shadow-[0_12px_40px_rgba(0,0,0,0.22)]">
                  <header className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                    <p className="font-[family-name:var(--font-display)] text-sm font-semibold tracking-wide text-gold-soft">
                      {feed.displayName}
                    </p>
                    <p className="text-sm text-ivory/55">@{feed.username}</p>
                    <time
                      dateTime={post.createdAt}
                      className="text-sm text-ivory/45"
                    >
                      {formatPostDate(post.createdAt)}
                    </time>
                  </header>
                  <p className="mt-3 whitespace-pre-wrap text-base leading-relaxed text-ivory/90">
                    {parts.map((part, index) =>
                      typeof part === "string" ? (
                        <span key={index}>{part}</span>
                      ) : (
                        <a
                          key={index}
                          href={part.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-gold-soft underline decoration-gold/30 underline-offset-2 hover:text-gold-bright"
                        >
                          {part.label}
                        </a>
                      ),
                    )}
                  </p>
                  <div className="mt-4 flex flex-wrap items-center gap-4 text-sm text-ivory/55">
                    <a
                      href={post.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-medium text-gold-soft transition hover:text-gold-bright"
                    >
                      View on X →
                    </a>
                    {typeof post.likeCount === "number" ||
                    typeof post.repostCount === "number" ? (
                      <p>
                        {typeof post.likeCount === "number"
                          ? `${post.likeCount} likes`
                          : null}
                        {typeof post.likeCount === "number" &&
                        typeof post.repostCount === "number"
                          ? " · "
                          : null}
                        {typeof post.repostCount === "number"
                          ? `${post.repostCount} reposts`
                          : null}
                      </p>
                    ) : null}
                  </div>
                </article>
              </li>
            );
          })}
        </ul>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <a
            href={feed.profileUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-sm bg-crimson px-6 py-3 text-center text-sm font-semibold tracking-[0.12em] text-ivory uppercase shadow-[0_10px_30px_rgba(178,34,52,0.35)] transition hover:bg-crimson-bright"
          >
            Open full timeline on X
          </a>
          <p className="text-sm text-ivory/55">
            {feed.source === "live-api"
              ? "Synced from the X API."
              : "X’s public timeline embed is unavailable for this account, so the site shows a curated snapshot of recent posts. Add X_BEARER_TOKEN in Vercel for live refresh."}
          </p>
        </div>
      </div>
    </section>
  );
}
