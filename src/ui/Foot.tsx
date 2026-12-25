import { DEVELOPER } from '../config/developer';
import site from '../config/site.config.json';

const o = site.organisation;
/** Who made it and who stands behind it: quietly, on the first page's foot and the About page, nowhere else. */
export const Credit = () => (
  <>
    <p>
      Developer:{' '}
      <a href={DEVELOPER.url} target="_blank" rel="noreferrer noopener">
        {DEVELOPER.name}
      </a>
    </p>
    {o.name && (
      <p>
        Powered by{' '}
        {o.website ? (
          <a href={o.website} target="_blank" rel="noreferrer noopener">
            {o.name}
          </a>
        ) : (
          o.name
        )}
      </p>
    )}
  </>
);
