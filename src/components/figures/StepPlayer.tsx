/**
 * Step-through controls for one figure. Frames are the `[data-step-frame]`
 * elements passed as children (from MDX or from a pilot component). The server
 * render shows the first frame. Play stays off until asked, and it stays off
 * when the reader prefers reduced motion.
 */
import {
  useEffect,
  useId,
  useRef,
  useState,
  type KeyboardEvent,
  type PointerEvent,
  type ReactNode,
} from 'react';

interface Props {
  id?: string;
  title?: string;
  /** Eyebrow. "Steps" when the author does not set one. */
  kicker?: string;
  children: ReactNode;
}

const STEP_MS = 1400;

export default function StepPlayer({ id, title, kicker = 'Steps', children }: Props) {
  const labelId = useId();
  const rootRef = useRef<HTMLElement>(null);
  const captions = useRef<string[]>([]);
  const [index, setIndex] = useState(0);
  const [count, setCount] = useState(1);
  const [caption, setCaption] = useState('');
  const [ready, setReady] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [reduced, setReduced] = useState(false);
  const indexRef = useRef(0);
  const start = useRef<{ x: number; y: number } | null>(null);

  useEffect(() => {
    const frames = rootRef.current?.querySelectorAll<HTMLElement>('[data-step-frame]') ?? [];
    captions.current = [...frames].map((frame) => frame.getAttribute('data-caption') ?? '');
    setCount(Math.max(1, captions.current.length));
    setReady(true);
  }, []);

  useEffect(() => {
    setCaption(captions.current[index] ?? '');
    indexRef.current = index;
  }, [index, ready]);

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => setReduced(media.matches);
    sync();
    media.addEventListener('change', sync);
    return () => media.removeEventListener('change', sync);
  }, []);

  useEffect(() => {
    if (!playing || reduced) return;
    const timer = window.setInterval(() => {
      const last = captions.current.length - 1;
      if (indexRef.current >= last) {
        setPlaying(false);
        return;
      }
      setIndex(indexRef.current + 1);
    }, STEP_MS);
    return () => window.clearInterval(timer);
  }, [playing, reduced]);

  const go = (next: number) => {
    const last = Math.max(0, captions.current.length - 1);
    setPlaying(false);
    setIndex(Math.min(last, Math.max(0, next)));
  };

  const onPointerDown = (event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType === 'mouse') return;
    start.current = { x: event.clientX, y: event.clientY };
  };

  const onPointerUp = (event: PointerEvent<HTMLDivElement>) => {
    const origin = start.current;
    start.current = null;
    if (!origin) return;
    const dx = event.clientX - origin.x;
    const dy = event.clientY - origin.y;
    if (Math.abs(dx) < 48 || Math.abs(dx) < Math.abs(dy)) return;
    go(indexRef.current + (dx < 0 ? 1 : -1));
  };

  const onKeyDown = (event: KeyboardEvent<HTMLElement>) => {
    if (event.key !== 'ArrowRight' && event.key !== 'ArrowLeft') return;
    event.preventDefault();
    go(indexRef.current + (event.key === 'ArrowRight' ? 1 : -1));
  };

  const atStart = index <= 0;
  const atEnd = index >= count - 1;
  const playLabel = reduced ? 'Play is off because motion is reduced' : playing ? 'Pause' : 'Play';

  return (
    <figure
      id={id}
      ref={rootRef}
      data-step={index}
      aria-labelledby={labelId}
      aria-keyshortcuts="ArrowLeft ArrowRight"
      onKeyDown={onKeyDown}
      className={ready ? 'step-player is-ready not-prose my-8 min-w-0 max-w-full overflow-hidden rounded-md border border-line bg-surface' : 'step-player not-prose my-8 min-w-0 max-w-full overflow-hidden rounded-md border border-line bg-surface'}
    >
      <div className="flex min-w-0 items-baseline gap-3 border-b border-line px-4 py-2.5">
        <p className="mono-label shrink-0 text-accent">{kicker}</p>
        {title && (
          <p id={labelId} className="min-w-0 truncate text-sm text-ink">
            {title}
          </p>
        )}
        {!title && (
          <p id={labelId} className="sr-only">
            {kicker}
          </p>
        )}
      </div>

      <div
        className="step-stage min-w-0 px-3 py-4"
        style={{ touchAction: 'pan-y' }}
        onPointerDown={onPointerDown}
        onPointerUp={onPointerUp}
      >
        {children}
      </div>

      <p aria-live="polite" aria-atomic="true" className="step-live min-h-10 px-4 pb-3 text-sm leading-snug text-ink">
        <span className="sr-only">
          Step {index + 1} of {count}.{' '}
        </span>
        {caption}
      </p>

      <div className="flex flex-wrap items-center gap-2 border-t border-line px-3 py-2">
        <button
          type="button"
          aria-label="Previous step"
          disabled={!ready || atStart}
          onClick={() => go(index - 1)}
          className="grid size-11 place-items-center rounded-md border border-line text-ink hover:border-line-strong disabled:cursor-not-allowed disabled:opacity-40"
        >
          <Chevron direction="left" />
        </button>
        <p className="num min-w-14 text-center text-xs text-ink-faint" aria-hidden="true">
          {ready ? `${index + 1} / ${count}` : ''}
        </p>
        <button
          type="button"
          aria-label="Next step"
          disabled={!ready || atEnd}
          onClick={() => go(index + 1)}
          className="grid size-11 place-items-center rounded-md border border-line text-ink hover:border-line-strong disabled:cursor-not-allowed disabled:opacity-40"
        >
          <Chevron direction="right" />
        </button>
        <button
          type="button"
          aria-label={playLabel}
          aria-pressed={playing}
          aria-disabled={reduced || !ready || count < 2}
          onClick={() => {
            if (reduced || !ready || count < 2) return;
            if (atEnd) setIndex(0);
            setPlaying((value) => !value);
          }}
          className={
            reduced
              ? 'ml-auto inline-flex h-11 items-center gap-2 rounded-md border border-line px-3 text-sm text-ink opacity-40'
              : 'ml-auto inline-flex h-11 items-center gap-2 rounded-md border border-line px-3 text-sm text-ink hover:border-line-strong'
          }
        >
          {playing ? <PauseIcon /> : <PlayIcon />}
          {playing ? 'Pause' : 'Play'}
        </button>
      </div>
    </figure>
  );
}

export function StepFrame({ caption, children }: { caption: string; children: ReactNode }) {
  return (
    <div data-step-frame data-caption={caption} className="step-frame">
      <div className="step-frame-body" aria-hidden="true">
        {children}
      </div>
      <p className="step-fallback mt-3 text-sm leading-snug text-ink">{caption}</p>
    </div>
  );
}

function Chevron({ direction }: { direction: 'left' | 'right' }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="size-4">
      <path
        d={direction === 'left' ? 'M14 6 L8 12 L14 18' : 'M10 6 L16 12 L10 18'}
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
      />
    </svg>
  );
}

function PlayIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="size-4">
      <path d="M8 5.5v13l10.5-6.5L8 5.5Z" fill="currentColor" />
    </svg>
  );
}

function PauseIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="size-4">
      <path d="M7 5h3.5v14H7zM13.5 5H17v14h-3.5z" fill="currentColor" />
    </svg>
  );
}
