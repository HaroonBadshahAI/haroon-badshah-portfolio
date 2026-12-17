import { videos } from "@/data/portfolio";
import Reveal from "./Reveal";
import SectionHead from "./SectionHead";

export default function Watch() {
  return (
    <section id="watch">
      <div className="wrap">
        <SectionHead
          num="06 — Watch"
          title={
            <>
              Watch.
              <br />
              <span className="thin">Then build.</span>
            </>
          }
        >
          On AxonStreamAI every tutorial is a real build, start to finish — no
          slides, no staged results. If it&apos;s on the channel, it actually
          worked.
        </SectionHead>
        <div className="watch-grid">
          {videos.map((v) => (
            <Reveal
              as="a"
              key={v.href}
              className="vid"
              href={v.href}
              target="_blank"
              rel="noopener"
            >
              <div className="thumb">
                <span className="kind">{v.kind}</span>
                <span className="play" />
              </div>
              <div className="meta">
                <h3>{v.title}</h3>
                <p>{v.description}</p>
              </div>
            </Reveal>
          ))}
        </div>
        <Reveal
          className="more"
          style={{ justifyContent: "center", marginTop: 34 }}
        >
          <a
            href="https://www.youtube.com/@AxonStreamAI"
            target="_blank"
            rel="noopener"
          >
            AxonStreamAI on YouTube →
          </a>
          <a
            href="https://www.instagram.com/haroon_badshah_ai/"
            target="_blank"
            rel="noopener"
          >
            Instagram @haroon_badshah_ai
          </a>
        </Reveal>
      </div>
    </section>
  );
}
