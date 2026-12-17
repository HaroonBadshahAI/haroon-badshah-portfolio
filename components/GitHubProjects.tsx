import { githubRepos } from "@/data/portfolio";
import ProjectPreview from "./ProjectPreview";
import Reveal from "./Reveal";
import SectionHead from "./SectionHead";

export default function GitHubProjects() {
  return (
    <section id="github" style={{ paddingTop: 20 }}>
      <div className="wrap">
        <SectionHead
          num="03 — GitHub Projects"
          title={
            <>
              Open source,
              <br />
              <span className="thin">in public</span>
            </>
          }
        >
          Real public repositories from my GitHub —{" "}
          <a
            href="https://github.com/HaroonBadshahAI"
            target="_blank"
            rel="noopener"
          >
            @HaroonBadshahAI
          </a>
          , 59 public repos. Press Live view to use the real site right inside the card, or open one and read the code.
        </SectionHead>
        <div className="grid">
          {githubRepos.map((r) => (
            <Reveal as="article" key={r.name} className="card">
              <ProjectPreview name={r.name} live={r.live} preview={r.preview} repo={r.repo} />
              <p className="idx repo-name">{r.name}</p>
              <p>{r.description}</p>
              <div className="tags">
                {r.language ? <span className="tag">{r.language}</span> : null}
                <span className="tag">★ {r.stars}</span>
              </div>
              <div className="card-links">
                {r.live ? (
                  <a href={r.live} target="_blank" rel="noopener">
                    Live ↗
                  </a>
                ) : null}
                <a href={r.repo} target="_blank" rel="noopener">
                  GitHub ↗
                </a>
              </div>
            </Reveal>
          ))}
        </div>
        <Reveal className="more" style={{ justifyContent: "center", marginTop: 34 }}>
          <a
            href="https://github.com/HaroonBadshahAI?tab=repositories"
            target="_blank"
            rel="noopener"
          >
            All 59 public repos on GitHub →
          </a>
        </Reveal>
      </div>
    </section>
  );
}
