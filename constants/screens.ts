import type { IScreen, IScreenCrop } from '@/interfaces';

export const OVERVIEW_SCREEN: IScreen = {
  src: '/overview.png',
  alt: 'The WiFi Health Monitor Overview screen: signal 94%, WiFi link 1201 Mbps, health score 98 out of 100, internet speed 21.5 Mbps, network details and recent alerts.',
  width: 1911,
  height: 1125,
  focus: 'top',
};

export const SPEED_SCREEN: IScreen = {
  src: '/speedtest.png',
  alt: 'A finished speed test: 25.8 Mbps download, 23.1 Mbps upload and 203.3 ms ping.',
  width: 1919,
  height: 1140,
  focus: 'top',
};

export const ANALYTICS_SCREEN: IScreen = {
  src: '/analytics1.png',
  alt: 'The Analytics screen: average speed 23.3 Mbps, stability 99 out of 100, ISP performance analysis with no throttling detected.',
  width: 1919,
  height: 1199,
  focus: 'top',
};

export const PREDICTIONS_SCREEN: IScreen = {
  src: '/prediction_2.png',
  alt: 'The Predictions screen: statistical engine, 17 of 100 data points collected, expected accuracy 30 to 75%, and what the forecasts will cover.',
  width: 1919,
  height: 1199,
  focus: 'top',
};

export const PREDICTIONS_FIRST_SCREEN: IScreen = {
  src: '/prediction_1.png',
  alt: 'The Predictions screen: the AI prediction engine with its system status.',
  width: 1915,
  height: 1199,
  focus: 'top',
};

export const HERO_MOBILE_CROP: IScreenCrop = {
  screen: SPEED_SCREEN,
  alt: 'A finished speed test in WiFi Health Monitor: 25.8 Mbps download, 23.1 Mbps upload and 203.3 ms ping, tested against Airtel Networks in Nairobi.',
  x: 285,
  y: 130,
  width: 1350,
  height: 900,
};

export const MONITORING_CROP: IScreenCrop = {
  screen: OVERVIEW_SCREEN,
  alt: 'Health score 98 out of 100, Excellent, and internet speed 21.5 Mbps, from the Overview screen.',
  x: 1160,
  y: 180,
  width: 740,
  height: 290,
};

export const SPEED_CROP: IScreenCrop = {
  screen: SPEED_SCREEN,
  alt: 'Speed test gauges: download 25.8 Mbps and upload 23.1 Mbps.',
  x: 400,
  y: 392,
  width: 700,
  height: 360,
};

export const HISTORY_CROP: IScreenCrop = {
  screen: ANALYTICS_SCREEN,
  alt: 'Quality analysis: speed degradation 0.0%, Excellent; throttling detected: no.',
  x: 1140,
  y: 565,
  width: 450,
  height: 215,
};

export const PREDICTIONS_CROP: IScreenCrop = {
  screen: PREDICTIONS_FIRST_SCREEN,
  alt: 'Prediction engine status: statistical analysis, 17 of 100 data points collected, expected accuracy 30 to 75%, predictions available in about 41 minutes.',
  x: 505,
  y: 375,
  width: 495,
  height: 255,
};
