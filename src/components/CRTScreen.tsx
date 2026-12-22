import { useCRTCurvature } from "../hooks/useCRTCurvature";
import { VOLUME_STEPS } from "../hooks/useTVAudio";
import { useState, type ReactNode } from "react";
import { IdleScreensaver } from "./IdleScreensaver";
import { StartupAnimation } from "./StartupAnimation";
import { SignalOverlay } from "./SignalOverlay";
import type { Channel } from "../types/portfolio";

interface CRTScreenProps {
  flat: boolean;
  volume: number;
  volumeDisplayKey: number;
  children: ReactNode;
  transition: ReactNode;
  isOn: boolean;
  isMonochrome: boolean;
  onRestoreColor: () => void;
  isStarting: boolean;
  isIdle: boolean;
  channel: Channel;
}

export function CRTScreen({
  flat,
  volume,
  volumeDisplayKey,
  children,
  transition,
  isOn,
  isMonochrome,
  onRestoreColor,
  isStarting,
  isIdle,
  channel,
}: CRTScreenProps) {
  const { pictureRef, map } = useCRTCurvature(flat);
  const [isKnocking, setIsKnocking] = useState(false);
  const classes = `screen${isOn ? "" : " off"}${isMonochrome ? " monochrome" : ""}${isKnocking ? " knocking" : ""}`;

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
          if (
            !isOn ||
            !isMonochrome ||
            (event.target as HTMLElement).closest("button, a")
          )
            return;
          event.preventDefault();
          event.stopPropagation();
          knockScreen();
        }}
      >
        <div
          className="screen-picture"
          ref={pictureRef}
          style={{ filter: map ? "url(#crt-curvature)" : undefined }}
        >
          <div
            key={`content-${channel}`}
            className="screen-content"
            inert={!isOn || isStarting || !!transition}
            aria-label={channel}
            role="region"
            tabIndex={0}
            onKeyDown={(event) => {
              if (event.target === event.currentTarget && event.key === "Enter")
                knockScreen();
            }}
          >
            {children}
          </div>
          {transition}
          {isOn && !isStarting && !isIdle && !transition && (
            <SignalOverlay key={channel} channel={channel} />
          )}
          {isOn && isStarting && <StartupAnimation />}
          {isOn && !isStarting && isIdle && <IdleScreensaver />}
          <div role="status" className="volume-status">
            {isOn && volumeDisplayKey > 0 && (
              <div key={volumeDisplayKey} className="volume-display">
                <span>{volume ? "VOLUME" : "MUTE"}</span>
                <span className="volume-value">
                  {(volume * 100) / VOLUME_STEPS}%
                </span>
                <div className="volume-bars" aria-hidden="true">
                  {Array.from({ length: VOLUME_STEPS }, (_, index) => (
                    <i
                      key={index}
                      className={index < volume ? "lit" : undefined}
                    />
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
        {map && (
          <svg
            className="scanlines"
            viewBox="0 0 1 1"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <path
              d={map.scanlines}
              vectorEffect="non-scaling-stroke"
              fill="none"
              stroke="black"
              strokeWidth="1.5"
            />
          </svg>
        )}
        {!flat && <div className="noise" />}
      </div>
      {!flat && (
        <svg
          className="screen-rim"
          viewBox="0 0 1 1"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <defs>
            {map && (
              <filter
                id="crt-curvature"
                x="0"
                y="0"
                width="100%"
                height="100%"
                colorInterpolationFilters="sRGB"
              >
                <feImage
                  href={map.url}
                  preserveAspectRatio="none"
                  result="offsets"
                />
                <feDisplacementMap
                  in="SourceGraphic"
                  in2="offsets"
                  scale={map.scale}
                  xChannelSelector="R"
                  yChannelSelector="G"
                />
              </filter>
            )}
            {/* Share the bowed glass outline between the picture and its rim. */}
            <clipPath id="crt-glass" clipPathUnits="objectBoundingBox">
              <path
                id="crt-outline"
                vectorEffect="non-scaling-stroke"
                d="M .06 .035 Q .5 -.035 .94 .035
                 Q .98 .042 .986 .113 Q 1.014 .5 .986 .887
                 Q .98 .958 .94 .965 Q .5 1.035 .06 .965
                 Q .02 .958 .014 .887 Q -.014 .5 .014 .113
                 Q .02 .042 .06 .035 Z"
              />
            </clipPath>
            <linearGradient id="crt-rim" x2="0" y2="1">
              <stop stopColor="#08090e" />
              <stop offset=".5" stopColor="#383c42" />
              <stop offset="1" stopColor="#838384" />
            </linearGradient>
          </defs>
          <use
            href="#crt-outline"
            fill="none"
            stroke="url(#crt-rim)"
            strokeWidth="3"
          />
        </svg>
      )}
    </div>
  );
}
