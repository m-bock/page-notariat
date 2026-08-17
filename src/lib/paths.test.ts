import { afterEach, describe, expect, it, vi } from 'vitest';

import { toSitePath, withBase } from './paths';

afterEach(() => {
  vi.unstubAllEnvs();
});

describe('withBase', () => {
  it('returns the base for the site root', () => {
    vi.stubEnv('BASE_URL', '/page-notariat/');
    expect(withBase('/')).toBe('/page-notariat/');
    expect(withBase('')).toBe('/page-notariat/');
    expect(withBase()).toBe('/page-notariat/');
  });

  it('joins absolute and relative paths without doubling slashes', () => {
    vi.stubEnv('BASE_URL', '/page-notariat/');
    expect(withBase('/kontakt')).toBe('/page-notariat/kontakt');
    expect(withBase('kontakt')).toBe('/page-notariat/kontakt');
    expect(withBase('/images/logo/wappen.svg')).toBe('/page-notariat/images/logo/wappen.svg');
  });

  it('normalizes a base without a trailing slash', () => {
    vi.stubEnv('BASE_URL', '/page-notariat');
    expect(withBase('/')).toBe('/page-notariat/');
    expect(withBase('/kontakt')).toBe('/page-notariat/kontakt');
  });

  it('works when the site is served from the domain root', () => {
    vi.stubEnv('BASE_URL', '/');
    expect(withBase('/')).toBe('/');
    expect(withBase('/kontakt')).toBe('/kontakt');
  });

  it('falls back to the root when the base is empty', () => {
    vi.stubEnv('BASE_URL', '');
    expect(withBase('/kontakt')).toBe('/kontakt');
  });

  it('keeps fragments and query strings attached to the path', () => {
    vi.stubEnv('BASE_URL', '/page-notariat/');
    expect(withBase('/leistungen#erbrecht')).toBe('/page-notariat/leistungen#erbrecht');
  });
});

describe('toSitePath', () => {
  it('strips the base prefix', () => {
    vi.stubEnv('BASE_URL', '/page-notariat/');
    expect(toSitePath('/page-notariat/kontakt')).toBe('/kontakt');
    expect(toSitePath('/page-notariat')).toBe('/');
    expect(toSitePath('/page-notariat/')).toBe('/');
  });

  it('removes trailing slashes', () => {
    vi.stubEnv('BASE_URL', '/page-notariat/');
    expect(toSitePath('/page-notariat/kontakt/')).toBe('/kontakt');
  });

  it('maps the root to "/"', () => {
    vi.stubEnv('BASE_URL', '/');
    expect(toSitePath('/')).toBe('/');
    expect(toSitePath('')).toBe('/');
  });

  it('leaves paths untouched when they are not below the base', () => {
    vi.stubEnv('BASE_URL', '/page-notariat/');
    expect(toSitePath('/kontakt')).toBe('/kontakt');
  });

  it('keeps nested paths below the base', () => {
    vi.stubEnv('BASE_URL', '/page-notariat/');
    expect(toSitePath('/page-notariat/leistungen/immobilien')).toBe('/leistungen/immobilien');
  });
});
