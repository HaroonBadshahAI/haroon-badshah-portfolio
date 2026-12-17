import { capabilities } from "@/data/portfolio";
import Reveal from "./Reveal";

export default function Axon() {
  return (
    <section className="axon">
      <div className="wrap axon-grid">
        <Reveal>
          <p className="num">05 — The Company</p>
          <h2>Axon Stream AI</h2>
          <p className="lead">
            <em>“Engineering What&apos;s Next.”</em> An independent,
            UAE-registered software and AI studio in Dubai — exploring,
            developing and integrating emerging technology into practical,
            production systems.
          </p>
          <div style={{ display: "flex", gap: 14, flexWrap: "wrap" }}>
            <a
              className="btn btn-solid"
              href="https://axonstream.ai"
              target="_blank"
              rel="noopener"
            >
              axonstream.ai →
            </a>
            <a className="btn btn-ghost" href="mailto:hello@axonstream.ai">
              hello@axonstream.ai
            </a>
          </div>
        </Reveal>
        <div className="caps">
          {capabilities.map((c) => (
            <Reveal key={c.title} className="cap">
              <h3>{c.title}</h3>
              <p>{c.description}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
