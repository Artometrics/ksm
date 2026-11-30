import Head from "expo-router/head";
import { CategoryPage } from "@/components/CategoryPage";

export default function LabIndex() {
  return (
    <>
      <Head>
        <title>Lab reports · Kyle McAuliffe</title>
        <meta name="robots" content="noindex, nofollow" />
        <meta name="description" content="Records of retired and archived side projects." />
      </Head>
      <CategoryPage title="Lab" icon="lab" path="/lab" kinds={["lab"]} line="retired and folded work" />
    </>
  );
}
