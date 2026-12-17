import { socials } from "@/data/portfolio";
import Reveal from "./Reveal";

export default function Contact() {
  return (
    <section
      className="contact"
      id="connect"
      style={{
        background: "var(--charcoal)",
        borderTop: "1px solid var(--line)",
      }}
    >
      <Reveal className="wrap">
        <p className="eyebrow">Have a project in mind?</p>
        <h2 style={{ marginTop: 16 }}>
          Let&apos;s <span className="thin">build</span>
        </h2>
        <p className="sub">
          An AI platform, a SaaS product, a Laravel system that needs to grow
          up — or a collaboration for the channel. One email starts it.
        </p>
        <a className="mail" href="mailto:badshah.dev@outlook.com">
          badshah.dev@outlook.com
        </a>
        <div className="socials">
          {socials.map((s) => (
            <a key={s.href} href={s.href} target="_blank" rel="noopener">
              {s.label}
            </a>
          ))}
        </div>
      </Reveal>
    </section>
  );
}
