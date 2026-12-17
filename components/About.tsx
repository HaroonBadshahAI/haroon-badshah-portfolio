import { stats } from "@/data/portfolio";
import Reveal from "./Reveal";
import SectionHead from "./SectionHead";

export default function About() {
  return (
    <section id="about">
      <div className="wrap">
        <SectionHead
          num="01 — Proof"
          title={
            <>
              Numbers,
              <br />
              <span className="thin">not promises</span>
            </>
          }
        >
          Everything below is public and checkable — the repositories are open,
          the deployments are live, the channel is publishing. Open one and read
          it.
        </SectionHead>
        <div className="stats">
          {stats.map((s) => (
            <Reveal key={s.label} className="stat">
              <div className="v">
                {s.value}
                {s.suffix ? <span>{s.suffix}</span> : null}
              </div>
              <div className="l">{s.label}</div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
