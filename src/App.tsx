import { useEffect, useRef, useState } from "react";
import { ChannelPage } from "./components/ChannelPage";
import { CRTScreen } from "./components/CRTScreen";
import { TVControls } from "./components/TVControls";
import type { Channel } from "./types/portfolio";
import { useIdleTimer } from "./hooks/useIdleTimer";

export default function App() {
  const [channel, setChannel] = useState<Channel>("home");
  const [isOn, setIsOn] = useState(true);
  const [isChanging, setIsChanging] = useState(false);
  const [isMonochrome, setIsMonochrome] = useState(false);
  const [colorCycle, setColorCycle] = useState(0);
  const [isStarting, setIsStarting] = useState(true);
  const tuneTimer = useRef<number | undefined>(undefined);
  const pendingChannel = useRef<Channel | null>(null);
  const { isIdle, markActive } = useIdleTimer(20_000);

  useEffect(() => {
    const timer = window.setTimeout(() => setIsStarting(false), 2_400);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!isOn || isMonochrome) return;
    // The color signal can fade at any point between 12 and 38 seconds.
    const randomDelay = 12_000 + Math.random() * 26_000;
    const timer = window.setTimeout(() => setIsMonochrome(true), randomDelay);
    return () => window.clearTimeout(timer);
  }, [isOn, isMonochrome, colorCycle]);

  function restoreColor() {
    setIsMonochrome(false);
    setColorCycle((cycle) => cycle + 1);
  }

  function tuneTo(nextChannel: Channel) {
    markActive();
    if (!isOn || isStarting) return;
    if (nextChannel === channel && pendingChannel.current === null) return;

    window.clearTimeout(tuneTimer.current);
    pendingChannel.current = nextChannel;
    setIsChanging(true);
    tuneTimer.current = window.setTimeout(() => {
      setChannel(nextChannel);
      pendingChannel.current = null;
      setIsChanging(false);
    }, 180);
  }

  return (
    <main>
      <section className="stage" aria-label="Interactive CRT portfolio">
        <div className="tv">
          <div className="case-highlight" />
          <CRTScreen
            isOn={isOn}
            isChanging={isChanging}
            isMonochrome={isMonochrome}
            onRestoreColor={restoreColor}
            isStarting={isStarting}
            isIdle={isIdle}
            channel={channel}
          >
            <ChannelPage channel={channel} onTune={tuneTo} />
          </CRTScreen>
          <TVControls
            activeChannel={channel}
            isOn={isOn}
            onPowerToggle={() => {
              markActive();
              setIsOn((value) => !value);
            }}
            onTune={tuneTo}
          />
        </div>
      </section>
    </main>
  );
}
