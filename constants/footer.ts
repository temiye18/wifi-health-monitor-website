import type { ILinkGroup } from '@/interfaces';
import { LINKS } from './links';

export const FOOTER_GROUPS: readonly ILinkGroup[] = [
  {
    title: 'Product',
    links: [
      { label: 'Features', href: '#features' },
      { label: 'Forecasts', href: '#forecasts' },
      { label: 'Privacy', href: '#privacy' },
      { label: 'Download', href: '#download' },
    ],
  },
  {
    title: 'Help',
    links: [
      { label: 'Setup guide', href: '#setup' },
      { label: 'FAQ', href: '#faq' },
      { label: 'README', href: LINKS.readme },
      { label: 'Architecture', href: LINKS.architecture },
    ],
  },
  {
    title: 'Project',
    links: [
      { label: 'Source code', href: LINKS.repo },
      { label: 'Report a bug', href: LINKS.issues },
      { label: 'All releases', href: LINKS.releases },
    ],
  },
];
