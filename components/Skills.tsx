import { skillGroups } from "@/data/portfolio";
import Reveal from "./Reveal";
import SectionHead from "./SectionHead";

export default function Skills() {
  return (
    <section id="skills">
      <div className="wrap">
        <SectionHead
          num="04 — Skills"
          title={
            <>
              My tech
              <br />
              <span className="thin">universe</span>
            </>
          }
        >
          Next.js and React on the front, Laravel and PHP at the core, LLM and
          agent orchestration as the layer that makes it AI.
        </SectionHead>
        <div className="skill-groups">
          {skillGroups.map((g) => (
            <Reveal key={g.title} className="sg">
              <h3>{g.title}</h3>
              <ul>
                {g.skills.map((s) => (
                  <li key={s.name}>
                    {s.name} <span>{s.note}</span>
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
