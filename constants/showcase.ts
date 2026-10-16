import type { IShowcaseScreen } from '@/interfaces';
import { ANALYTICS_SCREEN, OVERVIEW_SCREEN, PREDICTIONS_SCREEN, SPEED_SCREEN } from './screens';

export const SHOWCASE_SCREENS: readonly IShowcaseScreen[] = [
  {
    id: 'screen-overview',
    label: 'Overview',
    title: 'Your whole network on one screen.',
    points: [
      'Current signal strength and connection speed',
      'Health score with colour-coded status',
      'Network details and security info',
      'Recent alerts and recommendations',
    ],
    screen: OVERVIEW_SCREEN,
  },
  {
    id: 'screen-speed',
    label: 'Speed test',
    title: 'Real speeds, measured by Ookla.',
    points: [
      'Download, upload and ping in one run',
      'Runs every hour, or when you click',
      'Your ISP and test server in every result',
    ],
    screen: SPEED_SCREEN,
  },
  {
    id: 'screen-analytics',
    label: 'Analytics',
    title: 'Proof, when your ISP slows you down.',
    points: [
      'ISP throttling detection with proof',
      'Best and worst hours for downloads',
      '24-hour network stability metrics',
    ],
    screen: ANALYTICS_SCREEN,
  },
  {
    id: 'screen-predictions',
    label: 'Predictions',
    title: 'A forecast for your connection.',
    points: [
      'Signal degradation forecasts',
      'Speed slowdown warnings',
      'Current engine and data collected',
      'Expected accuracy, stated up front',
    ],
    screen: PREDICTIONS_SCREEN,
  },
];
