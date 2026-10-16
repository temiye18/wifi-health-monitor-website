import type { IconSvgElement } from '@hugeicons/react';

export default interface ISpecGroup {
  readonly icon: IconSvgElement;
  readonly title: string;
  readonly lines: readonly string[];
}
