import type { IconSvgElement } from '@hugeicons/react';

export default interface ISetupStep {
  readonly icon: IconSvgElement;
  readonly title: string;
  readonly detail: string;
}
