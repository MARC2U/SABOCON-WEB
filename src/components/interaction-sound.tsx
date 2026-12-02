"use client";

import { useEffect, useRef, useState } from "react";
import type { Locale } from "@/content/site";

const storageKey = "sabocon-interaction-sounds";
const labels = {
  de: "Interaktionssounds",
  en: "Interaction sounds",
  fr: "Sons d’interaction",
};

const cues = {
  select: { notes: [440, 554], duration: .11, volume: .045 },
  expand: { notes: [392, 523], duration: .11, volume: .045 },
  collapse: { notes: [523, 392], duration: .11, volume: .045 },
  confirm: { notes: [523, 659, 784], duration: .11, volume: .045 },
  click: { notes: [860], duration: .036, volume: .05 },
  scroll: { notes: [620], duration: .026, volume: .025 },
};

type Cue = keyof typeof cues;

export function InteractionSound({ locale }: { locale: Locale }) {
  const [enabled, setEnabled] = useState(false);
  const audio = useRef<{ context: AudioContext; master: GainNode } | null>(null);

  useEffect(() => {
    try {
      setEnabled(sessionStorage.getItem(storageKey) === "on");
    } catch {
      // The control still works if browser storage is unavailable.
    }
    return () => {
      if (audio.current) {
        void audio.current.context.close().catch(() => undefined);
        audio.current = null;
      }
    };
  }, []);

  function prepareAudio() {
    if (!window.AudioContext) return null;

    if (!audio.current) {
      const context = new AudioContext();
      const master = context.createGain();
      master.connect(context.destination);
      audio.current = { context, master };
    }
    const { context, master } = audio.current;
    master.gain.setValueAtTime(.42, context.currentTime);
    if (context.state !== "running") void context.resume().catch(() => undefined);

    return audio.current;
  }

  function play(cue: Cue) {
    const player = cue === "scroll" ? audio.current : prepareAudio();
    if (!player || (cue === "scroll" && player.context.state !== "running")) return;

    const { context, master } = player;
    const { notes, duration, volume: peak } = cues[cue];
    const now = context.currentTime;
    notes.forEach((frequency, index) => {
      const start = now + index * .035;
      const end = start + duration;
      const oscillator = context.createOscillator();
      const volume = context.createGain();
      oscillator.frequency.value = frequency;
      volume.gain.setValueAtTime(.001, start);
      volume.gain.exponentialRampToValueAtTime(peak, start + Math.min(.008, duration / 5));
      volume.gain.exponentialRampToValueAtTime(.001, end);
      oscillator.connect(volume);
      volume.connect(master);
      oscillator.start(start);
      oscillator.stop(end);
      oscillator.onended = () => {
        oscillator.disconnect();
        volume.disconnect();
      };
    });
  }

  useEffect(() => {
    if (!enabled) return;
    let lastScrollY = window.scrollY;
    let lastScrollAt = 0;
    let lastTickAt = -Infinity;

    function unlock() {
      prepareAudio();
    }

    function handleAction(event: MouseEvent) {
      if (event.defaultPrevented || !(event.target instanceof Element)) return;
      const control = event.target.closest<HTMLElement>("[data-sound-cue]");
      if (!control) {
        if (event.target.closest("a[href]:not([aria-disabled='true'])")) play("click");
        return;
      }
      if (control.matches(":disabled, [aria-disabled='true'], [aria-pressed='true']")) return;

      const cue = control.dataset.soundCue;
      if (cue === "disclosure") {
        play(control.closest("details")?.open ? "collapse" : "expand");
      } else if (cue === "select" || cue === "confirm" || cue === "collapse") {
        play(cue);
      }
    }
    function handleScroll() {
      const now = performance.now();
      const elapsed = now - lastScrollAt;
      const distance = Math.abs(window.scrollY - lastScrollY);
      lastScrollY = window.scrollY;
      lastScrollAt = now;

      if (elapsed < 100 && distance / Math.max(12, elapsed) >= 1.25 && now - lastTickAt >= 150) {
        lastTickAt = now;
        play("scroll");
      }
    }

    document.addEventListener("click", handleAction, true);
    document.addEventListener("pointerup", unlock, { once: true });
    document.addEventListener("keydown", unlock, { once: true });
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      document.removeEventListener("click", handleAction, true);
      document.removeEventListener("pointerup", unlock);
      document.removeEventListener("keydown", unlock);
      window.removeEventListener("scroll", handleScroll);
    };
  }, [enabled]);

  function toggle() {
    const next = !enabled;
    setEnabled(next);
    try {
      sessionStorage.setItem(storageKey, next ? "on" : "off");
    } catch {
      // The control still works if browser storage is unavailable.
    }

    if (next) {
      play("select");
    } else if (audio.current) {
      const { context, master } = audio.current;
      master.gain.setValueAtTime(0, context.currentTime);
    }
  }

  return (
    <button
      type="button"
      className="interaction-sound-toggle"
      aria-label={labels[locale]}
      aria-pressed={enabled}
      title={labels[locale]}
      onClick={toggle}
    >
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M3 9h4l5-4v14l-5-4H3z" />
        {enabled ? <path d="M15 9a4 4 0 0 1 0 6m3-9a8 8 0 0 1 0 12" /> : <path d="m16 10 5 5m0-5-5 5" />}
      </svg>
    </button>
  );
}
