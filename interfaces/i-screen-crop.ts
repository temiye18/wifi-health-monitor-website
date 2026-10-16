import type IScreen from './i-screen';

export default interface IScreenCrop {
  readonly screen: IScreen;
  readonly alt: string;
  readonly x: number;
  readonly y: number;
  readonly width: number;
  readonly height: number;
}
