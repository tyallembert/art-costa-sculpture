'use client';

import { useEffect, useRef, useState } from 'react';
import { Volume1, Volume2, VolumeX } from 'lucide-react';

const SOUNDSCAPE_SRC = '/soundscape.m4a';
const CROSSFADE_SECONDS = 3; // overlap between the end of one pass and the start of the next
const FADE_IN_SECONDS = 1.5;
const FADE_OUT_SECONDS = 0.6;
const PRIME_SECONDS = 20; // start buffering the next pass this long before the crossfade
const DEFAULT_VOLUME = 0.7;
const VOLUME_STORAGE_KEY = 'hero-soundscape-volume';

type Deck = { el: HTMLAudioElement; gain: GainNode };

/**
 * Plays a long ambient file on a gapless loop.
 *
 * The native `loop` attribute leaves an audible gap with AAC in several
 * browsers, so two copies of the file alternate with an equal-power crossfade.
 * Everything runs through Web Audio, which also makes volume work on iOS
 * (where HTMLMediaElement.volume is read-only).
 */
class LoopingSoundscape {
  private ctx: AudioContext;
  private master: GainNode;
  private decks: [Deck, Deck];
  private active = 0;
  private crossfading = false;
  private primed = false;
  private playing = false;
  private pauseTimer: ReturnType<typeof setTimeout> | undefined;
  private swapTimer: ReturnType<typeof setTimeout> | undefined;

  constructor(src: string) {
    const Ctx: typeof AudioContext = window.AudioContext || (window as any).webkitAudioContext;
    this.ctx = new Ctx();
    this.master = this.ctx.createGain();
    this.master.gain.value = 0;
    this.master.connect(this.ctx.destination);

    const makeDeck = (initialGain: number): Deck => {
      const el = new Audio();
      el.preload = 'none';
      el.src = src;
      const gain = this.ctx.createGain();
      gain.gain.value = initialGain;
      this.ctx.createMediaElementSource(el).connect(gain).connect(this.master);
      el.addEventListener('timeupdate', this.onTimeUpdate);
      el.addEventListener('ended', this.onEnded);
      return { el, gain };
    };
    this.decks = [makeDeck(1), makeDeck(0)];
  }

  /** Must be called from a user gesture (click / keypress). */
  async play(volume: number) {
    clearTimeout(this.pauseTimer);
    this.playing = true;
    await this.ctx.resume();

    const current = this.decks[this.active];
    const next = this.decks[1 - this.active];

    // Safari only lets an element play unprompted later if it was started
    // during a user gesture — unlock the standby deck now, silently.
    if (!this.crossfading && next.el.paused) {
      next.el
        .play()
        .then(() => {
          if (!this.crossfading) {
            next.el.pause();
            next.el.currentTime = 0;
          }
        })
        .catch(() => {});
    }

    await current.el.play();
    if (this.crossfading) await next.el.play().catch(() => {});
    if (!this.playing) return; // muted again while buffering
    this.rampMaster(volume, FADE_IN_SECONDS);
  }

  pause() {
    this.playing = false;
    this.rampMaster(0, FADE_OUT_SECONDS);
    clearTimeout(this.pauseTimer);
    this.pauseTimer = setTimeout(() => {
      if (!this.playing) this.decks.forEach((d) => d.el.pause());
    }, FADE_OUT_SECONDS * 1000 + 50);
  }

  setVolume(volume: number) {
    if (this.playing) this.rampMaster(volume, 0.05);
  }

  destroy() {
    clearTimeout(this.pauseTimer);
    clearTimeout(this.swapTimer);
    this.decks.forEach(({ el }) => {
      el.removeEventListener('timeupdate', this.onTimeUpdate);
      el.removeEventListener('ended', this.onEnded);
      el.pause();
      el.removeAttribute('src');
      el.load();
    });
    this.ctx.close().catch(() => {});
  }

  private rampMaster(target: number, seconds: number) {
    const param = this.master.gain;
    const now = this.ctx.currentTime;
    param.cancelScheduledValues(now);
    param.setValueAtTime(param.value, now);
    param.linearRampToValueAtTime(target, now + seconds);
  }

  private onTimeUpdate = (e: Event) => {
    const current = this.decks[this.active];
    if (e.target !== current.el || !this.playing || this.crossfading) return;

    const { duration, currentTime } = current.el;
    if (!Number.isFinite(duration)) return;
    const remaining = duration - currentTime;

    if (!this.primed && remaining <= CROSSFADE_SECONDS + PRIME_SECONDS) {
      this.primed = true;
      const next = this.decks[1 - this.active].el;
      next.preload = 'auto';
      next.currentTime = 0;
    }
    if (remaining <= CROSSFADE_SECONDS) this.crossfade(remaining);
  };

