import type IScreen from './i-screen';

export default interface IShowcaseScreen {
  readonly id: string;
  readonly label: string;
  readonly title: string;
  readonly points: readonly string[];
  readonly screen: IScreen;
}
