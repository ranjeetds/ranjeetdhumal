/**
 * A designed attention figure. Four tokens. The heatmap fills one query row
 * at a time, then one row is shown as raw scores and after softmax.
 * The weights are chosen so each finished row sums to 1. This is not a
 * measured run from a trained model.
 */
import StepPlayer, { StepFrame } from './StepPlayer';

const TOKENS = ['the', 'model', 'reads', 'context'] as const;

/** Finished attention rows. Each sums to 1. */
const WEIGHTS: readonly (readonly number[])[] = [
  [0.7, 0.14, 0.1, 0.06],
  [0.28, 0.52, 0.12, 0.08],
  [0.12, 0.2, 0.59, 0.09],
  [0.18, 0.24, 0.3, 0.28],
];

/** Raw scores for the "reads" row. They sum to 4.2, not 1. */
const RAW = [0.6, 1.1, 2.2, 0.3] as const;

interface Frame {
  caption: string;
  revealed: number;
  mode: 'weights' | 'raw' | 'softmax';
}

const FRAMES: readonly Frame[] = [
  { caption: 'Four tokens. Each row is one query.', revealed: 0, mode: 'weights' },
  { caption: '“the” attends mostly to itself.', revealed: 1, mode: 'weights' },
  { caption: '“model” looks back at “the”.', revealed: 2, mode: 'weights' },
  { caption: '“reads” keeps most of its weight on itself.', revealed: 3, mode: 'weights' },
  { caption: '“context” spreads weight across the sentence.', revealed: 4, mode: 'weights' },
  { caption: 'Raw scores for “reads” sum to 4.2, not 1.', revealed: 4, mode: 'raw' },
  { caption: 'Softmax turns that row into probabilities that sum to 1.', revealed: 4, mode: 'softmax' },
];

function mix(value: number, max: number): string {
  const share = Math.round((Math.max(0, value) / max) * 82);
  return `color-mix(in oklab, var(--accent) ${share}%, var(--surface))`;
}

function Matrix({ frame }: { frame: Frame }) {
  return (
    <div className="grid min-w-0 gap-1" style={{ gridTemplateColumns: '4.25rem repeat(4, minmax(0, 1fr))' }}>
      <span />
      {TOKENS.map((token) => (
        <span key={token} className="truncate text-center text-xs text-ink-muted">
          {token}
        </span>
      ))}
      {TOKENS.map((token, row) => (
        <Row key={token} token={token} row={row} frame={frame} />
      ))}
    </div>
  );
}

function Row({ token, row, frame }: { token: string; row: number; frame: Frame }) {
  const show = row < frame.revealed;
  const emphasis = frame.mode !== 'weights' && row === 2;
  return (
    <>
      <span className={emphasis ? 'self-center text-xs text-accent' : 'self-center text-xs text-ink-muted'}>{token}</span>
      {TOKENS.map((column, col) => {
        const raw = frame.mode === 'raw' && row === 2;
        const value = raw ? RAW[col] : WEIGHTS[row]?.[col];
        const visible = show && value !== undefined && (frame.mode === 'weights' || row === 2 || frame.mode === 'softmax');
        const faded = frame.mode !== 'weights' && row !== 2;
        const max = raw ? 2.2 : 1;
        return (
          <span
            key={column}
            className="num grid h-9 place-items-center rounded-sm border border-line text-[0.7rem] text-ink"
            style={{
              backgroundColor: visible && value !== undefined ? mix(value, max) : 'transparent',
              opacity: faded && show ? 0.35 : 1,
            }}
          >
            {visible && value !== undefined ? value.toFixed(2) : ''}
          </span>
        );
      })}
    </>
  );
}

export default function AttentionFill() {
  return (
    <StepPlayer id="attention-fill" kicker="Designed example" title="Attention fills one row at a time">
      {FRAMES.map((frame) => (
        <StepFrame key={frame.caption} caption={frame.caption}>
          <Matrix frame={frame} />
          {frame.mode === 'raw' && <p className="num mt-3 text-xs text-ink-faint">sum 4.20</p>}
          {frame.mode === 'softmax' && <p className="num mt-3 text-xs text-accent">sum 1.00</p>}
        </StepFrame>
      ))}
    </StepPlayer>
  );
}
