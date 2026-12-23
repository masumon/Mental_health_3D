import { DEVELOPER } from '../config/developer';

export const Foot = () => (
  <footer className="foot">
    <p><a href="#/sources">সূত্র ও প্রমাণ</a><a href="#/about">পরিচিতি ও লাইসেন্স</a></p>
    <p>নির্মাতা: <a href={DEVELOPER.url} target="_blank" rel="noreferrer noopener">{DEVELOPER.name} (@{DEVELOPER.handle})</a></p>
  </footer>
);
