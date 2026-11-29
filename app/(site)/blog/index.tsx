import { Link } from "expo-router";
import Head from "expo-router/head";
import { formatDate, getBlogPosts, getDraftBlogPosts } from "@/lib/content";
import { postBanner, readingMinutes } from "@/lib/banners";
import { V2Banner } from "@/components/V2Banner";

function postThumb(post: {
  heroImage?: string;
  image?: unknown;
}): string | undefined {
  if (post.heroImage) return post.heroImage;
  if (typeof post.image === "object" && post.image && "url" in post.image) {
    return String((post.image as { url?: string }).url);
  }
  return undefined;
}

export default function BlogIndex() {
  const published = getBlogPosts();
  const drafts = getDraftBlogPosts();

  return (
    <>
      <Head>
        <title>Journal · Kyle McAuliffe</title>
        <meta name="robots" content="noindex, nofollow" />
      </Head>
      <div className="ksm-page-sheet ksm-has-tickets">
        <header className="ksm-journal-head">
          <h1 className="ksm-headline ksm-sheet-title">Journal</h1>
          <p className="v2-sub">Articles, notes and weekend work, newest first.</p>
        </header>

        {published.length > 0 ? (
          <section aria-labelledby="journal-published">
            <h2 id="journal-published" className="ksm-section">
              Published
            </h2>
            {published[0] ? (
              <V2Banner
                src={postBanner(published[0]).src}
                href={`/blog/posts/${published[0].slug}`}
                kicker={`${published[0].tags?.[0] ?? "Journal"} · ${formatDate(published[0].pubDate)}`}
                title={published[0].title}
                subtitle={published[0].description}
                size="wide"
                as="h3"
              />
            ) : null}
            <ul className="v2-article-grid">
              {published.slice(1).map((post) => (
                <li key={post.slug}>
                  <a className="v2-article-card v2-press" href={`/blog/posts/${post.slug}`}>
                    <img className="v2-article-art" src={postBanner(post).src} alt="" loading="lazy" />
                    <span className="v2-article-copy">
                      <span className="v2-kicker v2-kicker--red">{post.tags?.[0] ?? "Journal"}</span>
                      <span className="v2-article-title">{post.title}</span>
                      {post.description ? (
                        <span className="v2-article-line">{post.description}</span>
                      ) : null}
                      <span className="v2-article-meta">
                        {post.pubDate ? formatDate(post.pubDate) : ""} · {readingMinutes(post.body)} min read
                      </span>
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </section>
        ) : null}

        {drafts.length > 0 ? (
        <section aria-labelledby="drafts">
          <h2 id="drafts" className="ksm-section">
            Drafts
          </h2>
          <div className="ksm-ticket-grid">
            {drafts.map((post) => {
              const thumb = postThumb(post);
              const contain = Boolean(thumb && thumb.endsWith(".svg"));
              return (
                <a
                  key={post.slug}
                  className="ksm-ticket"
                  href={`/blog/posts/${post.slug}`}
                >
                  <span
                    className={
                      contain
                        ? "ksm-ticket-plate ksm-ticket-plate--contain"
                        : "ksm-ticket-plate"
                    }
                  >
                    {thumb ? <img src={thumb} alt="" /> : null}
                  </span>
                  <span className="ksm-ticket-body">
                    <span className="ksm-card-year">
                      Draft{post.pubDate ? ` · ${formatDate(post.pubDate)}` : ""}
                    </span>
                    <span className="ksm-card-title">{post.title}</span>
                  </span>
                </a>
              );
            })}
          </div>
        </section>
        ) : null}
      </div>
    </>
  );
}
