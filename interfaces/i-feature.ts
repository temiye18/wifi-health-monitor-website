import type { FeatureId, FeatureSpan } from '@/types';
import type IScreenCrop from './i-screen-crop';

export default interface IFeature {
  readonly id: FeatureId;
  readonly title: string;
  readonly tagline: string;
  readonly points: readonly string[];
  readonly span: FeatureSpan;
  readonly crop?: IScreenCrop;
  readonly isVisualFirst?: boolean;
}
