import { useEffect, useState } from "react";
import { channelNumbers } from "../data/portfolio";
import type { Channel } from "../types/portfolio";

const channelNames: Record<Channel, string> = {
  home: "HOME",
  about: "ABOUT",
  work: "PROJECTS",
  contact: "CONTACT",
};

export function SignalOverlay({ channel }: { channel: Channel }) {
  const [showChannel, setShowChannel] = useState(true);

  useEffect(() => {
    setShowChannel(true);
    const timer = window.setTimeout(() => setShowChannel(false), 1_000);
    return () => window.clearTimeout(timer);
  }, [channel]);

  return (
    <div className="signal-overlay" aria-hidden="true">
      <span className="play-indicator">PLAY</span>
      {showChannel && (
        <span key={channel} className="channel-indicator">
          CH {channelNumbers[channel]}
          <small>{channelNames[channel]}</small>
        </span>
      )}
    </div>
  );
}
