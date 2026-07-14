import { useState, type ReactNode } from "react";
import { IdleScreensaver } from "./IdleScreensaver";
import { StartupAnimation } from "./StartupAnimation";
import { SignalOverlay } from "./SignalOverlay";
import type { Channel } from "../types/portfolio";

interface CRTScreenProps {
  children: ReactNode;
  isOn: boolean;
  isChanging: boolean;
  isMonochrome: boolean;
  onRestoreColor: () => void;
  isStarting: boolean;
  isIdle: boolean;
  channel: Channel;
}

export function CRTScreen({
  children,
  isOn,
  isChanging,
  isMonochrome,
  onRestoreColor,
  isStarting,
  isIdle,
  channel,
}: CRTScreenProps) {
  const [isKnocking, setIsKnocking] = useState(false);
  const classes = `screen${isChanging ? " changing" : ""}${isOn ? "" : " off"}${isMonochrome ? " monochrome" : ""}${isKnocking ? " knocking" : ""}`;

  function knockScreen() {
    if (!isMonochrome || isKnocking) return;
    setIsKnocking(true);
    window.setTimeout(() => {
      onRestoreColor();
      setIsKnocking(false);
    }, 260);
  }

  return (
    <div className="screen-bezel">
      <div
        className={classes}
        onClickCapture={(event) => {
          if (!isMonochrome) return;
          event.preventDefault();
          event.stopPropagation();
          knockScreen();
        }}
      >
        <div className="screen-content">{children}</div>
        {isOn && !isStarting && !isIdle && (
          <SignalOverlay key={channel} channel={channel} />
        )}
        {isOn && isStarting && <StartupAnimation />}
        {isOn && !isStarting && isIdle && <IdleScreensaver />}
        {isOn && isMonochrome && (
          <span className="knock-hint">KNOCK SCREEN TO RESTORE COLOR</span>
        )}
        <div className="screen-glare" />
        <div className="scanlines" />
        <div className="noise" />
      </div>
    </div>
  );
}
