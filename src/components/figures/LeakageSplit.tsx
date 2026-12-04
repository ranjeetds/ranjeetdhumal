/**
 * Two ways to fit a scaler. The scores are the guide's, not a new measurement.
 */
import StepPlayer, { StepFrame } from './StepPlayer';

function Pills({ count, tone }: { count: number; tone: 'train' | 'test' | 'held' }) {
  const toneClass =
    tone === 'train'
      ? 'border-accent bg-accent/15'
      : tone === 'test'
        ? 'border-danger bg-danger/15'
        : 'border-line bg-surface';
  return (
    <span className="flex gap-1">
      {Array.from({ length: count }, (_, index) => (
        <span key={index} className={`size-4 rounded-sm border ${toneClass}`} />
      ))}
    </span>
  );
}

function Board({ leak, score }: { leak: boolean; score: string }) {
  return (
    <div className="grid gap-4">
      <div className="grid gap-2">
        <div className="flex items-center gap-3">
          <span className="w-12 text-xs text-ink-muted">Train</span>
          <Pills count={5} tone="train" />
        </div>
        <div className="flex items-center gap-3">
          <span className="w-12 text-xs text-ink-muted">Test</span>
          <Pills count={3} tone={leak ? 'test' : 'held'} />
        </div>
      </div>
      <div className="grid gap-2 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-end">
        <div className="rounded-md border border-line px-3 py-3">
          <p className="mono-label text-ink-faint">Scaler</p>
          <p className={leak ? 'mt-1 text-sm text-danger' : 'mt-1 text-sm text-ok'}>
            {leak ? 'Fit on train and test' : 'Fit on train only'}
          </p>
          <p className="mt-1 text-xs text-ink-faint">{leak ? 'Test rows flow into the fit' : 'No flow from the test'}</p>
        </div>
        <div className="px-1">
          <p className="font-serif text-3xl tracking-tight text-ink">{score}</p>
          <p className="text-xs text-ink-faint">from the guide's run</p>
        </div>
      </div>
    </div>
  );
}

export default function LeakageSplit() {
  return (
    <StepPlayer id="leakage-split" kicker="Split" title="Where the scaler is fit">
      <StepFrame caption="The scaler is fit on every row, so the test leaks into the score.">
        <Board leak score="0.845" />
      </StepFrame>
      <StepFrame caption="The fit stays on the training rows. The test does not flow back.">
        <Board leak={false} score="0.495" />
      </StepFrame>
    </StepPlayer>
  );
}
