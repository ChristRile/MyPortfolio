import type { Channel } from "../types/portfolio";

export function HomePage({ onTune }: { onTune: (channel: Channel) => void }) {
  return (
    <div className="screen-page hero-page">
      <p className="eyebrow">HELLO, I&apos;M</p>
      <h1>
        Christ Rile A.
        <br />
        <em>Parinasan</em>
      </h1>
      <h3 className="hero-role">
        SOFTWARE ENGINEER &middot; REACT &amp; TYPESCRIPT &middot; PYTHON &amp; DJANGO
      </h3>
      <p className="intro">
        I&apos;m learning fast and building with care. I bring curiosity,
        reliability, and real effort to every project, and I&apos;m serious
        about creating work I can be proud of.
      </p>
      <div className="hero-actions">
        <button className="screen-cta" onClick={() => onTune("work")}>
          SEE WHAT I&apos;VE BUILT <span>&nearr;</span>
        </button>
        <button
          className="screen-cta secondary"
          onClick={() => onTune("about")}
        >
          MORE ABOUT ME <span>&rarr;</span>
        </button>
      </div>
      <p className="hero-status">
        <span /> CURRENTLY WORKING
      </p>
    </div>
  );
}
