import { Icon } from './icons';
import { bn } from './settings';

/** Where one is among the steps. Only a mark: the way on is the button under it. */
export const Dots = ({ i, n }: { i: number; n: number }) => (
  <ol className="dots" aria-label={`ধাপ ${bn(i + 1)}, মোট ${bn(n)}`}>
    {Array.from({ length: n }, (_, k) => (
      <li key={k} aria-current={k === i ? 'step' : undefined} />
    ))}
  </ol>
);

/** On and back, the same on the calm page and in a practice. `own`: the step has a main button of its own, so the way on is the second. */
export const Moves = ({ i, own, to }: { i: number; own: boolean; to: (n: number) => void }) => (
  /* The first step has one button only: there is nothing to go back to. */
  <div className={i ? 'pair' : 'pair one'}>
    {i > 0 && (
      <button className="btn bare" onClick={() => to(i - 1)}>
        আগেরটা
      </button>
    )}
    <button className={own ? 'btn quiet' : 'btn'} onClick={() => to(i + 1)}>
      পরেরটা <Icon name="next" fill />
    </button>
  </div>
);
