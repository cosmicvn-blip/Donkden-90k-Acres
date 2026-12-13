import { LocalizedString, LocalizedText } from './i18n';

export type UnitCategory = 'shield' | 'spear' | 'bow' | 'cavalry' | 'siege';
export type AttackType = 'melee' | 'ranged';

export interface ExampleBuild {
  name: LocalizedText;
  setup: LocalizedText;
}

export interface UnitSynergy {
  bestPartners?: LocalizedText;
  secondaryPartners?: LocalizedText;
  notRecommended?: LocalizedText;
  functionality?: LocalizedText;
  specialPlaystyles?: LocalizedText;
}

export interface UnitGuide {
  positioning: LocalizedText;
  weaknessOrStrategy?: LocalizedText;
  /** Canonical weapon/affix IDs for deterministic analyzer scoring (e.g. 'rattan-shield', 'plus-one', 'rage') */
  requiredAffixIds: string[];
  recommendedAffixIds: string[];
  avoidAffixIds?: string[];
  requiredAffixesText: LocalizedText[];
  recommendedAffixesText: LocalizedText[];
  usableOrAvoidAffixes?: LocalizedText;
  exampleBuilds?: ExampleBuild[];
  secondaryExclusives?: LocalizedText;
  heroes?: LocalizedText;
  tactics?: LocalizedText;
  policies?: LocalizedText;
  synergy?: UnitSynergy;
}

export interface Unit {
  id: string;
  name: LocalizedString;
  category: UnitCategory;
  attackType: AttackType;
  imagePath: string;
  exclusiveWeaponId?: string;
  description: LocalizedText;
  guide: UnitGuide;
}
