import { Text, View } from "react-native";
import { Link, useLocalSearchParams } from "expo-router";
import Head from "expo-router/head";
import { Wrapper } from "@/components/Wrapper";
import { CoverHero, LinkGrid, ShareRow } from "@/components/V3";
import { projectBanner } from "@/lib/banners";
import { PageSeo } from "@/components/PageSeo";
import { ProjectConceptPage } from "@/components/ProjectConceptPage";
import { ProjectHubNewspaper } from "@/components/ProjectHubNewspaper";
import { getProjectHub, hubOverridesEssay, PROJECT_HUB_SLUGS } from "@/lib/projectHubs";
import projectsJson from "@/data/projects.json";
import {
  CONCEPT_PAGE_SLUGS,
  getConceptPage,
} from "@/data/project-pages";
import { allEssaySlugs, getProjectEssay } from "@/data/projectEssays";
import { archivePathForSiteProject } from "@/lib/archive";
import { getProjectById, isDisplayArt, isPublicLaunchUrl } from "@/lib/projects";
import { paramString } from "@/lib/params";
import { isHiddenPath } from "@/lib/visibility";

export async function generateStaticParams() {
  const hubs = PROJECT_HUB_SLUGS.map((slug) => ({ slug }));
  const concept = Array.from(
    new Set(
      [...CONCEPT_PAGE_SLUGS, ...allEssaySlugs()].filter((slug) => !hubOverridesEssay(slug)),
    ),
  ).map((slug) => ({ slug }));
  const rest = projectsJson
    .filter(
      (item) =>
        !CONCEPT_PAGE_SLUGS.includes(item.id as (typeof CONCEPT_PAGE_SLUGS)[number]) &&
        !hubOverridesEssay(item.id),
    )
    .map((item) => ({ slug: item.id }));
  return [...hubs, ...concept, ...rest];
}

function MinimalProjectDetail({
  project,
}: {
  project: NonNullable<ReturnType<typeof getProjectById>>;
}) {
  const live = isPublicLaunchUrl(project.href) ? project.href : null;
  const internal = project.href?.startsWith("/") ? project.href : null;
  const archiveHref = (archivePathForSiteProject(project.id) ?? "/archive") as "/archive";
  const links: { label: string; href: string }[] = [];
  if (live) links.push({ label: "Open the live site", href: live });
  if (internal) links.push({ label: "Read the lab report", href: internal });
  if (project.source && project.source !== live && project.source !== internal) {
    links.push({ label: "Source", href: project.source });
  }
  if (!isHiddenPath(archiveHref)) {
    links.push({ label: "Files in the archive", href: archiveHref });
  }

  return (
    <>
      <Head>
        <title>{project.title} · Kyle McAuliffe</title>
        <meta name="robots" content="noindex, nofollow" />
      </Head>
      <article className="ksm-essay">
        <CoverHero src={projectBanner(project.id, project.cover).src} title={project.title} sub={project.line} />
        <div className="v3-essay-tools">
          <ShareRow title={project.title} path={`/projects/${project.id}`} />
        </div>
        <p className="v3-owner v3-center">{[project.year, ...project.tags].join(" · ")}</p>
        {!live && !internal ? <p className="ksm-essay-p v3-center">No public link for this project yet.</p> : null}
        <LinkGrid links={links} />
      </article>
    </>
  );
}

export default function ProjectDetailScreen() {
  const params = useLocalSearchParams<{ slug: string | string[] }>();
  const slug = paramString(params.slug);
  const hub = getProjectHub(slug);

  if (hub) {
    return (
      <>
        <Head>
          <title>{`${hub.title} · Kyle McAuliffe`}</title>
          <meta name="robots" content="noindex, nofollow" />
          <meta name="description" content={hub.copy.slice(0, 160)} />
        </Head>
        <PageSeo title={hub.title} description={hub.copy.slice(0, 160)} path={`/projects/${slug}`} />
        <ProjectHubNewspaper hub={hub} />
      </>
    );
  }

  const essay = getProjectEssay(slug);
  const conceptPage = getConceptPage(slug);
  const project = getProjectById(slug);
  const heading = essay ?? conceptPage;

  if (heading && !hubOverridesEssay(slug)) {
    return (
      <>
        <Head>
          <title>{`${heading.title} · Kyle McAuliffe`}</title>
          <meta name="robots" content="noindex, nofollow" />
          <meta name="description" content={heading.tagline} />
        </Head>
        <PageSeo
          title={heading.title}
          description={heading.tagline}
          path={`/projects/${slug}`}
          image={essay?.gallery?.[0]?.src ?? conceptPage?.heroImage}
        />
        <View className="w-full">
          <ProjectConceptPage page={conceptPage} slug={slug} />
        </View>
      </>
    );
  }

  if (project) {
    return <MinimalProjectDetail project={project} />;
  }

  return (
    <>
      <Head>
        <title>Project · Kyle McAuliffe</title>
        <meta name="robots" content="noindex, nofollow" />
      </Head>
      <Wrapper className="gap-4 py-8">
        <Text className="ksm-headline">Project not found</Text>
        <Link href="/projects">
          <Text className="ksm-nav">Back to projects</Text>
        </Link>
      </Wrapper>
    </>
  );
}
