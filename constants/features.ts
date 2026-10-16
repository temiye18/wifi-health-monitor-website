import type { IFeature } from '@/interfaces';
import { HISTORY_CROP, MONITORING_CROP, PREDICTIONS_CROP, SPEED_CROP } from './screens';

export const FEATURES: readonly IFeature[] = [
  {
    id: 'monitoring',
    title: 'Real-time monitoring',
    tagline: 'Never wonder about your WiFi status again.',
    points: [
      'Live signal strength tracking',
      'Upload and download speed monitoring',
      'One health score from 0 to 100',
      'Automatic updates every 30 seconds',
      'Network details: SSID, band, channel, security',
    ],
    span: 'wide',
    crop: MONITORING_CROP,
  },
  {
    id: 'forecasts',
    title: 'AI-powered predictions',
    tagline: 'Stop reacting. Start preventing.',
    points: [
      'Hybrid ML.NET and statistical engine',
      'Signal drop forecasts, 6 minutes ahead',
      'Slowdown and congestion warnings',
    ],
    span: 'narrow',
    crop: PREDICTIONS_CROP,
  },
  {
    id: 'speed',
    title: 'Speed testing',
    tagline: 'Know your real speeds, not advertised ones.',
    points: ['Ookla Speedtest CLI built in', 'Automatic hourly tests', 'Download, upload, latency and ISP'],
    span: 'third',
    crop: SPEED_CROP,
    isVisualFirst: true,
  },
  {
    id: 'history',
    title: 'Historical analytics',
    tagline: 'Turn data into decisions.',
    points: ['ISP throttling detection', 'Best download times, hour by hour', 'Stability score over 24 hours'],
    span: 'third',
    crop: HISTORY_CROP,
  },
  {
    id: 'devices',
    title: 'Device tracking',
    tagline: 'See who is on your network, always.',
    points: [
      'Automatic network device scanning',
      'Maker identification for 20+ brands',
      'New device alerts',
      'Device type detection',
      'Trust management for known devices',
    ],
    span: 'third',
  },
  {
    id: 'alerts',
    title: 'Smart alerts',
    tagline: 'Recommendations, not just raw data.',
    points: [
      'Weak signal warnings',
      '5 GHz upgrade tips',
      'Channel optimisation',
      'Security recommendations',
      'Predicted issue warnings',
    ],
    span: 'full',
  },
];
