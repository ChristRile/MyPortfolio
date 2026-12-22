import { channelNumbers } from "../data/portfolio";
import type { Channel } from "../types/portfolio";

interface TVControlsProps {
  onAdjustVolume: (step: number) => void;
  soundOn: boolean;
  onSoundToggle: () => void;
  activeChannel: Channel;
  isOn: boolean;
  onPowerToggle: () => void;
  onTune: (channel: Channel) => void;
}

export function TVControls({
  onAdjustVolume,
  soundOn,
  onSoundToggle,
  activeChannel,
  isOn,
  onPowerToggle,
  onTune,
}: TVControlsProps) {
  const channels = Object.keys(channelNumbers) as Channel[];
  return (
    <div className="console">
      <button
        className={`power${isOn ? " on" : ""}`}
        onClick={onPowerToggle}
        aria-label={`Turn television ${isOn ? "off" : "on"}`}
      >
        <span aria-hidden="true" />
        POWER
      </button>
      <nav id="channels" tabIndex={-1} aria-label="Portfolio channels">
        {channels.map((channel) => (
          <button
            key={channel}
            disabled={!isOn}
            aria-current={activeChannel === channel ? "page" : undefined}
            className={`channel${activeChannel === channel ? " active" : ""}`}
            onClick={() => onTune(channel)}
          >
            <span>{channelNumbers[channel]}</span>
            {channel.toUpperCase()}
          </button>
        ))}
      </nav>
      <div className="brand">MY PORTFOLIO</div>
      <div className="volume-controls" role="group" aria-label="TV volume">
        <button
          className="volume-key"
          disabled={!isOn}
          aria-label="Volume down"
          onClick={() => onAdjustVolume(-1)}
        >
          <span>&minus;</span>VOL
        </button>
        <button
          className="volume-key"
          disabled={!isOn}
          aria-label="Volume up"
          onClick={() => onAdjustVolume(1)}
        >
          <span>+</span>VOL
        </button>
        <button
          className="sound-mode"
          disabled={!isOn}
          aria-label={soundOn ? "Mute TV" : "Turn sound on"}
          title={soundOn ? "Mute TV" : "Play the SpongeBob closing theme"}
          onClick={onSoundToggle}
        >
          <span>
            <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
              <path fill="currentColor" d="M2 9h4l6-5v16l-6-5H2z" />
              <path
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                d={
                  soundOn ? "M15 8q4 4 0 8M18 5q7 7 0 14" : "M16 9l6 6m0-6-6 6"
                }
              />
            </svg>
          </span>
          {soundOn ? "MUTE" : "SOUND"}
        </button>
      </div>
    </div>
  );
}
