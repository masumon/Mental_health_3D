import { describe, expect, it } from 'vitest';
import { DEVELOPER } from '../../src/config/developer';
import site from '../../src/config/site.config.json';

describe('credit and business details', () => {
  it('keeps the developer credit in code, unchanged', () => {
    expect(DEVELOPER).toEqual({ name: 'MUMAIN AHMED', handle: 'masumon', url: 'https://github.com/masumon' });
    expect(Object.isFrozen(DEVELOPER)).toBe(true);
  });
  it('keeps business details in the configuration file', () => {
    expect(Object.keys(site.organisation)).toEqual(['name', 'website', 'email', 'phone', 'address']);
    expect(site.organisation.name).toBe('ABO ENTERPRISE');
    expect(site.organisation.website).toBe('https://www.aboenterprise.com');
  });
});
