import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import type { BioEvent } from '../src/lib/types';
import {
  DEFAULT_TITLE,
  absoluteUrl,
  buildEventDescription,
  buildEventJsonLd,
  buildPageTitle,
  buildRobotsTxt,
  buildSitemapXml,
  clampDescription,
  resolveSiteUrl,
  serializeJsonLd,
} from '../src/lib/seo';

function makeEvent(overrides: Partial<BioEvent> = {}): BioEvent {
  return {
    id: 1,
    slug: 'embo-workshop-2026',
    title: 'EMBO Workshop on Ribosomes',
    organizer: 'EMBO',
    description: 'A workshop on translation.',
    discipline: 'Molecular Biology',
    event_type: 'Workshop',
    format: 'In-person',
    country: 'Germany',
    city: 'Heidelberg',
    venue: 'EMBL Advanced Training Centre',
    lat: 49.4,
    lng: 8.7,
    start_date: '2026-10-14',
    end_date: '2026-10-17',
    abstract_deadline: null,
    registration_deadline: null,
    website_url: 'https://www.embo.org/events/ribosomes',
    source_name: 'EMBO',
    source_url: 'https://www.embo.org/events',
    content_hash: 'x',
    is_featured: 0,
    last_checked_at: '2026-01-01T00:00:00Z',
    created_at: '2026-01-01T00:00:00Z',
    updated_at: '2026-02-03T10:00:00Z',
    ...overrides,
  };
}

describe('resolveSiteUrl', () => {
  it('prefers the configured site', () => {
    assert.equal(resolveSiteUrl('https://ribo.example/', new URL('http://localhost:4321/x')).href, 'https://ribo.example/');
  });

  it('falls back to the request origin', () => {
    assert.equal(resolveSiteUrl(undefined, new URL('http://localhost:4321/x?y=1')).href, 'http://localhost:4321/');
  });
});

describe('absoluteUrl', () => {
  it('resolves a path and strips query and hash', () => {
    assert.equal(absoluteUrl('/events/a?ref=x#top', new URL('https://ribo.example/')), 'https://ribo.example/events/a');
  });
});

describe('clampDescription', () => {
  it('collapses whitespace and leaves short text alone', () => {
    assert.equal(clampDescription('  a\n\n b  '), 'a b');
  });

  it('cuts long text on a word boundary with an ellipsis', () => {
    const out = clampDescription('word '.repeat(60));
    assert.ok(out.length <= 160);
    assert.ok(out.endsWith('word…'));
  });
});

describe('buildPageTitle', () => {
  it('uses the default title when none is given', () => {
    assert.equal(buildPageTitle(), DEFAULT_TITLE);
  });

  it('appends the site name once', () => {
    assert.equal(buildPageTitle('Monitor Status'), 'Monitor Status — Ribo Europe');
    assert.equal(buildPageTitle('Monitor — Ribo Europe'), 'Monitor — Ribo Europe');
  });
});

describe('buildEventDescription', () => {
  it('leads with type, place and dates', () => {
    assert.equal(
      buildEventDescription(makeEvent()),
      'Workshop in Heidelberg, Germany, 2026-10-14 to 2026-10-17. A workshop on translation.'
    );
  });
});

describe('buildEventJsonLd', () => {
  it('describes an in-person event with a geo-located place', () => {
    const ld = buildEventJsonLd(makeEvent(), 'https://ribo.example/events/a', 'https://ribo.example/og.png');
    assert.equal(ld['@type'], 'Event');
    assert.equal(ld.startDate, '2026-10-14');
    assert.equal(ld.eventAttendanceMode, 'https://schema.org/OfflineEventAttendanceMode');
    const location = ld.location as Record<string, unknown>;
    assert.equal(location['@type'], 'Place');
    assert.deepEqual(location.geo, { '@type': 'GeoCoordinates', latitude: 49.4, longitude: 8.7 });
  });

  it('uses a virtual location for online events', () => {
    const ld = buildEventJsonLd(makeEvent({ format: 'Online' }), 'u', 'i');
    assert.equal((ld.location as Record<string, unknown>)['@type'], 'VirtualLocation');
  });

  it('lists both locations for hybrid events and omits geo when unknown', () => {
    const ld = buildEventJsonLd(makeEvent({ format: 'Hybrid', lat: null, lng: null }), 'u', 'i');
    const locations = ld.location as Record<string, unknown>[];
    assert.deepEqual(locations.map((l) => l['@type']), ['Place', 'VirtualLocation']);
    assert.equal(locations[0].geo, undefined);
  });
});

describe('serializeJsonLd', () => {
  it('escapes characters that could close the script tag', () => {
    const out = serializeJsonLd({ name: '</script><b>&' });
    assert.ok(!out.includes('<'));
    assert.ok(!out.includes('>'));
    assert.deepEqual(JSON.parse(out), { name: '</script><b>&' });
  });
});

describe('buildSitemapXml', () => {
  it('escapes locations and shortens lastmod to a date', () => {
    const xml = buildSitemapXml([{ loc: 'https://ribo.example/a?b=1&c=2', lastmod: '2026-02-03T10:00:00Z' }]);
    assert.ok(xml.includes('<loc>https://ribo.example/a?b=1&amp;c=2</loc>'));
    assert.ok(xml.includes('<lastmod>2026-02-03</lastmod>'));
  });
});

describe('buildRobotsTxt', () => {
  it('points at the absolute sitemap and blocks the API', () => {
    const txt = buildRobotsTxt(new URL('https://ribo.example/'));
    assert.ok(txt.includes('Disallow: /api/'));
    assert.ok(txt.includes('Sitemap: https://ribo.example/sitemap.xml'));
  });
});
