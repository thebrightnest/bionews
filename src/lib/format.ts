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
  tone: 'terracotta' | 'sage' | 'muted';
  isOpen: boolean;
} {
  if (!deadline) {
    return { label: 'Not specified', tone: 'muted', isOpen: false };
  }
  const now = new Date();
  const today = Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate());
  const target = Date.parse(`${deadline}T00:00:00Z`);
  const days = Math.ceil((target - today) / (1000 * 60 * 60 * 24));

  if (days < 0) {
    return { label: `Closed (${deadline})`, tone: 'muted', isOpen: false };
  }
  if (days <= 21) {
    return { label: `${days}d left (${deadline})`, tone: 'terracotta', isOpen: true };
  }
  return { label: `${days}d left (${deadline})`, tone: 'sage', isOpen: true };
}

const DISCIPLINE_STYLES: Record<string, string> = {
  'Molecular Biology': 'bg-[#E6F0EB] text-[#1A2421] border-[#B7D4C5]',
  'Genetics & Genomics': 'bg-[#E6F0EB] text-[#1A2421] border-[#95D5B2]',
  Microbiology: 'bg-[#EEF2E6] text-[#1A2421] border-[#C5D1B2]',
  Neuroscience: 'bg-[#EBF1FE] text-[#1E3A8A] border-[#BFDBFE]',
  Bioinformatics: 'bg-[#E8F4F8] text-[#0F4C5C] border-[#B8D8E3]',
  'Ecology & Evolution': 'bg-[#E6F0EB] text-[#2D6A4F] border-[#B7D4C5]',
  Immunology: 'bg-[#FCEAE6] text-[#9A3412] border-[#E5A99C]',
  'Cell Biology': 'bg-[#EFECE3] text-[#1A2421] border-[#D6D1C4]',
  Biotechnology: 'bg-[#EEF0F7] text-[#1E293B] border-[#CBD5E1]',
};

export function getDisciplineBadgeClass(discipline: string): string {
  return DISCIPLINE_STYLES[discipline] ?? 'bg-[#EFECE3] text-[#1A2421] border-[#D6D1C4]';
}
