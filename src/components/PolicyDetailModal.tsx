import React from 'react';
import { X, BookMarked, Sparkles, Shield, Swords } from 'lucide-react';
import { Policy } from '../types/policy';
import { Unit } from '../types/unit';
import { Weapon } from '../types/weapon';
import { ALL_UNITS } from '../data/units';
import { ALL_WEAPONS } from '../data/weapons';
import { useLanguage } from '../i18n/LanguageContext';
import { UI_STRINGS } from '../i18n/translations';
import { BilingualName } from './BilingualLabel';

interface PolicyDetailModalProps {
  policy: Policy | null;
  onClose: () => void;
  onSelectUnit: (unit: Unit) => void;
  onSelectWeapon: (weapon: Weapon) => void;
}

const TIER_BADGE: Record<Policy['tier'], string> = {
  T0: 'bg-amber-500/20 text-amber-300 border-amber-500/40',
  T1: 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40',
  T2: 'bg-sky-500/20 text-sky-300 border-sky-500/40',
  Niche: 'bg-purple-500/20 text-purple-300 border-purple-500/40',
};

export const PolicyDetailModal: React.FC<PolicyDetailModalProps> = ({
  policy,
  onClose,
  onSelectUnit,
  onSelectWeapon,
}) => {
  const { t, nameOf, primaryLang } = useLanguage();

  if (!policy) return null;

  const relatedUnits = policy.relatedUnitIds
    .map((id) => ALL_UNITS.find((u) => u.id === id))
    .filter((u): u is Unit => !!u);

  const relatedWeapons = policy.relatedWeaponIds
    .map((id) => ALL_WEAPONS.find((w) => w.id === id))
    .filter((w): w is Weapon => !!w);

  return (
    <div
      role="dialog"
      aria-modal="true"
      className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="w-full max-w-xl bg-[#0F151E] border border-slate-700/80 rounded-3xl shadow-tactical overflow-hidden animate-modal"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 p-5 sm:p-6 border-b border-slate-800 bg-[#0B1017]">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-2xl bg-[#070A0E] border border-slate-700 p-2 flex items-center justify-center shrink-0">
              <img
                src={policy.imagePath}
                alt={nameOf(policy.name)}
                className="w-full h-full object-contain"
              />
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2 mb-1">
                <span className={`text-[11px] font-bold px-2.5 py-0.5 rounded-full border ${TIER_BADGE[policy.tier]}`}>
                  {t(UI_STRINGS.tiers[policy.tier])}
                </span>
                <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-slate-800 text-slate-300 border border-slate-700">
                  {t(UI_STRINGS.policyCategories[policy.category])}
                </span>
              </div>
              <BilingualName
                name={policy.name}
                showZh
                className="text-xl font-extrabold text-white"
                subClassName="text-xs font-medium text-slate-400 mt-0.5"
              />
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-5 sm:p-6 space-y-4 max-h-[75vh] overflow-y-auto">
          <div className="bg-[#090D13] border border-slate-800 rounded-2xl p-4 space-y-1.5">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
              <BookMarked className="w-3.5 h-3.5 text-[#D4A84E]" />
              <span>{t(UI_STRINGS.common.effect)}</span>
            </h4>
            <p className="text-sm text-slate-100 font-medium leading-relaxed">
              {t(policy.description)}
            </p>
          </div>

          <div className="bg-emerald-950/20 border border-emerald-500/25 rounded-2xl p-4 space-y-1.5">
            <h4 className="text-xs font-bold uppercase tracking-wider text-emerald-400 flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5" />
              <span>{primaryLang === 'en' ? 'Tactical Evaluation' : 'Đánh Giá Chiến Thuật'}</span>
            </h4>
            <p className="text-sm text-slate-200 leading-relaxed">{t(policy.guide)}</p>
          </div>

          {relatedUnits.length > 0 && (
            <div className="space-y-2">
              <h4 className="text-xs font-bold text-slate-400 flex items-center gap-1.5">
                <Shield className="w-3.5 h-3.5 text-emerald-400" />
                <span>{primaryLang === 'en' ? 'Synergistic Units' : 'Binh Chủng Phối Hợp'}</span>
              </h4>
              <div className="flex flex-wrap gap-2">
                {relatedUnits.map((u) => (
                  <button
                    key={u.id}
                    onClick={() => {
                      onClose();
                      onSelectUnit(u);
                    }}
                    className="flex items-center gap-2 px-2.5 py-1.5 rounded-xl bg-[#090D13] hover:bg-slate-800 border border-slate-800 text-xs font-semibold text-slate-200 transition-colors"
                  >
                    <img src={u.imagePath} alt="" className="w-5 h-5 object-contain" />
                    <span>{nameOf(u.name)}</span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {relatedWeapons.length > 0 && (
            <div className="space-y-2">
              <h4 className="text-xs font-bold text-slate-400 flex items-center gap-1.5">
                <Swords className="w-3.5 h-3.5 text-[#D4A84E]" />
                <span>{primaryLang === 'en' ? 'Synergistic Weapons' : 'Vũ Khí Liên Quan'}</span>
              </h4>
              <div className="flex flex-wrap gap-2">
                {relatedWeapons.map((w) => (
                  <button
                    key={w.id}
                    onClick={() => {
                      onClose();
                      onSelectWeapon(w);
                    }}
                    className="flex items-center gap-2 px-2.5 py-1.5 rounded-xl bg-[#090D13] hover:bg-slate-800 border border-slate-800 text-xs font-semibold text-slate-200 transition-colors"
                  >
                    <img src={w.imagePath} alt="" className="w-5 h-5 object-contain" />
                    <span>{nameOf(w.name)}</span>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
