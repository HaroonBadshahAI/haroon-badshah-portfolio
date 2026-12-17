import Image from "next/image";
import { timeline } from "@/data/portfolio";
import Reveal from "./Reveal";
import SectionHead from "./SectionHead";

export default function Journey() {
  return (
    <section
      id="journey"
      style={{
        background: "var(--charcoal)",
        borderBlock: "1px solid var(--line)",
      }}
    >
      <div className="wrap">
        <SectionHead
          num="04 — Journey"
          title={
            <>
              A journey
              <br />
              <span className="thin">built on purpose</span>
            </>
          }
        >
          From web developer in Peshawar to AI systems engineer in Dubai — one
          direction, five years and counting.
        </SectionHead>
        <div className="journey">
          <Reveal className="photo">
            <Image
              src="/haroon-portrait.jpg"
              alt="Haroon Badshah portrait"
              width={1122}
              height={1402}
              sizes="(max-width: 980px) 100vw, 40vw"
            />
          </Reveal>
          <div className="tl">
            {timeline.map((item) => (
              <Reveal key={item.title} className="tl-item">
                <p className="when">{item.when}</p>
                <h3>{item.title}</h3>
                <p className="where">{item.where}</p>
                <p>{item.description}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
