import { useSyncExternalStore } from 'react';
import { subscribeOwnedAvatars, getOwnedAvatarsSnapshot } from './monetization';

/** Sahip olunan ücretli avatar kimlikleri; satın alınca / Play'den yenilenince güncellenir. */
export const useOwnedAvatars = () => useSyncExternalStore(subscribeOwnedAvatars, getOwnedAvatarsSnapshot);