  // Fallback in case timeupdate didn't fire close enough to the end.
  private onEnded = (e: Event) => {
    if (e.target === this.decks[this.active].el && this.playing && !this.crossfading) {
      this.crossfade(0.05);
    }
  };

  private crossfade(seconds: number) {
    this.crossfading = true;
    const outgoing = this.decks[this.active];
    const incoming = this.decks[1 - this.active];
    const duration = Math.max(0.05, seconds);
    const now = this.ctx.currentTime;

    // Equal-power curves keep perceived loudness steady through the overlap.
    const steps = 64;
    const fadeOut = new Float32Array(steps);
    const fadeIn = new Float32Array(steps);
    for (let i = 0; i < steps; i++) {
      const t = (i / (steps - 1)) * (Math.PI / 2);
      fadeOut[i] = Math.cos(t);
      fadeIn[i] = Math.sin(t);
    }
    for (const [deck, curve] of [
      [outgoing, fadeOut],
      [incoming, fadeIn],
    ] as const) {
      deck.gain.gain.cancelScheduledValues(now);
      deck.gain.gain.setValueCurveAtTime(curve, now, duration);
    }

    incoming.el.currentTime = 0;
    incoming.el.play().catch(() => {});

    this.swapTimer = setTimeout(() => {
      outgoing.el.pause();
      outgoing.el.currentTime = 0;
      outgoing.el.preload = 'none';
      this.active = 1 - this.active;
      this.crossfading = false;
      this.primed = false;
    }, duration * 1000 + 100);
  }
}

export default function HeroSoundControl() {
  const [muted, setMuted] = useState(true);
  const [loading, setLoading] = useState(false);
  const [volume, setVolume] = useState(DEFAULT_VOLUME);
  const engineRef = useRef<LoopingSoundscape | null>(null);

  useEffect(() => {
    try {
      const saved = parseFloat(localStorage.getItem(VOLUME_STORAGE_KEY) ?? '');
      if (Number.isFinite(saved) && saved > 0 && saved <= 1) setVolume(saved);
    } catch {}
    return () => {
      engineRef.current?.destroy();
      engineRef.current = null;
    };
  }, []);

  const start = async (level: number) => {
    engineRef.current ??= new LoopingSoundscape(SOUNDSCAPE_SRC);
    setMuted(false);
    setLoading(true);
    try {
      await engineRef.current.play(level);
    } catch (err: any) {
      console.error('Soundscape playback failed:', err);
      setMuted(true);
    } finally {
      setLoading(false);
    }
  };

  const stop = () => {
    engineRef.current?.pause();
    setMuted(true);
  };

  const toggle = () => {
    if (muted) {
      const level = volume > 0 ? volume : DEFAULT_VOLUME;
      if (level !== volume) setVolume(level);
      start(level);
    } else {
      stop();
    }
  };

  const onVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const level = parseFloat(e.target.value);
    setVolume(level);
    try {
      if (level > 0) localStorage.setItem(VOLUME_STORAGE_KEY, String(level));
    } catch {}

    if (level === 0) {
      if (!muted) stop();
    } else if (muted) {
      start(level);
    } else {
      engineRef.current?.setVolume(level);
    }
  };

  const silent = muted || volume === 0;
  const Icon = silent ? VolumeX : volume < 0.5 ? Volume1 : Volume2;

  return (
    <div className="absolute top-4 right-4 md:top-auto md:bottom-8 md:right-8 z-10 flex items-center gap-1 rounded-full bg-black/35 py-1 pl-1 pr-4 text-white ring-1 ring-white/15 backdrop-blur-md">
      <button
        type="button"
        onClick={toggle}
        aria-label={silent ? 'Play soundscape' : 'Mute soundscape'}
        aria-pressed={!silent}
        title={silent ? 'Play soundscape' : 'Mute soundscape'}
        className="grid size-9 place-items-center rounded-full transition-colors hover:bg-white/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70"
      >
        <Icon className={`size-5 ${loading ? 'animate-pulse' : ''}`} aria-hidden="true" />
      </button>
      <input
        type="range"
        min={0}
        max={1}
        step={0.01}
        value={silent ? 0 : volume}
        onChange={onVolumeChange}
        aria-label="Soundscape volume"
        className="h-1 w-20 cursor-pointer accent-white md:w-28"
      />
    </div>
  );
}
