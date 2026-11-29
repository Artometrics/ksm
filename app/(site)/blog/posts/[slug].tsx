import { Link, useLocalSearchParams } from "expo-router";
import Head from "expo-router/head";
import { ArticleBody } from "@/components/ArticleBody";
import { PageSeo } from "@/components/PageSeo";
import {
  formatAuthorName,
  formatDate,
  getAdjacentPosts,
  getAllBlogPosts,
  getBlogPost,
  getBlogPosts,
  isHiddenPlaceholder,
} from "@/lib/content";
import { paramString } from "@/lib/params";
import { V2Banner } from "@/components/V2Banner";
import { ShareBar } from "@/components/ShareBar";
import { creditLine, postBanner, readingMinutes } from "@/lib/banners";

export async function generateStaticParams() {
  return getAllBlogPosts()
    .filter((post) => !isHiddenPlaceholder(post))
    .map((post) => ({ slug: post.slug }));
}

export default function BlogPostScreen() {
  const params = useLocalSearchParams<{ slug: string | string[] }>();
  const slug = paramString(params.slug);
  const post = getBlogPost(slug);

  if (!post) {
    return (
      <>
        <Head>
          <title>Post not found · Kyle McAuliffe</title>
          <meta name="robots" content="noindex, nofollow" />
        </Head>
        <div className="ksm-page-sheet ksm-journal">
          <h1 className="ksm-headline ksm-sheet-title">Post not found</h1>
          <p className="ksm-lede">
            <Link href="/blog">Back to journal</Link>
          </p>
        </div>
      </>
    );
  }

  const adjacent = getAdjacentPosts(post.slug);
  const author = post.author
    ? formatAuthorName(String(post.author))
    : "Staff";
  const tag = post.tags?.[0];
  const banner = postBanner(post);
  const og = post.heroImage || (banner.src.endsWith(".jpg") ? banner.src : `/images/og/${post.slug}.svg`);
  const minutes = readingMinutes(post.body);
  const credit = creditLine(banner.credit);
  const others = getBlogPosts().filter((p) => p.slug !== post.slug);
  const related = [
    ...others.filter((p) => tag && p.tags?.includes(tag)),
    ...others.filter((p) => !(tag && p.tags?.includes(tag))),
  ].slice(0, 3);

  return (
    <>
      <Head>
        <title>{`${post.title} · Kyle McAuliffe`}</title>
        <meta name="robots" content="noindex, nofollow" />
        <meta name="description" content={post.description} />
        <meta property="og:title" content={post.title} />
        <meta property="og:description" content={post.description} />
        <meta property="og:type" content="article" />
        <meta property="og:image" content={`https://kylesmcauliffe.com${og}`} />
      </Head>
      <PageSeo
        title={post.title}
        description={post.description}
        path={`/blog/posts/${post.slug}`}
        image={og}
        type="article"
      />
      <div className="ksm-page-sheet ksm-journal v2-article">
        <V2Banner
          src={banner.src}
          kicker={tag ?? "Journal"}
          title={post.title}
          subtitle={post.description}
          size="hero"
          as="h1"
        />
        <header className="v2-article-head">
          <p className="v2-byline">
            <span>
              By <strong>{author === "Staff" ? "Kyle McAuliffe" : author}</strong>
            </span>
            {post.pubDate ? <time dateTime={post.pubDate}>{formatDate(post.pubDate)}</time> : null}
            <span>{minutes} min read</span>
            <Link href="/blog">Journal</Link>
            {post.isLocked ? <span>Members</span> : null}
          </p>
          {post.draft ? <p className="ksm-lede">Draft. Not published.</p> : null}
          <ShareBar title={post.title} path={`/blog/posts/${post.slug}`} />
        </header>
        <ArticleBody html={post.body} />
        {credit ? (
          <p className="v2-credit">
            {credit}{" "}
            {banner.credit?.source ? (
              <a href={banner.credit.source} target="_blank" rel="noopener noreferrer">
                Source
              </a>
            ) : null}
          </p>
        ) : null}
        <ShareBar title={post.title} path={`/blog/posts/${post.slug}`} />
        {related.length ? (
          <section className="v2-related" aria-labelledby="related-head">
            <h2 id="related-head" className="v2-section-title">
              Related <em>articles</em>
            </h2>
            <ul className="v2-article-grid v2-article-grid--3">
              {related.map((item) => (
                <li key={item.slug}>
                  <a className="v2-article-card v2-press" href={`/blog/posts/${item.slug}`}>
                    <img className="v2-article-art" src={postBanner(item).src} alt="" loading="lazy" />
                    <span className="v2-article-copy">
                      <span className="v2-kicker v2-kicker--red">{item.tags?.[0] ?? "Journal"}</span>
                      <span className="v2-article-title">{item.title}</span>
                      <span className="v2-article-meta">
                        {item.pubDate ? formatDate(item.pubDate) : ""} · {readingMinutes(item.body)} min read
                      </span>
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </section>
        ) : null}
        <nav className="ksm-adjacent" aria-label="Adjacent notes">
          {adjacent.previous ? (
            <Link href={adjacent.previous.href as `/blog/posts/${string}`}>
              ← {adjacent.previous.title}
            </Link>
          ) : (
            <span />
          )}
          {adjacent.next ? (
            <Link href={adjacent.next.href as `/blog/posts/${string}`}>
              {adjacent.next.title} →
            </Link>
          ) : null}
        </nav>
      </div>
    </>
  );
}
