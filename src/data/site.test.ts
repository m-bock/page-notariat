import { existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

import { describe, expect, it } from 'vitest';

import { nav, notary, questionnaires, serviceTeasers, site, team } from './site';

const publicDir = fileURLToPath(new URL('../../public/', import.meta.url));

const inPublicDir = (assetPath: string) => existsSync(publicDir + assetPath.replace(/^\//, ''));

describe('site', () => {
  it('exposes contact data consistently', () => {
    expect(site.email).toMatch(/^[^@\s]+@[^@\s]+\.[a-z]{2,}$/);
    // The displayed number keeps the German trunk prefix "(0)", the dial link drops it.
    expect(site.phoneHref).toBe(`tel:${site.phone.replace('(0)', '').replace(/[^+\d]/g, '')}`);
    expect(site.fax).toMatch(/^\+49/);
    expect(site.address.full).toBe(
      `${site.address.street}, ${site.address.zip} ${site.address.city}`,
    );
    expect(site.address.zip).toMatch(/^\d{5}$/);
  });

  it('has non-empty text used in page metadata', () => {
    for (const value of [site.name, site.title, site.description, site.tagline, site.heroLead]) {
      expect(value.trim()).not.toBe('');
    }
    expect(site.title).toContain(site.name.replace('Notarin ', ''));
  });

  it('has a valid VAT id and map url', () => {
    expect(site.vatId).toMatch(/^DE\d{9}$/);
    expect(() => new URL(site.mapUrl)).not.toThrow();
  });
});

describe('nav', () => {
  it('links to site-relative paths only', () => {
    for (const item of nav) {
      expect(item.href.startsWith('/')).toBe(true);
      expect(item.href.endsWith('/')).toBe(item.href === '/');
      expect(item.label.trim()).not.toBe('');
    }
  });

  it('starts at home and has unique hrefs', () => {
    expect(nav[0]?.href).toBe('/');
    const hrefs = nav.map((item) => item.href);
    expect(new Set(hrefs).size).toBe(hrefs.length);
  });

  it('points at existing pages', () => {
    const pagesDir = fileURLToPath(new URL('../pages/', import.meta.url));
    for (const item of nav) {
      const page = item.href === '/' ? 'index' : item.href.slice(1);
      expect(existsSync(`${pagesDir}${page}.astro`), item.href).toBe(true);
    }
  });
});

describe('serviceTeasers', () => {
  it('has unique, anchor-safe ids', () => {
    const ids = serviceTeasers.map((service) => service.id);
    expect(new Set(ids).size).toBe(ids.length);
    for (const id of ids) {
      expect(id).toMatch(/^[a-z0-9-]+$/);
    }
  });

  it('has titles, subtitles and at least one item each', () => {
    for (const service of serviceTeasers) {
      expect(service.title.trim()).not.toBe('');
      expect(service.subtitle.trim()).not.toBe('');
      expect(service.items.length).toBeGreaterThan(0);
      expect(service.items.every((item) => item.trim() !== '')).toBe(true);
    }
  });

  it('references icons as site-relative svg assets that exist', () => {
    for (const service of serviceTeasers) {
      expect(service.icon).toMatch(/^\/images\/services\/[a-z0-9-]+\.svg$/);
      expect(inPublicDir(service.icon), service.icon).toBe(true);
    }
  });
});

describe('questionnaires', () => {
  it('has unique ids and points at pdf files', () => {
    const ids = questionnaires.map((entry) => entry.id);
    expect(new Set(ids).size).toBe(ids.length);
    for (const entry of questionnaires) {
      expect(entry.href).toMatch(/^\/files\/[a-z0-9-]+\.pdf$/);
      expect(inPublicDir(entry.href), entry.href).toBe(true);
      expect(entry.label.trim()).not.toBe('');
    }
  });

  it('groups every entry under an existing service section', () => {
    const sections = new Set(serviceTeasers.map((service) => service.id));
    for (const entry of questionnaires) {
      expect(sections).toContain(entry.section);
    }
  });
});

describe('team', () => {
  it('describes the notary with a bio', () => {
    expect(notary.name.trim()).not.toBe('');
    expect(notary.role).toBe('Notarin');
    expect(notary.photo).toMatch(/^\/images\/team\/[a-z0-9-]+\.(jpg|jpeg|png|webp)$/);
    expect(inPublicDir(notary.photo), notary.photo).toBe(true);
    expect(notary.bio.length).toBeGreaterThan(0);
    expect(notary.bio.every((line) => line.trim() !== '')).toBe(true);
  });

  it('has complete member entries with unique photos', () => {
    for (const member of team) {
      expect(member.name.trim()).not.toBe('');
      expect(member.role.trim()).not.toBe('');
      expect(member.photo).toMatch(/^\/images\/team\/[a-z0-9-]+\.(jpg|jpeg|png|webp)$/);
      expect(inPublicDir(member.photo), member.photo).toBe(true);
      if (member.phone !== undefined) {
        expect(member.phone.trim()).not.toBe('');
      }
    }
    const photos = team.map((member) => member.photo);
    expect(new Set(photos).size).toBe(photos.length);
  });

  it('does not list the notary twice', () => {
    expect(team.map((member) => member.name)).not.toContain(notary.name);
  });
});
