import { useEffect, useRef, useState } from "react";

const RATES = [0.75, 1, 1.25, 1.5, 2] as const;

/**
 * Article narration player with play/pause, scrub, time, speed, and a visible
 * Download button. Adapted from Artometrics `ArticleNarrationPlayer` (same
 * control set and rate steps) for the KSM journal, using a native audio
 * element so the Download link is a direct MP3.
 */
export function ArticleNarrationPlayer({
  audioSrc,
  title,
  runtimeSeconds,
  downloadName,
  label,
}: {
  audioSrc: string;
  title?: string;
  runtimeSeconds?: number;
  downloadName?: string;
  label?: string;
}) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const [playing, setPlaying] = useState(false);
  const [current, setCurrent] = useState(0);
  const [duration, setDuration] = useState(runtimeSeconds || 0);
  const [rate, setRate] = useState<(typeof RATES)[number]>(1);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.playbackRate = rate;
    const onTime = () => setCurrent(audio.currentTime || 0);
    const onMeta = () => {
      if (Number.isFinite(audio.duration) && audio.duration > 0) setDuration(audio.duration);
    };
    const onPlay = () => setPlaying(true);
    const onPause = () => setPlaying(false);
    const onEnd = () => setPlaying(false);
    audio.addEventListener("timeupdate", onTime);
    audio.addEventListener("loadedmetadata", onMeta);
    audio.addEventListener("durationchange", onMeta);
    audio.addEventListener("play", onPlay);
    audio.addEventListener("pause", onPause);
    audio.addEventListener("ended", onEnd);
    return () => {
      audio.removeEventListener("timeupdate", onTime);
      audio.removeEventListener("loadedmetadata", onMeta);
      audio.removeEventListener("durationchange", onMeta);
      audio.removeEventListener("play", onPlay);
      audio.removeEventListener("pause", onPause);
      audio.removeEventListener("ended", onEnd);
    };
  }, [audioSrc, rate]);

  function formatTime(seconds: number) {
    if (!Number.isFinite(seconds) || seconds < 0) return "0:00";
    const m = Math.floor(seconds / 60);
    const s = Math.floor(seconds % 60);
    return `${m}:${s.toString().padStart(2, "0")}`;
  }

  function toggle() {
    const audio = audioRef.current;
    if (!audio) return;
    if (audio.paused) void audio.play();
    else audio.pause();
  }

  function seekToRatio(ratio: number) {
    const audio = audioRef.current;
    if (!audio || !duration) return;
    audio.currentTime = Math.max(0, Math.min(duration, ratio * duration));
  }

  const progress = duration > 0 ? Math.min(1, current / duration) : 0;
  const fileName = downloadName || audioSrc.split("/").pop() || "narration.mp3";

  return (
    <div
      className="ksm-narration"
      aria-label={title ? `Listen to ${title}` : "Listen to narration"}
    >
      <audio ref={audioRef} src={audioSrc} preload="metadata" />
      <div className="ksm-narration-row">
        <button
          type="button"
          className="ksm-narration-play"
          onClick={toggle}
          aria-label={playing ? "Pause narration" : "Play narration"}
        >
          {playing ? "Pause" : "Play"}
        </button>
        <div className="ksm-narration-times">
          <span className="ksm-narration-kicker">Narration</span>
          <span>
            {formatTime(current)} / {formatTime(duration)}
          </span>
        </div>
        <div className="ksm-narration-rates" role="group" aria-label="Playback speed">
          {RATES.map((r) => (
            <button
              key={r}
              type="button"
              className={rate === r ? "is-active" : undefined}
              onClick={() => setRate(r)}
              aria-label={`${r} times speed`}
              aria-pressed={rate === r}
            >
              {r === 1 ? "1×" : `${r}×`}
            </button>
          ))}
        </div>
        <a className="ksm-narration-download" href={audioSrc} download={fileName}>
          Download
        </a>
      </div>
      <div
        ref={trackRef}
        className="ksm-narration-track"
        role="slider"
        tabIndex={0}
        aria-label="Seek narration"
        aria-valuemin={0}
        aria-valuemax={Math.round(duration) || 0}
        aria-valuenow={Math.round(current)}
        aria-valuetext={`${formatTime(current)} of ${formatTime(duration)}`}
        onClick={(event) => {
          const track = trackRef.current;
          if (!track) return;
          const rect = track.getBoundingClientRect();
          if (!rect.width) return;
          seekToRatio((event.clientX - rect.left) / rect.width);
        }}
        onKeyDown={(event) => {
          if (!duration) return;
          if (event.key === "ArrowRight" || event.key === "ArrowUp") {
            event.preventDefault();
            const audio = audioRef.current;
            if (audio) audio.currentTime = Math.min(duration, (audio.currentTime || 0) + 5);
          } else if (event.key === "ArrowLeft" || event.key === "ArrowDown") {
            event.preventDefault();
            const audio = audioRef.current;
            if (audio) audio.currentTime = Math.max(0, (audio.currentTime || 0) - 5);
          }
        }}
      >
        <div className="ksm-narration-progress" style={{ width: `${progress * 100}%` }} />
      </div>
      {label ? <p className="ksm-narration-label">{label}</p> : null}
    </div>
  );
}
