// SPDX-License-Identifier: AGPL-3.0-only
// Copyright (c) 2026 Tyrannosaurx LLC. Granted (grnted.co): https://www.gnu.org/licenses/agpl-3.0.html
/** Normalize verdict copy when reading reports or events saved by older releases. */
export function headlineText<T>(headline: T): T | 'Accessibility Granted' | 'Accessibility Denied' {
  if (headline === 'Access Granted') return 'Accessibility Granted';
  if (headline === 'Access Denied') return 'Accessibility Denied';
  return headline;
}
