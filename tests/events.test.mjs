import test from 'node:test';
import assert from 'node:assert/strict';
import { getAcademicYear } from '../src/app/(withnav)/activity/events/eventsData.js';

test('Events: getAcademicYear', async (t) => {
    await t.test('maps 2025-2026 association events to 2025-26', () => {
        assert.equal(getAcademicYear('July 30, 2026'), '2025-26');
        assert.equal(getAcademicYear('September 09, 2026'), '2025-26');
        assert.equal(getAcademicYear('March 17, 2026'), '2025-26');
    });

    await t.test('follows KTU June-May cycle from 2027 onwards', () => {
        assert.equal(getAcademicYear('May 15, 2027'), '2026-27');
        assert.equal(getAcademicYear('June 01, 2027'), '2027-28');
    });

    await t.test('defaults invalid or empty dates to 2025-26', () => {
        assert.equal(getAcademicYear(''), '2025-26');
        assert.equal(getAcademicYear('not-a-date'), '2025-26');
    });
});
