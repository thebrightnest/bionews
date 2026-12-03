import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { formatDateRange, getDeadlineStatus, getDisciplineBadgeClass } from '../src/lib/format';

describe('formatDateRange', () => {
  it('formats a single-day event', () => {
    assert.equal(formatDateRange('2026-07-04', '2026-07-04'), '4 Jul 2026');
  });

  it('formats a same-month range', () => {
    assert.equal(formatDateRange('2026-10-14', '2026-10-17'), '14–17 Oct 2026');
  });

  it('formats a cross-month range', () => {
    assert.equal(formatDateRange('2026-06-29', '2026-07-02'), '29 Jun – 2 Jul 2026');
  });
});

describe('getDeadlineStatus', () => {
  it('returns muted when deadline is null', () => {
    const res = getDeadlineStatus(null);
    assert.equal(res.isOpen, false);
    assert.equal(res.tone, 'muted');
  });

  it('returns muted for past deadlines', () => {
    const res = getDeadlineStatus('2020-01-01');
    assert.equal(res.isOpen, false);
    assert.equal(res.tone, 'muted');
  });

  it('returns violet for far-future deadlines', () => {
    const res = getDeadlineStatus('2099-12-31');
    assert.equal(res.isOpen, true);
    assert.equal(res.tone, 'violet');
  });
});

describe('getDisciplineBadgeClass', () => {
  it('returns documented style for known disciplines', () => {
    const cls = getDisciplineBadgeClass('Molecular Biology');
    assert.match(cls, /#EEEDFE/);
  });

  it('falls back cleanly for unknown disciplines', () => {
    const cls = getDisciplineBadgeClass('Astrobiology');
    assert.match(cls, /#EEEDFE/);
  });
});
