import { getBlogPost, formatAuthorName, formatDate } from "@/lib/content";
import { siteFlags } from "@/lib/visibility";
import { readingMinutes } from "@/lib/banners";
import { prepareBody } from "@/lib/anchors";
import { newspaperBodyHtml } from "@/lib/newspaperBody";

export function HomeNewspaper() {
  const post = getBlogPost(siteFlags.featuredPost);
  if (!post) {
    return (
      <div className="ksm-nfp">
        <p>Featured post not found. Check <code>featuredPost</code> in siteFlags.</p>
        <p>
          <a href="/blog">Journal</a>
        </p>
      </div>
    );
  }

  const author = post.author ? formatAuthorName(String(post.author)) : "Kyle McAuliffe";
  const minutes = readingMinutes(post.body);
  const body = newspaperBodyHtml(prepareBody(post.body));
  const dateLabel = post.pubDate ? formatDate(post.pubDate) : "";

  return (
    <div className="ksm-nfp">
      <header className="ksm-nfp-masthead">
        <div className="ksm-nfp-nameplate">
          <a
            href="/"
            className="ksm-wordmark ksm-nfp-wordmark"
            aria-label="Kyle McAuliffe home"
          >
            K<span className="ksm-nfp-monogram-s">S</span>M
          </a>
        </div>
        <div className="ksm-nfp-date-row">
          <time dateTime={post.pubDate ?? undefined}>{dateLabel}</time>
          <span className="ksm-nfp-section">Essay</span>
          <span className="ksm-nfp-meta">{minutes} min read</span>
        </div>
      </header>

      <article className="ksm-nfp-article">
        <h1 className="ksm-nfp-headline">{post.title}</h1>
        {post.description ? <p className="ksm-nfp-dek">{post.description}</p> : null}
        <p className="ksm-nfp-byline">
          By <a href="/about">{author}</a>
          {dateLabel ? (
            <>
              {" "}
              · <time dateTime={post.pubDate ?? undefined}>{dateLabel}</time>
            </>
          ) : null}
        </p>
        <div
          className="ksm-nfp-prose"
          dangerouslySetInnerHTML={{ __html: body }}
        />
      </article>

      <footer className="ksm-nfp-foot" aria-label="Site">
        <a href="/blog">Blog</a>
        <a href="/about">About</a>
        <a href="/launcher">Launcher</a>
      </footer>
    </div>
  );
}