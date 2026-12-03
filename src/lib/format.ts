export function formatDateRange(start: string, end: string): string {
  const s = new Date(`${start}T00:00:00Z`);
  const e = new Date(`${end}T00:00:00Z`);
  if (Number.isNaN(s.getTime())) return start;

  const sameDay = start === end;
  const sameMonth = s.getUTCFullYear() === e.getUTCFullYear() && s.getUTCMonth() === e.getUTCMonth();

  const monthShort = (d: Date) => d.toLocaleDateString('en-GB', { month: 'short', timeZone: 'UTC' });

  if (sameDay) {
    return `${s.getUTCDate()} ${monthShort(s)} ${s.getUTCFullYear()}`;
  }
  if (sameMonth) {
    return `${s.getUTCDate()}–${e.getUTCDate()} ${monthShort(s)} ${s.getUTCFullYear()}`;
  }
  return `${s.getUTCDate()} ${monthShort(s)} – ${e.getUTCDate()} ${monthShort(e)} ${e.getUTCFullYear()}`;
}

export function getDeadlineStatus(deadline: string | null): {
  label: string;
  tone: 'emerald' | 'amber' | 'slate';
  isOpen: boolean;
} {
  if (!deadline) {
    return { label: 'Not specified', tone: 'slate', isOpen: false };
  }
  const now = new Date();
  const today = Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate());
  const target = Date.parse(`${deadline}T00:00:00Z`);
  const days = Math.ceil((target - today) / (1000 * 60 * 60 * 24));

  if (days < 0) {
    return { label: `Closed (${deadline})`, tone: 'slate', isOpen: false };
  }
  if (days <= 21) {
    return { label: `${days}d left (${deadline})`, tone: 'amber', isOpen: true };
  }
  return { label: `${days}d left (${deadline})`, tone: 'emerald', isOpen: true };
}

const DISCIPLINE_STYLES: Record<string, string> = {
  'Molecular Biology': 'bg-emerald-50 text-emerald-800 border-emerald-200',
  'Genetics & Genomics': 'bg-teal-50 text-teal-800 border-teal-200',
  Microbiology: 'bg-lime-50 text-lime-800 border-lime-200',
  Neuroscience: 'bg-indigo-50 text-indigo-800 border-indigo-200',
  Bioinformatics: 'bg-sky-50 text-sky-800 border-sky-200',
  'Ecology & Evolution': 'bg-green-50 text-green-800 border-green-200',
  Immunology: 'bg-rose-50 text-rose-800 border-rose-200',
  'Cell Biology': 'bg-amber-50 text-amber-800 border-amber-200',
  Biotechnology: 'bg-violet-50 text-violet-800 border-violet-200',
};

export function getDisciplineBadgeClass(discipline: string): string {
  return DISCIPLINE_STYLES[discipline] ?? 'bg-slate-100 text-slate-700 border-slate-200';
}
