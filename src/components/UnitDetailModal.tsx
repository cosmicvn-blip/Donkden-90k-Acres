import React from 'react';
import { X, Swords, Zap, Sparkles, Users, BookMarked, AlertTriangle, ChevronRight } from 'lucide-react';
import { Unit } from '../types/unit';
import { Weapon } from '../types/weapon';
import { ALL_WEAPONS } from '../data/weapons';
import { useLanguage } from '../i18n/LanguageContext';
import { UI_STRINGS } from '../i18n/translations';
import { BilingualName } from './BilingualLabel';

interface UnitDetailModalProps {
  unit: Unit | null;
  onClose: () => void;
  onSelectWeapon: (weapon: Weapon) => void;
}

export const UnitDetailModal: React.FC<UnitDetailModalProps> = ({
  unit,
  onClose,
  onSelectWeapon,
}) => {
  const { t, nameOf, primaryLang } = useLanguage();

  if (!unit) return null;

  const exclusiveWeapon = unit.exclusiveWeaponId
    ? ALL_WEAPONS.find((w) => w.id === unit.exclusiveWeaponId)
    : undefined;

  const getWeaponById = (id: string) => ALL_WEAPONS.find((w) => w.id === id);

  return (
    <div
      role="dialog"
      aria-modal="true"
      className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="w-full max-w-3xl bg-[#0F151E] border border-slate-700/80 rounded-3xl shadow-tactical overflow-hidden animate-modal"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-4 p-5 sm:p-6 border-b border-slate-800 bg-[#0B1017]">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-[#070A0E] border border-slate-700 p-2 flex items-center justify-center shrink-0">
              <img
                src={unit.imagePath}
                alt={nameOf(unit.name)}
                className="w-full h-full object-contain"
              />
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2 mb-1.5">
                <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-emerald-500/15 text-emerald-300 border border-emerald-500/30">
                  {t(UI_STRINGS.unitCategories[unit.category])}
                </span>
                <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-slate-800 text-slate-300 border border-slate-700">
                  {unit.attackType === 'melee'
                    ? t(UI_STRINGS.common.melee)
                    : t(UI_STRINGS.common.ranged)}
                </span>
              </div>
              <BilingualName
                name={unit.name}
                showZh
                className="text-xl sm:text-2xl font-extrabold text-white"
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

        {/* Body */}
        <div className="p-5 sm:p-6 space-y-5 max-h-[75vh] overflow-y-auto">
          {/* Positioning & Weaknesses */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <div className="bg-[#090D13] border border-slate-800 rounded-2xl p-4 space-y-1.5">
              <h4 className="text-xs font-bold text-[#E9CA7A] flex items-center gap-1.5">
                <Zap className="w-4 h-4" />
                <span>{t(UI_STRINGS.assistant.roleLabel)}</span>
              </h4>
              <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
                {t(unit.guide.positioning)}
              </p>
            </div>

            {unit.guide.weaknessOrStrategy && (
              <div className="bg-rose-950/20 border border-rose-500/25 rounded-2xl p-4 space-y-1.5">
                <h4 className="text-xs font-bold text-rose-300 flex items-center gap-1.5">
                  <AlertTriangle className="w-4 h-4" />
                  <span>{primaryLang === 'en' ? 'Counters & Weaknesses' : 'Điểm Yếu & Lưu Ý'}</span>
                </h4>
                <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
                  {t(unit.guide.weaknessOrStrategy)}
                </p>
              </div>
            )}
          </div>

          {/* Linked Exclusive Weapon */}
          {exclusiveWeapon && (
            <button
              onClick={() => {
                onClose();
                onSelectWeapon(exclusiveWeapon);
              }}
              className="w-full bg-[#D4A84E]/10 hover:bg-[#D4A84E]/15 border border-[#D4A84E]/35 rounded-2xl p-4 flex items-center justify-between gap-4 transition-colors text-left"
            >
              <div className="flex items-center gap-3.5 min-w-0">
                <img
                  src={exclusiveWeapon.imagePath}
                  alt={nameOf(exclusiveWeapon.name)}
                  className="w-12 h-12 rounded-xl object-contain bg-[#090D13] border border-[#D4A84E]/30 p-1 shrink-0"
                />
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="text-[11px] font-bold text-[#D4A84E]">
                      {t(UI_STRINGS.common.exclusive)}
                    </span>
                    {exclusiveWeapon.skillName && (
                      <span className="text-[11px] text-amber-200/80">
                        · {nameOf(exclusiveWeapon.skillName)}
                      </span>
                    )}
                  </div>
                  <BilingualName
                    name={exclusiveWeapon.name}
                    inline
                    className="text-sm font-extrabold text-white"
                  />
                  <p className="text-xs text-slate-300 mt-0.5 line-clamp-2">
                    {t(exclusiveWeapon.effect)}
                  </p>
                </div>
              </div>
              <ChevronRight className="w-5 h-5 text-[#E9CA7A] shrink-0" />
            </button>
          )}

          {/* Clickable Core & Recommended Common Equipment */}
          <div className="bg-[#090D13] border border-slate-800 rounded-2xl p-4 space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-300 flex items-center gap-1.5">
              <Sparkles className="w-4 h-4 text-[#D4A84E]" />
              <span>
                {primaryLang === 'en'
                  ? 'Forging Affix Priority (Click gear to inspect)'
                  : 'Thứ Tự Ưu Tiên Dòng Rèn (Bấm trang bị để xem chi tiết)'}
              </span>
            </h4>

            {unit.guide.requiredAffixIds.length > 0 && (
              <div className="space-y-1.5">
                <span className="text-[11px] font-bold text-[#E9CA7A] block">
                  ★ {t(UI_STRINGS.analyzer.tierRequired)}
                </span>
                <div className="flex flex-wrap gap-2">
                  {unit.guide.requiredAffixIds.map((wId) => {
                    const w = getWeaponById(wId);
                    if (!w) return null;
                    return (
                      <button
                        key={wId}
                        onClick={() => {
                          onClose();
                          onSelectWeapon(w);
                        }}
                        className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl bg-[#D4A84E]/15 hover:bg-[#D4A84E]/25 border border-[#D4A84E]/40 text-xs font-bold text-[#F5E4B8] transition-colors"
                      >
                        <img src={w.imagePath} alt="" className="w-5 h-5 object-contain" />
                        <span>{nameOf(w.name)}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {unit.guide.recommendedAffixIds.length > 0 && (
              <div className="space-y-1.5 pt-1">
                <span className="text-[11px] font-bold text-emerald-400 block">
                  ◆ {t(UI_STRINGS.analyzer.tierRecommended)}
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {unit.guide.recommendedAffixIds.map((wId) => {
                    const w = getWeaponById(wId);
                    if (!w) return null;
                    return (
                      <button
                        key={wId}
                        onClick={() => {
                          onClose();
                          onSelectWeapon(w);
                        }}
                        className="flex items-center gap-1.5 px-2 py-1 rounded-lg bg-emerald-500/10 hover:bg-emerald-500/20 border border-emerald-500/30 text-[11px] font-semibold text-emerald-200 transition-colors"
                      >
                        <img src={w.imagePath} alt="" className="w-4 h-4 object-contain" />
                        <span>{nameOf(w.name)}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {unit.guide.usableOrAvoidAffixes && (
              <p className="text-xs text-slate-400 pt-1 border-t border-slate-800/80">
                {t(unit.guide.usableOrAvoidAffixes)}
              </p>
            )}
          </div>

          {/* Example Builds */}
          {unit.guide.exampleBuilds && unit.guide.exampleBuilds.length > 0 && (
            <div className="bg-[#090D13] border border-slate-800 rounded-2xl p-4 space-y-2.5">
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-300 flex items-center gap-1.5">
                <Swords className="w-4 h-4 text-[#D4A84E]" />
                <span>{primaryLang === 'en' ? 'Sample Loadouts' : 'Gợi Ý Lên Đồ Mẫu'}</span>
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {unit.guide.exampleBuilds.map((b, i) => (
                  <div
                    key={i}
                    className="bg-[#111822] border border-slate-800 rounded-xl p-3 space-y-1"
                  >
                    <div className="text-xs font-bold text-[#E9CA7A]">{t(b.name)}</div>
                    <div className="text-xs text-slate-300 font-mono leading-relaxed">
                      {t(b.setup)}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Heroes, Tactics, Policies, Synergy */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 text-xs">
            {(unit.guide.heroes || unit.guide.tactics || unit.guide.policies) && (
              <div className="bg-[#090D13] border border-slate-800 rounded-2xl p-4 space-y-2">
                <h4 className="font-bold text-sky-300 flex items-center gap-1.5">
                  <BookMarked className="w-4 h-4" />
                  <span>{t(UI_STRINGS.assistant.heroesPolicies)}</span>
                </h4>
                {unit.guide.heroes && (
                  <p className="text-slate-300 leading-relaxed">
                    <strong className="text-slate-100">
                      {primaryLang === 'en' ? 'Heroes: ' : 'Tướng: '}
                    </strong>
                    {t(unit.guide.heroes)}
                  </p>
                )}
                {unit.guide.tactics && (
                  <p className="text-slate-300 leading-relaxed">
                    <strong className="text-slate-100">
                      {primaryLang === 'en' ? 'Tactics: ' : 'Thao lược: '}
                    </strong>
                    {t(unit.guide.tactics)}
                  </p>
                )}
                {unit.guide.policies && (
                  <p className="text-slate-300 leading-relaxed">
                    <strong className="text-slate-100">
                      {primaryLang === 'en' ? 'Policies: ' : 'Chính sách: '}
                    </strong>
                    {t(unit.guide.policies)}
                  </p>
                )}
              </div>
            )}

            {unit.guide.synergy && (
              <div className="bg-[#090D13] border border-slate-800 rounded-2xl p-4 space-y-2">
                <h4 className="font-bold text-emerald-300 flex items-center gap-1.5">
                  <Users className="w-4 h-4" />
                  <span>{primaryLang === 'en' ? 'Team Synergies' : 'Phối Hợp Đội Hình'}</span>
                </h4>
                {unit.guide.synergy.bestPartners && (
                  <p className="text-slate-200 leading-relaxed">
                    <strong className="text-emerald-400">
                      {t(UI_STRINGS.assistant.bestPartners)}:
                    </strong>{' '}
                    {t(unit.guide.synergy.bestPartners)}
                  </p>
                )}
                {unit.guide.synergy.secondaryPartners && (
                  <p className="text-slate-300 leading-relaxed">
                    <strong className="text-sky-400">
                      {t(UI_STRINGS.assistant.secondaryPartners)}:
                    </strong>{' '}
                    {t(unit.guide.synergy.secondaryPartners)}
                  </p>
                )}
                {unit.guide.synergy.notRecommended && (
                  <p className="text-rose-300/90 leading-relaxed">
                    <strong className="text-rose-400">
                      {t(UI_STRINGS.assistant.notRecommended)}:
                    </strong>{' '}
                    {t(unit.guide.synergy.notRecommended)}
                  </p>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
