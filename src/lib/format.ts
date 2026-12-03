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
  tone: 'coral' | 'violet' | 'muted';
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
    return { label: `${days}d left (${deadline})`, tone: 'coral', isOpen: true };
  }
  return { label: `${days}d left (${deadline})`, tone: 'violet', isOpen: true };
}

const DISCIPLINE_STYLES: Record<string, string> = {
  'Molecular Biology': 'bg-[#EEEDFE] text-[#26215C] border-[#D5D1FA]',
  'Genetics & Genomics': 'bg-[#EEEDFE] text-[#534AB7] border-[#AFA9EC]',
  Microbiology: 'bg-[#FEF3DF] text-[#26215C] border-[#F6D59A]',
  Neuroscience: 'bg-[#E9E7FD] text-[#26215C] border-[#C9C4F7]',
  Bioinformatics: 'bg-[#F4F2FF] text-[#534AB7] border-[#E4E1F5]',
  'Ecology & Evolution': 'bg-[#EEEDFE] text-[#1C1838] border-[#E4E1F5]',
  Immunology: 'bg-[#FCECE6] text-[#26215C] border-[#F6BEA9]',
  'Cell Biology': 'bg-[#FEF3DF] text-[#1C1838] border-[#E4E1F5]',
  Biotechnology: 'bg-[#EEEDFE] text-[#26215C] border-[#AFA9EC]',
};

export function getDisciplineBadgeClass(discipline: string): string {
  return DISCIPLINE_STYLES[discipline] ?? 'bg-[#EEEDFE] text-[#26215C] border-[#E4E1F5]';
}
