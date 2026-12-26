import { DEVELOPER } from '../config/developer';
import site from '../config/site.config.json';

const o = site.organisation;
/** Who made it and who stands behind it: quietly, on the first page's foot and the About page, nowhere else. */
export const Credit = () => (
  <p className="credit">
    <span>
      Developer:{' '}
      <a href={DEVELOPER.url} target="_blank" rel="noreferrer noopener">
        {DEVELOPER.name}
      </a>
    </span>
    {o.name && (
      <span>
        Powered by{' '}
        {o.website ? (
          <a href={o.website} target="_blank" rel="noreferrer noopener">
            {o.name}
          </a>
        ) : (
          o.name
        )}
      </span>
    )}
  </p>
);
