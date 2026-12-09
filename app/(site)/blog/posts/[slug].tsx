import { Link, useLocalSearchParams } from "expo-router";
import Head from "expo-router/head";
import { useCallback, useState } from "react";
import { ArticleBody } from "@/components/ArticleBody";
import { ArticleLightbox, type ArticleLightboxItem } from "@/components/ArticleLightbox";
import { ArticleNarrationPlayer } from "@/components/ArticleNarrationPlayer";
import { ImageCarousel } from "@/components/ImageCarousel";
import { PageSeo } from "@/components/PageSeo";
import {
  formatAuthorName,
  formatDate,
  getAdjacentPosts,
  getAllBlogPosts,
  getBlogPost,
  isHiddenPlaceholder,
} from "@/lib/content";
import { paramString } from "@/lib/params";
import { ShareRow } from "@/components/V3";
import { prepareBody } from "@/lib/anchors";
import { creditLine, postBanner, readingMinutes, socialImage } from "@/lib/banners";
import { newspaperBodyHtml } from "@/lib/newspaperBody";
import { isPostComingSoon } from "@/lib/postGate";
import { ComingSoonPost } from "@/components/ComingSoonPost";

export async function generateStaticParams() {
  return getAllBlogPosts()
    .filter((post) => !isHiddenPlaceholder(post))
    .map((post) => ({ slug: post.slug }));
}

