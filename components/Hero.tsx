import Image from "next/image";

export default function Hero() {
  return (
    <header className="hero" id="top">
      <div className="hero-bg">
        <Image
          src="/haroon-hero.jpg"
          alt="Haroon Badshah"
          fill
          priority
          sizes="100vw"
        />
      </div>
      <div className="hero-in">
        <p className="eyebrow">Full Stack AI Engineer</p>
        <h1>
          Haroon
          <br />
          <span className="out">Badshah</span>
        </h1>
        <p className="tag">
          I design and build intelligent systems that turn ideas into scalable
          experiences — production AI platforms, multi-agent systems, and the
          SaaS around them.
        </p>
        <div className="hero-cta">
          <a className="btn btn-solid" href="#projects">
            View the work →
          </a>
          <a
            className="btn btn-ghost"
            href="https://www.youtube.com/@AxonStreamAI"
            target="_blank"
            rel="noopener"
          >
            ▶ Watch showreel
          </a>
        </div>
      </div>
      <div className="hero-bar">
        <div className="wrap">
          <span>
            <b>Dubai, UAE</b>
          </span>
          <span>
            <span className="dot" />
            Open to projects &amp; roles
          </span>
          <span>
            <b>5+ years</b> experience
          </span>
          <span>
            Founder — <b>Axon Stream AI</b>
          </span>
        </div>
      </div>
    </header>
  );
}
