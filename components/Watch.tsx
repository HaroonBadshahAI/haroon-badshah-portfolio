import { videos } from "@/data/portfolio";
import Reveal from "./Reveal";
import SectionHead from "./SectionHead";

export default function Watch() {
  return (
    <section id="youtube">
      <div className="wrap">
        <SectionHead
          num="06 — YouTube Gallery"
          title={
            <>
              Watch.
              <br />
              <span className="thin">Then build.</span>
            </>
          }
        >
          My AxonStreamAI tutorials — every video is a real build, start to
          finish. No slides, no staged results. If it&apos;s on the channel,
          it actually worked.
        </SectionHead>
        <div className="watch-grid">
          {videos.map((v) => (
            <Reveal
              as="a"
              key={v.id}
              className="vid"
              href={v.href}
              target="_blank"
              rel="noopener"
            >
              <div className="thumb">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={`https://i.ytimg.com/vi/${v.id}/hqdefault.jpg`}
                  alt={v.title}
                  loading="lazy"
                />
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
