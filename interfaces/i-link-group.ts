import type ILink from './i-link';

export default interface ILinkGroup {
  readonly title: string;
  readonly links: readonly ILink[];
}
