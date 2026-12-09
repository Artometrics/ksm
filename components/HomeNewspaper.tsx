import { Text, View } from "react-native";
import { Link } from "expo-router";
import { getBlogPost } from "@/lib/content";
import { siteFlags } from "@/lib/visibility";

/** Native fallback — weekly front page layout on web via HomeNewspaper.web.tsx */
export function HomeNewspaper() {
  const post = getBlogPost(siteFlags.featuredPost);
  if (!post) {
    return (
      <View>
        <Text>Featured post not found.</Text>
        <Link href="/blog">
          <Text>Blog</Text>
        </Link>
      </View>
    );
  }

  return (
    <View style={{ padding: 16 }}>
      <Text accessibilityRole="header">KSM</Text>
      <Link href={`/blog/posts/${post.slug}`}>
        <Text>{post.title}</Text>
      </Link>
      <Text>{post.description}</Text>
      <Link href="/blog">
        <Text>Blog</Text>
      </Link>
    </View>
  );
}