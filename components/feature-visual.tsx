import type { IFeature } from '@/interfaces';
import AlertsMarquee from './alerts-marquee';
import ScreenCrop from './screen-crop';

interface FeatureVisualProps {
  feature: IFeature;
}

export default function FeatureVisual({ feature }: FeatureVisualProps) {
  if (feature.crop) {
    return <ScreenCrop crop={feature.crop} />;
  }
  if (feature.id === 'alerts') {
    return <AlertsMarquee />;
  }
  return null;
}
