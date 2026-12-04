/**
 * One tool-call loop, then a call the allow-list refuses.
 * Designed, not a trace from a deployed assistant.
 */
import StepPlayer, { StepFrame } from './StepPlayer';

const STAGES = ['Propose', 'Parse', 'Check', 'Act', 'Observation'] as const;
const WAITING = '—';

interface Frame {
  caption: string;
  active: number;
  lines: readonly string[];
  fail?: boolean;
}

const FRAMES: readonly Frame[] = [
  {
    caption: 'The model proposes a call. Nothing has run.',
    active: 0,
    lines: ['lookup(id="14")', WAITING, WAITING, WAITING, WAITING],
  },
  {
    caption: 'Parse splits it into a name and arguments.',
    active: 1,
    lines: ['lookup(id="14")', 'lookup · id = "14"', WAITING, WAITING, WAITING],
  },
  {
    caption: 'The schema and the allow-list both accept it.',
    active: 2,
    lines: ['lookup(id="14")', 'lookup · id = "14"', 'id is a string · lookup is allowed', WAITING, WAITING],
  },
  {
    caption: 'Execute runs outside the model.',
    active: 3,
    lines: ['lookup(id="14")', 'lookup · id = "14"', 'allowed', 'ran lookup', WAITING],
  },
  {
    caption: 'The result is appended to the next observation.',
    active: 4,
    lines: ['lookup(id="14")', 'lookup · id = "14"', 'allowed', 'ran lookup', 'no such account'],
  },
  {
    caption: 'A second proposal asks to send.',
    active: 0,
    lines: ['send(to, body)', WAITING, WAITING, WAITING, WAITING],
  },
  {
    caption: 'Validation fails, so the call is refused.',
    active: 2,
    fail: true,
    lines: ['send(to, body)', 'send · to, body', 'send is not on the allow-list', 'refused', WAITING],
  },
  {
    caption: 'The refusal is appended, and nothing was sent.',
    active: 4,
    fail: true,
    lines: ['send(to, body)', 'send · to, body', 'not allowed', 'refused', 'refused: send is not allowed'],
  },
];

function danger(fail: boolean | undefined, index: number, line: string): boolean {
  if (!fail || line === WAITING) return false;
  return index === 2 || index === 3 || line.startsWith('refused');
}

export default function ToolLoop() {
  return (
    <StepPlayer id="tool-loop" kicker="Designed example" title="A call is checked before it runs">
      {FRAMES.map((frame) => (
        <StepFrame key={frame.caption} caption={frame.caption}>
          <ol className="grid gap-1.5">
            {STAGES.map((stage, index) => {
              const line = frame.lines[index] ?? WAITING;
              const on = index === frame.active;
              const bad = danger(frame.fail, index, line);
              return (
                <li
                  key={stage}
                  className={
                    on
                      ? 'grid grid-cols-[6.5rem_minmax(0,1fr)] items-baseline gap-3 rounded-md border border-accent bg-raised px-3 py-2'
                      : 'grid grid-cols-[6.5rem_minmax(0,1fr)] items-baseline gap-3 rounded-md border border-line px-3 py-2'
                  }
                >
                  <span className="mono-label text-ink-faint">{stage}</span>
                  <span className={bad ? 'min-w-0 text-sm text-danger' : 'min-w-0 text-sm text-ink'}>{line}</span>
                </li>
              );
            })}
          </ol>
        </StepFrame>
      ))}
    </StepPlayer>
  );
}
