import { useState } from "react";

export function ProjectsPage() {
  const [expanded, setExpanded] = useState(false);
  return (
    <div className="screen-page reel">
      <p className="eyebrow">Selected work</p>
      <h2>
        CRT <em>Portfolio</em>
      </h2>
      <p className="intro">
        This site turns a television into a navigation menu. Each channel opens
        a different page.
      </p>
      <button
        className="screen-cta"
        aria-expanded={expanded}
        onClick={() => setExpanded(!expanded)}
      >
        How it works <span>{expanded ? "−" : "+"}</span>
      </button>
      {expanded && (
        <p className="intro">
          React keeps track of the power, volume and current channel. On
          desktop, SVG curves the picture and draws the scanlines. Phones use a
          flat display to give the page more room.
        </p>
      )}
    </div>
  );
}
