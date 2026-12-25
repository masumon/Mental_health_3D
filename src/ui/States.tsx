import { Component, type ReactNode } from 'react';
import { Icon, Pic } from './icons';

/** Something is on its way: soft ground in the size of what comes, so that nothing jumps when it is there. */
export const Coming = ({ rows = 0, what = 'আসছে…' }: { rows?: number; what?: string }) => (
  <div className="coming" role="status">
    <p className={rows ? 'sr' : 'fine'}>{what}</p>
    {Array.from({ length: rows }, (_, i) => (
      <i key={i} />
    ))}
  </div>
);

/** Something did not come. What happened in one line, nobody's fault, and two ways on. */
export const Missing = ({ what = 'এই অংশটা আসেনি', again }: { what?: string; again: () => void }) => (
  <div className="missing" role="alert">
    <b>{what}</b>
    <p>ইন্টারনেট এলে আবার চেষ্টা করুন। তাড়া নেই।</p>
    <p className="pairs">
      <button className="btn quiet" onClick={again}>
        <Icon name="replay" />
        আবার চেষ্টা
      </button>
      <a className="btn quiet" href="#/calm">
        <Pic name="lily" />
        একটু শান্ত হই
      </a>
    </p>
  </div>
);

/** If a part of the app breaks or does not come, the bars, the help button and the way back stay. A new page starts it afresh (the key is the address). */
export class Safe extends Component<{ children: ReactNode; page?: boolean }, { broken: boolean }> {
  state = { broken: false };
  static getDerivedStateFromError = () => ({ broken: true });
  render() {
    if (!this.state.broken) return this.props.children;
    // A piece that failed to come once is not asked for again by the browser, so the whole page is.
    const box = <Missing what={this.props.page ? 'এই পাতাটা খোলা গেল না' : undefined} again={() => window.location.reload()} />;
    return this.props.page ? (
      <main className="page" tabIndex={-1}>
        {box}
      </main>
    ) : (
      box
    );
  }
}
