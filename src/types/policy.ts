import { LocalizedString, LocalizedText } from './i18n';

export type PolicyCategory =
  | 'unit-mastery'
  | 'combat-buff'
  | 'economy-growth'
  | 'construction-recruit'
  | 'equipment-forging';

export type PolicyTier = 'T0' | 'T1' | 'T2' | 'Niche';

export interface Policy {
  id: string;
  name: LocalizedString;
  category: PolicyCategory;
  imagePath: string;
  description: LocalizedText;
  tier: PolicyTier;
  guide: LocalizedText;
  relatedUnitIds: string[];
  relatedWeaponIds: string[];
}
