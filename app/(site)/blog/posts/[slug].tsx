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
import { ArrowDown, ChevronRight } from "lucide-react-native";
import { RowList, ShareRow, V3Icon } from "@/components/V3";
import { getCatalog } from "@/lib/catalog";
import { withAnchors } from "@/lib/anchors";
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
  const body = withAnchors(post.body);
  const hasVideo = post.body.includes("<video");
  const credit = creditLine(banner.credit);
  const others = getBlogPosts().filter((p) => p.slug !== post.slug);
  const related = [
    ...others.filter((p) => tag && p.tags?.includes(tag)),
    ...others.filter((p) => !(tag && p.tags?.includes(tag))),
  ].slice(0, 4);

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
      <div className="ksm-page-sheet ksm-journal v2-article v3-article">
        <header className="v3-piece">
          <img className="v3-piece-art" src={banner.src} alt="" />
          <div className="v3-piece-copy">
            <a href="/blog" className="v3-parent">
              <V3Icon name="journal" size={14} />
              {tag ?? "Journal"}
              <ChevronRight size={14} color="currentColor" strokeWidth={1.8} />
            </a>
            <h1 className="v3-piece-title">{post.title}</h1>
            {post.description ? <p className="v3-piece-sub">{post.description}</p> : null}
            <p className="v3-byline">
              {author === "Staff" ? "Kyle McAuliffe" : author}
              {post.pubDate ? <time dateTime={post.pubDate}> · {formatDate(post.pubDate)}</time> : null}
              <span> · {minutes} min read</span>
            </p>
            {post.draft ? <p className="ksm-lede">Draft. Not published.</p> : null}
            {hasVideo ? (
              <a className="v3-pill v3-pill--solid v3-pill--wide" href="#first-video">
                <ArrowDown size={16} color="currentColor" strokeWidth={1.8} /> Jump to the video
              </a>
            ) : null}
            <ShareRow title={post.title} path={`/blog/posts/${post.slug}`} />
          </div>
        </header>
        <ArticleBody html={body} />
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
        <ShareRow title={post.title} path={`/blog/posts/${post.slug}`} />
        {related.length ? (
          <section className="v3-strip" aria-labelledby="related-head">
            <header className="v3-strip-head">
              <h2 id="related-head" className="v3-h2">
                <V3Icon name="article" size={16} /> Related
              </h2>
              <a href="/blog" className="v3-chip">Journal</a>
            </header>
            <RowList
              items={related
                .map((item) => getCatalog().find((c) => c.id === `post-${item.slug}`))
                .filter((c): c is NonNullable<typeof c> => Boolean(c))}
              label="Related"
            />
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
