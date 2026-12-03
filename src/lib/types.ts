export type EventFormat = 'In-person' | 'Hybrid' | 'Online';
export type EventType = 'Congress' | 'Conference' | 'Symposium' | 'Workshop' | 'Course';

export interface BioEvent {
  id: number;
  slug: string;
  title: string;
  organizer: string;
  description: string;
  discipline: string;
  event_type: EventType;
  format: EventFormat;
  country: string;
  city: string;
  venue: string | null;
  lat: number | null;
  lng: number | null;
  start_date: string;
  end_date: string;
  abstract_deadline: string | null;
  registration_deadline: string | null;
  website_url: string;
  source_name: string;
  source_url: string;
  content_hash: string;
  is_featured: number;
  last_checked_at: string;
  created_at: string;
  updated_at: string;
}

export interface MonitorSource {
  id: number;
  name: string;
  url: string;
  adapter: string;
  enabled: number;
  last_run_at: string | null;
  last_status: 'ok' | 'error' | 'pending';
  last_message: string | null;
  events_found: number;
}

export interface EventChange {
  id: number;
  event_id: number;
  event_title?: string;
  event_slug?: string;
  change_type: 'discovered' | 'deadline_updated' | 'date_changed' | 'details_updated';
  summary: string;
  detected_at: string;
}

export interface EventFilterParams {
  q?: string;
  country?: string;
  discipline?: string;
  format?: string;
  eventType?: string;
  dateFrom?: string;
  dateTo?: string;
  hasOpenDeadline?: boolean;
}