export default function BlogPostScreen() {
  const params = useLocalSearchParams<{ slug: string | string[] }>();
  const slug = paramString(params.slug);
  const post = getBlogPost(slug);
  const [lightbox, setLightbox] = useState<{ items: ArticleLightboxItem[]; index: number } | null>(null);
  const [proseItems, setProseItems] = useState<ArticleLightboxItem[]>([]);
  const onOpenImage = useCallback((items: ArticleLightboxItem[], index: number) => {
    setProseItems(items);
    setLightbox({ items, index });
  }, []);
  const photoCarousel = (post as { photoCarousel?: { src: string; alt: string; caption?: string }[] | null } | undefined)?.photoCarousel || [];
  const openFromCarousel = useCallback((index: number) => {
    const slide = photoCarousel[index];
    if (!slide) return;
    const norm = (src: string) => src.replace(/^https?:\/\/[^/]+/, "");
    const items = proseItems.length ? proseItems : photoCarousel;
    const found = items.findIndex((item) => norm(item.src) === norm(slide.src));
    setLightbox({ items, index: found >= 0 ? found : index });
  }, [photoCarousel, proseItems]);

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

  if (isPostComingSoon(post)) {
    return <ComingSoonPost title={post.title} releaseDate={post.releaseDate} />;
  }

  const adjacent = getAdjacentPosts(post.slug);
  const author = post.author
    ? formatAuthorName(String(post.author))
    : "Staff";
  const tag = post.tags?.[0];
  const banner = postBanner(post);
  const og = post.heroImage || (banner.src.endsWith(".jpg") ? banner.src : `/images/og/${post.slug}.svg`);
  const minutes = readingMinutes(post.body);
  const body = prepareBody(post.body);
  const hasVideo = post.body.includes("<video");
  const audioSrc = (post as { audioSrc?: string | null }).audioSrc;
  const audioDuration = (post as { audioDuration?: number | null }).audioDuration;
  const creditsSplit = body.match(/<h2[^>]*>\s*Image credits\s*<\/h2>/i);
  const mainHtml = creditsSplit && creditsSplit.index != null ? body.slice(0, creditsSplit.index) : body;
  const creditsHtml = creditsSplit && creditsSplit.index != null ? body.slice(creditsSplit.index) : "";
  const credit = creditLine(banner.credit);
  const heroArt =
    post.heroImage && !post.heroImage.endsWith(".svg") ? post.heroImage : null;
  const heroAlt =
    typeof post.image === "object" && post.image && "alt" in post.image
      ? String((post.image as { alt?: string }).alt ?? "")
      : "";
  return (
    <>
      <Head>
        <title>{`${post.title} · Kyle McAuliffe`}</title>
        <meta name="robots" content="noindex, nofollow" />
        <meta name="description" content={post.description} />
        <meta property="og:title" content={post.title} />
        <meta property="og:description" content={post.description} />
        <meta property="og:type" content="article" />
        <meta property="og:image" content={`https://kylesmcauliffe.com${socialImage(og)}`} />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:image" content={`https://kylesmcauliffe.com${socialImage(og)}`} />
      </Head>
      <PageSeo
        title={post.title}
        description={post.description}
        path={`/blog/posts/${post.slug}`}
        image={socialImage(og)}
        type="article"
      />
      <div className="ksm-nfp ksm-nfp--post">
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
            {post.pubDate ? <time dateTime={post.pubDate}>{formatDate(post.pubDate)}</time> : null}
            <span className="ksm-nfp-section">{tag ?? "Journal"}</span>
            <span className="ksm-nfp-meta">{minutes} min read</span>
          </div>
        </header>

        <article className="ksm-nfp-article">
          {heroArt ? (
            <figure className="ksm-nfp-post-hero ksm-nfp-bleed ksm-nfp-shadow-box">
              <img src={heroArt} alt={heroAlt} width={2400} height={1000} decoding="async" />
              <span className="ksm-nfp-hero-scrim ksm-nfp-hero-scrim--banner" aria-hidden />
              <div className="ksm-nfp-hero-copy">
                <h1 className="ksm-nfp-hero-title">{post.title}</h1>
                {post.description ? <p className="ksm-nfp-hero-dek">{post.description}</p> : null}
              </div>
            </figure>
          ) : (
            <>
              <h1 className="ksm-nfp-headline">{post.title}</h1>
              {post.description ? <p className="ksm-nfp-dek">{post.description}</p> : null}
            </>
          )}
          <p className="ksm-nfp-byline">
            By <a href="/about">{author === "Staff" ? "Kyle McAuliffe" : author}</a>
            {post.pubDate ? (
              <>
                {" "}
                · <time dateTime={post.pubDate}>{formatDate(post.pubDate)}</time>
              </>
            ) : null}
          </p>
          {post.draft ? <p className="ksm-nfp-dek">Draft. Not published.</p> : null}

          {audioSrc ? (
            <ArticleNarrationPlayer
              audioSrc={audioSrc}
              title={post.title}
              runtimeSeconds={typeof audioDuration === "number" ? audioDuration : undefined}
              downloadName={audioSrc.split("/").pop() || "narration.mp3"}
              label="A reading of the essay, with a soft free synthesized music bed. Player adapted from the Artometrics article player."
            />
          ) : null}

          <div className="ksm-nfp-prose ksm-prose">
            <ArticleBody html={newspaperBodyHtml(mainHtml)} onOpenImage={onOpenImage} />
          </div>
          {photoCarousel.length ? (
            <section className="ksm-photo-reel" aria-labelledby="ksm-photo-reel-heading">
              <h2 id="ksm-photo-reel-heading">Photographs</h2>
              <ImageCarousel
                slides={photoCarousel}
                label="Photographs from the essay"
                onSelect={openFromCarousel}
              />
            </section>
          ) : null}
          {creditsHtml ? (
            <div className="ksm-nfp-prose ksm-prose">
              <ArticleBody html={creditsHtml} />
            </div>
          ) : null}
          {lightbox ? (
            <ArticleLightbox
              items={lightbox.items}
              index={lightbox.index}
              onClose={() => setLightbox(null)}
              onIndex={(next) => setLightbox((current) => (current ? { ...current, index: next } : current))}
            />
          ) : null}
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
          <div className="ksm-nfp-share">
            <ShareRow title={post.title} path={`/blog/posts/${post.slug}`} />
          </div>
        </article>

        <nav className="ksm-nfp-foot" aria-label="Adjacent notes">
          {adjacent.previous ? (
            <Link href={adjacent.previous.href as `/blog/posts/${string}`}>
              ← {adjacent.previous.title}
            </Link>
          ) : null}
          <a href="/">Home</a>
          <a href="/blog">Blog</a>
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
