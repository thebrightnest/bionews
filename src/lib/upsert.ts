import crypto from 'node:crypto';
import { getDb } from '../db/index';
import { lookupEuropeanCity } from './geo';
import type { EventFormat, EventType } from './types';

export interface IncomingEvent {
  title: string;
  organizer: string;
  description: string;
  discipline: string;
  event_type: EventType;
  format: EventFormat;
  country: string;
  city: string;
  venue?: string | null;
  lat?: number | null;
  lng?: number | null;
  start_date: string;
  end_date: string;
  abstract_deadline?: string | null;
  registration_deadline?: string | null;
  website_url: string;
  source_name: string;
  source_url: string;
  is_featured?: number;
}

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 80);
}

export function computeContentHash(ev: IncomingEvent): string {
  const payload = JSON.stringify({
    title: ev.title,
    start_date: ev.start_date,
    end_date: ev.end_date,
    abstract_deadline: ev.abstract_deadline ?? null,
    registration_deadline: ev.registration_deadline ?? null,
    city: ev.city,
    country: ev.country,
    format: ev.format,
  });
  return crypto.createHash('sha256').update(payload).digest('hex').slice(0, 16);
}

export function upsertEvent(ev: IncomingEvent): { action: 'inserted' | 'updated' | 'unchanged'; id: number } {
  const db = getDb();
  const now = new Date().toISOString();

  // Auto-geocode if lat/lng missing
  let lat = ev.lat ?? null;
  let lng = ev.lng ?? null;
  let country = ev.country;
  let city = ev.city;
  if (lat === null || lng === null) {
    const geo = lookupEuropeanCity(`${ev.city} ${ev.country}`);
    if (geo) {
      lat = geo.lat;
      lng = geo.lng;
      if (!country) country = geo.country;
      if (!city) city = geo.city;
    }
  }

  const slug = slugify(`${ev.title}-${ev.start_date.slice(0, 4)}`);
  const hash = computeContentHash(ev);

  const existing = db
    .prepare('SELECT id, content_hash, start_date, end_date, abstract_deadline, registration_deadline FROM events WHERE slug = ?')
    .get(slug) as
    | {
        id: number;
        content_hash: string;
        start_date: string;
        end_date: string;
        abstract_deadline: string | null;
        registration_deadline: string | null;
      }
    | undefined;

  if (!existing) {
    const res = db
      .prepare(
        `INSERT INTO events (
          slug, title, organizer, description, discipline, event_type, format,
          country, city, venue, lat, lng, start_date, end_date,
          abstract_deadline, registration_deadline, website_url, source_name,
          source_url, content_hash, is_featured, last_checked_at, created_at, updated_at
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
      )
      .run(
        slug,
        ev.title,
        ev.organizer,
        ev.description,
        ev.discipline,
        ev.event_type,
        ev.format,
        country,
        city,
        ev.venue ?? null,
        lat,
        lng,
        ev.start_date,
        ev.end_date,
        ev.abstract_deadline ?? null,
        ev.registration_deadline ?? null,
        ev.website_url,
        ev.source_name,
        ev.source_url,
        hash,
        ev.is_featured ?? 0,
        now,
        now,
        now
      );

    const newId = Number(res.lastInsertRowid);
    db.prepare('INSERT INTO event_changes (event_id, change_type, summary, detected_at) VALUES (?, ?, ?, ?)').run(
      newId,
      'discovered',
      `Discovered via ${ev.source_name}`,
      now
    );

    return { action: 'inserted', id: newId };
  }

  if (existing.content_hash === hash) {
    db.prepare('UPDATE events SET last_checked_at = ? WHERE id = ?').run(now, existing.id);
    return { action: 'unchanged', id: existing.id };
  }

  const changes: string[] = [];
  let changeType: 'deadline_updated' | 'date_changed' | 'details_updated' = 'details_updated';

  if (existing.start_date !== ev.start_date || existing.end_date !== ev.end_date) {
    changeType = 'date_changed';
    changes.push(`Dates updated to ${ev.start_date} – ${ev.end_date}`);
  }
  if (
    (ev.abstract_deadline && existing.abstract_deadline !== ev.abstract_deadline) ||
    (ev.registration_deadline && existing.registration_deadline !== ev.registration_deadline)
  ) {
    changeType = 'deadline_updated';
    changes.push('Submission/registration deadline updated');
  }

  db.prepare(
    `UPDATE events SET
      title = ?, organizer = ?, description = ?, discipline = ?, event_type = ?,
      format = ?, country = ?, city = ?, venue = ?, lat = ?, lng = ?,
      start_date = ?, end_date = ?, abstract_deadline = ?, registration_deadline = ?,
      website_url = ?, source_name = ?, source_url = ?, content_hash = ?,
      last_checked_at = ?, updated_at = ?
     WHERE id = ?`
  ).run(
    ev.title,
    ev.organizer,
    ev.description,
    ev.discipline,
    ev.event_type,
    ev.format,
    country,
    city,
    ev.venue ?? null,
    lat,
    lng,
    ev.start_date,
    ev.end_date,
    ev.abstract_deadline ?? null,
    ev.registration_deadline ?? null,
    ev.website_url,
    ev.source_name,
    ev.source_url,
    hash,
    now,
    now,
    existing.id
  );

  db.prepare('INSERT INTO event_changes (event_id, change_type, summary, detected_at) VALUES (?, ?, ?, ?)').run(
    existing.id,
    changeType,
    changes.length > 0 ? changes.join('; ') : `Updated metadata from ${ev.source_name}`,
    now
  );

  return { action: 'updated', id: existing.id };
}
