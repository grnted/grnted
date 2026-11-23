// SPDX-License-Identifier: AGPL-3.0-only
// Copyright (c) 2026 Tyrannosaurx LLC. Granted (grnted.co): https://www.gnu.org/licenses/agpl-3.0.html
import { expect, it } from 'vitest';
import { buildReport } from '../../src/report/build.js';
import { paceNotes } from '../../src/report/pace.js';

it('ends each unchecked-stage note with a single period', () => {
  const assetNote = 'Some page assets could not be checked because their addresses could not be resolved.';
  const report = buildReport({
    site: 'https://example.org/', pages: [], documents: [], skipped: [],
    userAgent: 'test', startedAt: '', finishedAt: '',
  });
  expect(paceNotes({ ...report, notChecked: [
    { stage: 'Page assets', detail: assetNote },
    { stage: 'documents', detail: 'Document checks reached the time limit' },
  ] })).toEqual([assetNote, 'Document checks reached the time limit.']);
});
