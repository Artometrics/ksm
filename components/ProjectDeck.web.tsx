import { RasterImage } from "@/components/RasterImage";
import { COLLECTION } from "@/data/collection";
import { PROJECT_BANNERS } from "@/data/banners";
import {
  projects as enriched,
  publicLaunchHref,
  type ProjectRecord,
} from "@/lib/projects";

const ART = Object.fromEntries(COLLECTION.map((item) => [item.id, item]));

function isRetired(item: ProjectRecord) {
  return item.tags.includes("Retired");
}

function ProjectCard({ item }: { item: ProjectRecord }) {
  const live = publicLaunchHref(item);
  return (
    <article
      className="ksm-card ksm-project-card ksm-collectible"
      data-tags={item.tags.join(" ").toLowerCase()}
    >
      <a className="ksm-collectible-story" href={`/projects/${item.id}`}>
        <span className="ksm-collectible-plate">
          <RasterImage
            src={PROJECT_BANNERS[item.id]?.src ?? ART[item.id]?.art ?? item.cover}
            className="ksm-collectible-art"
          />
          {!PROJECT_BANNERS[item.id] && ART[item.id]?.shot && ART[item.id].shot !== ART[item.id].art ? (
            <RasterImage src={ART[item.id].shot} className="ksm-collectible-shot" />
          ) : null}
        </span>
        <span className="ksm-collectible-body">
          <span className="ksm-card-year">{item.year}</span>
          <span className="ksm-card-title">{item.title}</span>
          <span className="ksm-card-line">{item.line}</span>
          <span className="ksm-card-tags">{item.tags.join(" · ")}</span>
          {ART[item.id]?.credit ? (
            <span className="ksm-collectible-credit">{ART[item.id].credit}</span>
          ) : null}
        </span>
      </a>
      {live ? (
        <p className="ksm-collectible-actions">
          <a
            className="ksm-nav"
            href={live}
            target="_blank"
            rel="noopener noreferrer"
          >
            Open the live page
          </a>
        </p>
      ) : null}
    </article>
  );
}

export function ProjectDeck() {
  const catalog = enriched.filter((item) => item.kind === "project");
  const active = catalog.filter((item) => !isRetired(item));
  const retired = catalog.filter((item) => isRetired(item));

  return (
    <>
      <section className="ksm-project-group" aria-labelledby="projects-active">
        <h2 id="projects-active" className="ksm-section">
          Active
        </h2>
        <div className="ksm-grid ksm-project-grid">
          {active.map((item) => (
            <ProjectCard key={item.id} item={item} />
          ))}
        </div>
      </section>
      {retired.length > 0 ? (
        <section className="ksm-project-group" aria-labelledby="projects-retired">
          <h2 id="projects-retired" className="ksm-section">
            Retired
          </h2>
          <div className="ksm-grid ksm-project-grid">
            {retired.map((item) => (
              <ProjectCard key={item.id} item={item} />
            ))}
          </div>
        </section>
      ) : null}
    </>
  );
}
