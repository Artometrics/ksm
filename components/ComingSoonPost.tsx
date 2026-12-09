import Head from "expo-router/head";
import { Link } from "expo-router";
import { Text, View } from "react-native";
import { formatComingLabel } from "@/lib/postGate";

type Props = {
  title: string;
  releaseDate?: string | null;
};

export function ComingSoonPost({ title, releaseDate }: Props) {
  const label = formatComingLabel(releaseDate ?? null);

  return (
    <>
      <Head>
        <title>{`${title} · Coming soon · Kyle McAuliffe`}</title>
        <meta name="robots" content="noindex, nofollow" />
      </Head>
      <View className="ksm-page-sheet ksm-journal" style={{ padding: 24 }}>
        <Text accessibilityRole="header" style={{ fontSize: 22, fontWeight: "700" }}>
          Coming soon
        </Text>
        <Text style={{ marginTop: 8, fontSize: 16 }}>{title}</Text>
        <Text style={{ marginTop: 4, opacity: 0.7 }}>{label}</Text>
        <Link href="/" style={{ marginTop: 16 }}>
          <Text>Back to home</Text>
        </Link>
      </View>
    </>
  );
}