export function AboutPage() {
  return (
    <div className="screen-page text-page">
      <section className="about-intro">
        <p className="eyebrow">CH 02 · ABOUT ME</p>
        <h2>
          Design-minded.
          <br />
          Code-powered.
        </h2>
        <p>
          I’m Christ Rile A. Parinasan, a developer who enjoys turning ambitious ideas into
          clear, characterful digital experiences.
        </p>
        <div className="ticker">
          REACT / TYPESCRIPT / UI DESIGN / CREATIVE CODE
        </div>
        <p className="scroll-cue">
          SCROLL TO CONTINUE <span>↓</span>
        </p>
      </section>
      <section className="about-more">
        <p className="eyebrow">WHAT I DO</p>
        <div className="about-grid">
          <article>
            <b>01</b>
            <h3>Frontend Development</h3>
            <p>
              Responsive, accessible interfaces built with modern React and
              TypeScript.
            </p>
          </article>
          <article>
            <b>02</b>
            <h3>Interaction Design</h3>
            <p>
              Motion and feedback that make digital products feel natural and
              memorable.
            </p>
          </article>
          <article>
            <b>03</b>
            <h3>Creative Direction</h3>
            <p>
              Strong visual systems that give every project a recognizable
              personality.
            </p>
          </article>
        </div>
      </section>
    </div>
  );
}
