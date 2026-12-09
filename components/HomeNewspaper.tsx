import { Text, View } from "react-native";
import { Link } from "expo-router";
import { getBlogPost, formatAuthorName, formatDate } from "@/lib/content";
import { siteFlags } from "@/lib/visibility";
import { readingMinutes } from "@/lib/banners";
import { prepareBody } from "@/lib/anchors";

/** Native fallback — full newspaper layout on web via HomeNewspaper.web.tsx */
export function HomeNewspaper() {
  const post = getBlogPost(siteFlags.featuredPost);
  if (!post) {
    return (
      <View>
        <Text>Featured post not found.</Text>
        <Link href="/blog">
          <Text>Journal</Text>
        </Link>
      </View>
    );
  }
  const author = post.author ? formatAuthorName(String(post.author)) : "Kyle McAuliffe";
  const minutes = readingMinutes(post.body);
  const body = prepareBody(post.body);

  return (
    <View>
      <Text accessibilityRole="header">KSM</Text>
      <Text>{post.title}</Text>
      <Text>
        {author}
        {post.pubDate ? ` · ${formatDate(post.pubDate)}` : ""} · {minutes} min read
      </Text>
      <Text>{post.description}</Text>
      {/* Web renders semantic HTML in HomeNewspaper.web.tsx */}
      <Text>{body.replace(/<[^>]+>/g, " ")}</Text>
    </View>
  );
}