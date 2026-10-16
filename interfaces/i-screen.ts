import type { ScreenFocus } from '@/types';

export default interface IScreen {
  readonly src: string;
  readonly alt: string;
  readonly width: number;
  readonly height: number;
  readonly focus: ScreenFocus;
}
