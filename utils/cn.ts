import { clsx, type ClassValue } from 'clsx';
import { extendTailwindMerge } from 'tailwind-merge';

const twMerge = extendTailwindMerge({
  extend: {
    classGroups: {
      'font-size': [{ text: ['hero', 'display', 'title', 'lead', 'body-sm', 'micro', 'wordmark'] }],
      shadow: [{ shadow: ['card', 'card-hover', 'float', 'button', 'button-brand', 'nav', 'window'] }],
      rounded: [{ rounded: ['card', 'panel', 'window', 'frame', 'logo'] }],
    },
  },
});

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
