import { appRoutes } from '../lib/routes';
import type { NavigationCopy } from './types';

export const navigationCopy: NavigationCopy = {
  logoLabel: 'bunnybunny.love',
  items: [
    { label: 'whisper', to: appRoutes.whisper },
    { label: 'afterglow', to: appRoutes.afterglow },
    { label: 'sweetener', to: appRoutes.sweetener },
  ],
};
