import { LocalizedString, LocalizedText } from './i18n';

export type WeaponCategory = 'exclusive' | 'normal';

export type WeaponSubtype =
  | 'blade'
  | 'sword'
  | 'spear'
  | 'bow'
  | 'shield'
  | 'blunt'
  | 'armor'
  | 'accessory';

export interface WeaponStat {
  hp?: string;
  atk?: string;
  def?: string;
  crit?: string;
  speed?: string;
}

export interface Weapon {
  id: string;
  name: LocalizedString;
  category: WeaponCategory;
  subtype: WeaponSubtype;
  exclusiveUnitId?: string;
  imagePath: string;
  unlockLevel: number;
  stats: WeaponStat;
  skillName?: LocalizedString;
  effect: LocalizedText;
  affixAliases?: string[];
}
