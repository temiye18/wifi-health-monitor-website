import type { IFact } from '@/interfaces';

export const RELEASE = {
  name: 'WiFi Health Monitor',
  version: '2.0.0',
  released: 'December 2025',
  platform: 'Windows 10/11 (64-bit)',
} as const;

export const HERO_FACTS: readonly string[] = ['100% free', 'No installation', 'Your data stays on your PC'];

export const DOWNLOAD_FACTS: readonly IFact[] = [
  { label: 'Version', value: `v${RELEASE.version}` },
  { label: 'Released', value: RELEASE.released },
  { label: 'Runs on', value: RELEASE.platform },
  { label: 'Source code', value: 'Open on GitHub' },
  { label: 'Needs', value: 'A WiFi adapter' },
  { label: '.NET runtime', value: 'Bundled, nothing to install' },
];

export const DOWNLOAD_PROMISES: readonly string[] = [
  'Open source',
  'Privacy-first',
  'Actively maintained',
  'Free forever',
];
