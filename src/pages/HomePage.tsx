/// <reference types="vite/client" />
import type { Channel } from "../types/portfolio";

export function HomePage({ onTune }: { onTune: (channel: Channel) => void }) {
  return (
    <div className="screen-page hero-page">
      <img
        className="hero-portrait"
        src={`${import.meta.env.BASE_URL}profile.png`}
        width={1086}
        height={1138}
        alt="Christ Rile A. Parinasan"
      />
      <p className="eyebrow">Software engineer</p>
      <h1>
        Christ Rile A.
        <br />
        <em>Parinasan</em>
      </h1>
      <p className="intro">
        I build web apps with React and TypeScript on the front end and Python
        and Django on the back end.
      </p>
      <div className="hero-actions">
        <button className="screen-cta" onClick={() => onTune("about")}>
          About me <span>&rarr;</span>
        </button>
        <button
          className="screen-cta secondary"
          onClick={() => onTune("contact")}
        >
          Get in touch <span>&rarr;</span>
        </button>
      </div>
    </div>
  );
}
