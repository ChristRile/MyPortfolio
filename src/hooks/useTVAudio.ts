import { useEffect, useRef, useState } from "react";

export const VOLUME_STEPS = 20;
const DEFAULT_VOLUME = 12;

function createRadio(onError: () => void) {
  const ctx = new AudioContext();
  const track = new Audio(`${import.meta.env.BASE_URL}spongebob-outro.mp3`);
  track.loop = true;

  // Mix to mono and roll off the lows and highs like a small CRT speaker.
  const speaker = ctx.createGain();
  speaker.channelCount = 1;
  speaker.channelCountMode = "explicit";
  speaker.gain.value = 0;
  const bassCut = ctx.createBiquadFilter();
  bassCut.type = "highpass";
  bassCut.frequency.value = 180;
  const trebleCut = ctx.createBiquadFilter();
  trebleCut.frequency.value = 4200;
  ctx
    .createMediaElementSource(track)
    .connect(bassCut)
    .connect(trebleCut)
    .connect(speaker)
    .connect(ctx.destination);

  const bubbles = new Audio(
    `${import.meta.env.BASE_URL}spongebob-transition.mp3`,
  );
  const effectGain = ctx.createGain();
  // The bubble recording is quieter than the music. Both use the TV volume.
  effectGain.gain.value = 2.5;
  ctx.createMediaElementSource(bubbles).connect(effectGain).connect(speaker);

  function tune(showBubbles: boolean) {
    bubbles.pause();
    if (!showBubbles) return;
    // Skip the recording's quiet lead-in.
    bubbles.currentTime = 0.53;
    void bubbles.play().catch((error) => {
      if (error.name !== "AbortError") bubbles.pause();
    });
  }

  return {
    setVolume(level: number) {
      speaker.gain.setTargetAtTime(
        (0.4 * level) / VOLUME_STEPS,
        ctx.currentTime,
        0.015,
      );
    },
    play() {
      if (ctx.state !== "running") void ctx.resume().catch(onError);
      if (track.paused)
        void track.play().catch((error) => {
          if (error.name !== "AbortError") onError();
        });
    },
    pause() {
      track.pause();
      bubbles.pause();
      void ctx.suspend();
    },
    tune,
    close() {
      for (const audio of [track, bubbles]) {
        audio.pause();
        audio.removeAttribute("src");
        audio.load();
      }
      void ctx.close();
    },
  };
}

export function useTVAudio(isOn: boolean) {
  const radio = useRef<ReturnType<typeof createRadio> | null>(null);
  const [enabled, setEnabled] = useState(false);
  const [level, setLevel] = useState(DEFAULT_VOLUME);
  const [volumeDisplayKey, setVolumeDisplayKey] = useState(0);
  const hideTimer = useRef<number | undefined>(undefined);

  useEffect(() => {
    if (!isOn) setVolumeDisplayKey(0);
    return () => window.clearTimeout(hideTimer.current);
  }, [isOn]);

  useEffect(() => {
    const sync = () => {
      if (enabled && isOn && !document.hidden) radio.current?.play();
      else radio.current?.pause();
    };
    sync();
    document.addEventListener("visibilitychange", sync);
    return () => document.removeEventListener("visibilitychange", sync);
  }, [enabled, isOn]);

  useEffect(
    () => () => {
      radio.current?.close();
      radio.current = null;
    },
    [],
  );

  function updateVolume(next: number) {
    if (!isOn) return;
    if (next > 0) {
      radio.current ??= createRadio(() => setEnabled(false));
      radio.current.setVolume(next);
      if (!enabled) radio.current.play();
      setLevel(next);
    }
    // Keep the last audible setting for the SOUND button.
    setEnabled(next > 0);
    setVolumeDisplayKey((key) => key + 1);
    window.clearTimeout(hideTimer.current);
    hideTimer.current = window.setTimeout(() => setVolumeDisplayKey(0), 2200);
  }

  const volume = enabled ? level : 0;
  return {
    enabled,
    volume,
    volumeDisplayKey,
    toggle: () => updateVolume(enabled ? 0 : level),
    adjust: (step: number) =>
      updateVolume(Math.max(0, Math.min(VOLUME_STEPS, volume + step))),
    tune: (showBubbles: boolean) => {
      if (enabled && isOn && !document.hidden) radio.current?.tune(showBubbles);
    },
  };
}
