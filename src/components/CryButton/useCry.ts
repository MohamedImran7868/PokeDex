import { useCallback, useEffect, useRef, useState } from "react";

type CryStatus = "idle" | "playing" | "failed";

/** The recordings are mastered loud. */
const VOLUME = 0.35;

let sharedContext: AudioContext | null = null;

/** Plays one recording at a time, and stops it when the component goes away or the source changes. */
export function useCry(src: string) {
  const [status, setStatus] = useState<CryStatus>("idle");
  const stopRef = useRef<() => void>(() => {});

  useEffect(() => {
    setStatus("idle");
    return () => stopRef.current();
  }, [src]);

  const play = useCallback(async () => {
    stopRef.current();
    let isStopped = false;
    let source: AudioBufferSourceNode | null = null;
    stopRef.current = () => {
      isStopped = true;
      source?.stop();
    };

    setStatus("playing");
    try {
      // Safari only allows sound from a context that was woken during the tap itself.
      const context = (sharedContext ??= new AudioContext());
      const resumed = context.resume();
      const response = await fetch(src);
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      const buffer = await context.decodeAudioData(await response.arrayBuffer());
      await resumed;
      if (isStopped) return;

      const volume = context.createGain();
      volume.gain.value = VOLUME;
      source = context.createBufferSource();
      source.buffer = buffer;
      source.connect(volume).connect(context.destination);
      source.onended = () => {
        if (!isStopped) setStatus("idle");
      };
      source.start();
    } catch {
      // Offline, or a browser that cannot decode Ogg.
      if (!isStopped) setStatus("failed");
    }
  }, [src]);

  return { status, play };
}
