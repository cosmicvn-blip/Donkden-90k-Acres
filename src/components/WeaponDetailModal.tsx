import React from 'react';
import { X, Sparkles, Shield, Swords, Hammer, ChevronRight } from 'lucide-react';
import { Weapon } from '../types/weapon';
import { Unit } from '../types/unit';
import { ALL_UNITS } from '../data/units';
import { useLanguage } from '../i18n/LanguageContext';
import { UI_STRINGS } from '../i18n/translations';
import { BilingualName } from './BilingualLabel';

interface WeaponDetailModalProps {
  weapon: Weapon | null;
  onClose: () => void;
  onSelectUnit?: (unit: Unit) => void;
}

export const WeaponDetailModal: React.FC<WeaponDetailModalProps> = ({
  weapon,
  onClose,
  onSelectUnit,
}) => {
  const { t, nameOf } = useLanguage();

  if (!weapon) return null;

  const isEx = weapon.category === 'exclusive';
  const linkedUnit = weapon.exclusiveUnitId
    ? ALL_UNITS.find((u) => u.id === weapon.exclusiveUnitId)
    : undefined;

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
            <div
              className={`w-16 h-16 rounded-2xl p-2 flex items-center justify-center border ${
                isEx
                  ? 'bg-[#D4A84E]/10 border-[#D4A84E]/40'
                  : 'bg-sky-500/10 border-sky-500/30'
              }`}
            >
              <img
                src={weapon.imagePath}
                alt={nameOf(weapon.name)}
                className="w-full h-full object-contain"
              />
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2 mb-1">
                <span
                  className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full border ${
                    isEx
                      ? 'bg-[#D4A84E]/15 text-[#E9CA7A] border-[#D4A84E]/35'
                      : 'bg-sky-500/15 text-sky-300 border-sky-500/30'
                  }`}
                >
                  {isEx ? t(UI_STRINGS.common.exclusive) : t(UI_STRINGS.common.normal)}
                </span>
                <span className="text-[11px] font-mono text-slate-400 bg-slate-800/80 px-2 py-0.5 rounded-full border border-slate-700">
                  {t(UI_STRINGS.common.blacksmithLv)} {weapon.unlockLevel}
                </span>
              </div>
              <BilingualName
                name={weapon.name}
                showZh
                className="text-xl font-extrabold text-slate-100"
                subClassName="text-xs font-medium text-slate-400 mt-0.5"
              />
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
            aria-label={t(UI_STRINGS.common.close)}
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-5 sm:p-6 space-y-5 max-h-[75vh] overflow-y-auto">
          {/* Base Stats */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            {weapon.stats.hp && (
              <div className="bg-[#090D13] border border-slate-800 rounded-2xl p-3">
                <span className="text-[11px] text-slate-400 block">{t(UI_STRINGS.common.hp)}</span>
                <span className="text-base font-bold font-mono text-emerald-400">
                  +{weapon.stats.hp}
                </span>
              </div>
            )}
            {weapon.stats.atk && (
              <div className="bg-[#090D13] border border-slate-800 rounded-2xl p-3">
                <span className="text-[11px] text-slate-400 block">{t(UI_STRINGS.common.atk)}</span>
                <span className="text-base font-bold font-mono text-rose-400">
                  +{weapon.stats.atk}
                </span>
              </div>
            )}
            <div className="bg-[#090D13] border border-slate-800 rounded-2xl p-3">
              <span className="text-[11px] text-slate-400 block">{t(UI_STRINGS.common.unlockLv)}</span>
              <span className="text-base font-bold font-mono text-[#E9CA7A] flex items-center gap-1.5">
                <Hammer className="w-4 h-4" /> Lv.{weapon.unlockLevel}
              </span>
            </div>
          </div>

          {/* Skill Badge */}
          {weapon.skillName && (
            <div className="bg-[#D4A84E]/10 border border-[#D4A84E]/30 rounded-2xl p-3.5 flex items-center gap-3">
              <Sparkles className="w-5 h-5 text-[#E9CA7A] shrink-0" />
              <div>
                <span className="text-[11px] font-bold uppercase tracking-wider text-[#D4A84E] block">
                  {t(UI_STRINGS.common.skill)}
                </span>
                <BilingualName
                  name={weapon.skillName}
                  inline
                  className="text-sm font-bold text-amber-100"
                />
              </div>
            </div>
          )}

          {/* Effect Description */}
          <div className="bg-[#090D13] border border-slate-800 rounded-2xl p-4 space-y-2">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
              <Swords className="w-3.5 h-3.5 text-[#D4A84E]" />
              <span>{t(UI_STRINGS.common.effect)}</span>
            </h4>
            <p className="text-sm text-slate-200 leading-relaxed">{t(weapon.effect)}</p>
          </div>

          {/* Linked Exclusive Unit */}
          {linkedUnit && onSelectUnit && (
            <button
              onClick={() => {
                onClose();
                onSelectUnit(linkedUnit);
              }}
              className="w-full flex items-center justify-between gap-3 p-3.5 rounded-2xl bg-emerald-500/10 hover:bg-emerald-500/15 border border-emerald-500/30 transition-colors text-left"
            >
              <div className="flex items-center gap-3">
                <img
                  src={linkedUnit.imagePath}
                  alt={nameOf(linkedUnit.name)}
                  className="w-11 h-11 rounded-xl object-contain bg-[#090D13] border border-slate-800 p-1"
                />
                <div>
                  <span className="text-[11px] font-bold text-emerald-400 flex items-center gap-1">
                    <Shield className="w-3 h-3" />
                    {t(UI_STRINGS.tabs.units)}
                  </span>
                  <BilingualName name={linkedUnit.name} inline className="text-sm font-bold text-white" />
                </div>
              </div>
              <ChevronRight className="w-4 h-4 text-emerald-300" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
