import { useFlatDisplay } from "./hooks/useCRTCurvature";
import { useTVAudio } from "./hooks/useTVAudio";
import { useEffect, useRef, useState } from "react";
import { BubbleTransition } from "./components/BubbleTransition";
import { ChannelPage } from "./components/ChannelPage";
import { CRTScreen } from "./components/CRTScreen";
import { TVControls } from "./components/TVControls";
import type { Channel } from "./types/portfolio";
import { useIdleTimer } from "./hooks/useIdleTimer";

const BUBBLE_CHANCE = 0.05;
const COLOR_LOSS_CHANCE = 0.05;
const EFFECT_COOLDOWN_CHANGES = 5;

export default function App() {
  const flat = useFlatDisplay();
  const cooldown = useRef(0);
  const [channel, setChannel] = useState<Channel>("home");
  const [destination, setDestination] = useState<Channel | null>(null);
  const [isOn, setIsOn] = useState(true);
  const audio = useTVAudio(isOn);
  const [isMonochrome, setIsMonochrome] = useState(false);
  const [isStarting, setIsStarting] = useState(true);
  const { isIdle, markActive } = useIdleTimer(120_000);

  useEffect(() => {
    if (!isStarting) return;
    const timer = window.setTimeout(
      () => setIsStarting(false),
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 2_400,
    );
    return () => window.clearTimeout(timer);
  }, [isStarting]);

  function tuneTo(nextChannel: Channel) {
    markActive();
    if (!isOn) return;
    setIsStarting(false);
    if (nextChannel === (destination ?? channel)) return;

    // One roll keeps the two rare effects mutually exclusive.
    const roll = cooldown.current === 0 ? Math.random() : 1;
    const showBubbles =
      roll < BUBBLE_CHANCE &&
      !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const loseColor =
      !isMonochrome &&
      roll >= BUBBLE_CHANCE &&
      roll < BUBBLE_CHANCE + COLOR_LOSS_CHANCE;

    cooldown.current =
      showBubbles || loseColor
        ? EFFECT_COOLDOWN_CHANGES
        : Math.max(0, cooldown.current - 1);
    audio.tune(showBubbles);
    if (showBubbles) {
      setDestination(nextChannel);
    } else {
      if (loseColor) setIsMonochrome(true);
      setDestination(null);
      setChannel(nextChannel);
    }
  }

  return (
    <main>
      <a className="skip-link" href="#channels">
        Skip to channels
      </a>
      <section className="stage" aria-label="Interactive CRT portfolio">
        <div className={flat ? "tv flat" : "tv"}>
          {!flat && <div className="case-highlight" />}
          <CRTScreen
            flat={flat}
            volume={audio.volume}
            volumeDisplayKey={audio.volumeDisplayKey}
            isOn={isOn}
            isMonochrome={isMonochrome}
            onRestoreColor={() => setIsMonochrome(false)}
            isStarting={isStarting}
            isIdle={isIdle}
            channel={channel}
            transition={
              destination && (
                <BubbleTransition
                  destination={destination}
                  onReveal={setChannel}
                  onFinish={setDestination}
                />
              )
            }
          >
            <ChannelPage channel={channel} onTune={tuneTo} />
          </CRTScreen>
          <TVControls
            activeChannel={destination ?? channel}
            soundOn={audio.enabled}
            onAdjustVolume={audio.adjust}
            onSoundToggle={audio.toggle}
            isOn={isOn}
            onPowerToggle={() => {
              markActive();
              setDestination(null);
              setIsStarting(!isOn);
              setIsOn((value) => !value);
            }}
            onTune={tuneTo}
          />
        </div>
      </section>
    </main>
  );
}
