import { Weapon } from '../types/weapon';
import { EXCLUSIVE_WEAPONS } from './weaponsExclusive';
import { NORMAL_WEAPONS } from './weaponsNormal';

export { EXCLUSIVE_WEAPONS } from './weaponsExclusive';
export { NORMAL_WEAPONS } from './weaponsNormal';

export const ALL_WEAPONS: Weapon[] = [...EXCLUSIVE_WEAPONS, ...NORMAL_WEAPONS];
