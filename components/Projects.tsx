import { projects, moreRepos } from "@/data/portfolio";
import ProjectPreview from "./ProjectPreview";
import Reveal from "./Reveal";
import SectionHead from "./SectionHead";

export default function Projects() {
  return (
    <section id="projects" style={{ paddingTop: 20 }}>
      <div className="wrap">
        <SectionHead
          num="02 — Selected Work"
          title={
            <>
              Shipped,
              <br />
              <span className="thin">not sketched</span>
            </>
          }
        >
          Real builds from my GitHub and Vercel — live deployments where they
          exist, open source where it counts.
        </SectionHead>
        <div className="grid">
          {projects.map((p, i) => (
            <Reveal as="article" key={p.name} className="card">
              <ProjectPreview name={p.name} live={p.live} preview={p.preview} repo={p.repo} />
              <p className="idx">/ 0{i + 1}</p>
              <h3>{p.name}</h3>
              <p>{p.description}</p>
              <div className="tags">
                {p.tags.map((t) => (
                  <span key={t} className="tag">
                    {t}
                  </span>
                ))}
              </div>
              <div className="card-links">
                {p.live ? (
                  <a href={p.live} target="_blank" rel="noopener">
                    Live ↗
                  </a>
                ) : null}
                <a href={p.repo} target="_blank" rel="noopener">
                  GitHub ↗
                </a>
              </div>
            </Reveal>
          ))}
        </div>
        <Reveal className="more">
          <span>More open source:</span>
          {moreRepos.map((r) => (
            <a key={r.href} href={r.href} target="_blank" rel="noopener">
              {r.label}
            </a>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
