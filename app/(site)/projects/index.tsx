import Head from "expo-router/head";
import { ProjectsPage } from "@/components/ProjectsPage";

export default function ProjectsScreen() {
  return (
    <>
      <Head>
        <title>Projects · Kyle McAuliffe</title>
        <meta
          name="description"
          content="Research, writing, apps, and working papers from Kyle McAuliffe."
        />
        <meta name="robots" content="noindex, nofollow" />
      </Head>
      <ProjectsPage />
    </>
  );
}
