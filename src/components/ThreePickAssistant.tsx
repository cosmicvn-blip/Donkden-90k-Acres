import React, { useState } from 'react';
import { Trophy, Zap, ChevronRight, Users, AlertCircle, Sparkles, BookMarked } from 'lucide-react';
import { ALL_UNITS } from '../data/units';
import { ALL_WEAPONS } from '../data/weapons';
import { Unit } from '../types/unit';
import { Weapon } from '../types/weapon';
import { useLanguage } from '../i18n/LanguageContext';
import { UI_STRINGS } from '../i18n/translations';
import { BilingualName } from './BilingualLabel';

interface ThreePickAssistantProps {
  onSelectWeapon: (weapon: Weapon) => void;
  onSelectUnit: (unit: Unit) => void;
}

const PRESETS = [
  {
    id: 'meta',
    label: { en: 'Meta Trio', vi: 'Bộ 3 Phổ Biến' },
    units: ['unit-hammer-shield-soldier', 'unit-modao-soldier', 'unit-crossbowman'],
  },
  {
    id: 'shields',
    label: { en: '3 Shields', vi: '3 Thuẫn' },
    units: ['unit-hammer-shield-soldier', 'unit-sword-shield-soldier', 'unit-heavy-shield-soldier'],
  },
  {
    id: 'spears',
    label: { en: '3 Spears', vi: '3 Thương' },
    units: ['unit-longspearman', 'unit-modao-soldier', 'unit-twin-spearman'],
  },
  {
    id: 'bows',
    label: { en: '3 Bows', vi: '3 Cung' },
    units: ['unit-crossbowman', 'unit-fire-bowman', 'unit-longbowman'],
  },
  {
    id: 'cavalry',
    label: { en: '3 Cavalry', vi: '3 Kỵ' },
    units: ['unit-sword-cavalry', 'unit-broadsword-cavalry', 'unit-heavy-cavalry'],
  },
];

export const ThreePickAssistant: React.FC<ThreePickAssistantProps> = ({
  onSelectWeapon,
  onSelectUnit,
}) => {
  const { t, nameOf, primaryLang } = useLanguage();
  const [slots, setSlots] = useState<[string, string, string]>([
    'unit-hammer-shield-soldier',
    'unit-modao-soldier',
    'unit-crossbowman',
  ]);

  const setSlot = (index: 0 | 1 | 2, unitId: string) => {
    setSlots((prev) => {
      const next: [string, string, string] = [...prev] as [string, string, string];
      next[index] = unitId;
      return next;
    });
  };

  const selectedUnits = slots.map((id) => ALL_UNITS.find((u) => u.id === id) || ALL_UNITS[0]);

  return (
    <div className="space-y-6">
      {/* Command Banner */}
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#141D2B] via-[#0F1622] to-[#0B1018] border border-[#D4A84E]/30 p-5 sm:p-6 shadow-tactical">
        <div className="absolute -right-12 -top-12 w-56 h-56 rounded-full bg-[#D4A84E]/10 blur-3xl pointer-events-none" />
        <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="space-y-2 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#D4A84E]/15 border border-[#D4A84E]/35 text-[#E9CA7A] text-xs font-bold">
              <Trophy className="w-3.5 h-3.5" />
              <span>{t(UI_STRINGS.assistant.badge)}</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-extrabold text-white tracking-tight">
              {t(UI_STRINGS.assistant.title)}
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              {t(UI_STRINGS.assistant.desc)}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <span className="text-xs font-semibold text-slate-400 mr-1">
              {t(UI_STRINGS.assistant.presetsLabel)}
            </span>
            {PRESETS.map((p) => (
              <button
                key={p.id}
                onClick={() => setSlots([p.units[0], p.units[1], p.units[2]])}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition-all ${
                  slots[0] === p.units[0] && slots[1] === p.units[1] && slots[2] === p.units[2]
                    ? 'bg-[#D4A84E] text-black border-[#E9CA7A]'
                    : 'bg-[#090D13] hover:bg-slate-800 text-slate-200 border-slate-700'
                }`}
              >
                {t(p.label)}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 3 Candidate Selectors */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {([0, 1, 2] as const).map((idx) => {
          const accentBorders = [
            'border-[#D4A84E]/45 focus:border-[#D4A84E]',
            'border-emerald-500/45 focus:border-emerald-400',
            'border-sky-500/45 focus:border-sky-400',
          ];
          const badgeColors = [
            'bg-[#D4A84E]/20 text-[#E9CA7A]',
            'bg-emerald-500/20 text-emerald-300',
            'bg-sky-500/20 text-sky-300',
          ];

          return (
            <div
              key={idx}
              className="bg-[#0E141D] border border-slate-800 rounded-2xl p-3.5 shadow-md"
            >
              <div className="flex items-center justify-between mb-2">
                <span className={`text-[11px] font-bold px-2 py-0.5 rounded-md ${badgeColors[idx]}`}>
                  {t(UI_STRINGS.assistant.candidate)} #{idx + 1}
                </span>
                <span className="text-[11px] text-slate-500 font-medium">
                  {t(UI_STRINGS.unitCategories[selectedUnits[idx].category])}
                </span>
              </div>
              <select
                value={slots[idx]}
                onChange={(e) => setSlot(idx, e.target.value)}
                className={`w-full bg-[#070A0E] border rounded-xl px-3 py-2.5 text-sm font-bold text-slate-100 focus:outline-none transition-colors ${accentBorders[idx]}`}
              >
                {ALL_UNITS.map((u) => (
                  <option key={u.id} value={u.id}>
                    [{t(UI_STRINGS.unitCategories[u.category])}] {nameOf(u.name)}
                    {u.name.vi !== u.name.en ? ` · ${primaryLang === 'en' ? u.name.vi : u.name.en}` : ''}
                  </option>
                ))}
              </select>
            </div>
          );
        })}
      </div>

      {/* 3-Column Comparison Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        {selectedUnits.map((unit, idx) => {
          const exWeapon = unit.exclusiveWeaponId
            ? ALL_WEAPONS.find((w) => w.id === unit.exclusiveWeaponId)
            : undefined;

          return (
            <article
              key={`${unit.id}-${idx}`}
              className="bg-[#0E141D] border border-slate-800 hover:border-[#D4A84E]/50 rounded-3xl p-5 flex flex-col justify-between gap-4 shadow-tactical transition-all"
            >
              <div className="space-y-4">
                {/* Unit Header */}
                <div className="flex items-start justify-between gap-3 pb-3 border-b border-slate-800/90">
                  <div className="flex items-center gap-3 min-w-0">
                    <div
                      onClick={() => onSelectUnit(unit)}
                      className="w-14 h-14 rounded-2xl bg-[#070A0E] border border-slate-700 p-1.5 flex items-center justify-center shrink-0 cursor-pointer hover:border-[#D4A84E]/60 transition-colors"
                    >
                      <img
                        src={unit.imagePath}
                        alt={nameOf(unit.name)}
                        className="w-full h-full object-contain"
                      />
                    </div>
                    <div className="min-w-0">
                      <div className="flex items-center gap-1.5 mb-1">
                        <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-500/15 text-emerald-300 border border-emerald-500/30">
                          {t(UI_STRINGS.unitCategories[unit.category])}
                        </span>
                        <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-slate-800 text-slate-300">
                          {unit.attackType === 'melee'
                            ? t(UI_STRINGS.common.melee)
                            : t(UI_STRINGS.common.ranged)}
                        </span>
                      </div>
                      <BilingualName
                        name={unit.name}
                        className="text-base font-extrabold text-white truncate"
                        subClassName="text-[11px] font-medium text-slate-400"
                      />
                    </div>
                  </div>
                </div>

                {/* Role Summary */}
                <p className="text-xs text-slate-300 leading-relaxed bg-[#090D13] border border-slate-800/80 rounded-xl p-3">
                  {t(unit.guide.positioning)}
                </p>

                {/* Exclusive Weapon Box */}
                <div className="bg-[#D4A84E]/10 border border-[#D4A84E]/30 rounded-2xl p-3.5 space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11px] font-bold text-[#E9CA7A] flex items-center gap-1.5">
                      <Zap className="w-3.5 h-3.5" />
                      <span>{t(UI_STRINGS.common.exclusive)}</span>
                    </span>
                    {exWeapon && (
                      <span className="text-[10px] font-mono text-slate-300 bg-[#090D13] px-2 py-0.5 rounded border border-slate-700">
                        {t(UI_STRINGS.common.blacksmithLv)} {exWeapon.unlockLevel}
                      </span>
                    )}
                  </div>

                  {exWeapon ? (
                    <>
                      <div className="flex items-center gap-2.5">
                        <img
                          src={exWeapon.imagePath}
                          alt={nameOf(exWeapon.name)}
                          className="w-9 h-9 rounded-lg bg-[#090D13] border border-[#D4A84E]/30 p-0.5 object-contain shrink-0"
                        />
                        <div className="min-w-0">
                          <BilingualName
                            name={exWeapon.name}
                            inline
                            className="text-sm font-bold text-white"
                          />
                          {exWeapon.skillName && (
                            <p className="text-[11px] text-amber-200/80">
                              [{nameOf(exWeapon.skillName)}]
                            </p>
                          )}
                        </div>
                      </div>
                      <p className="text-[11px] text-slate-300 line-clamp-3 leading-relaxed">
                        {t(exWeapon.effect)}
                      </p>
                      <button
                        onClick={() => onSelectWeapon(exWeapon)}
                        className="w-full py-1.5 rounded-xl bg-[#D4A84E]/15 hover:bg-[#D4A84E]/25 text-[#F5E4B8] text-xs font-bold border border-[#D4A84E]/30 transition-colors flex items-center justify-center gap-1"
                      >
                        <span>{t(UI_STRINGS.assistant.viewWeapon)}</span>
                        <ChevronRight className="w-3.5 h-3.5" />
                      </button>
                    </>
                  ) : (
                    <p className="text-xs text-slate-400">
                      {primaryLang === 'en'
                        ? 'No exclusive forge weapon—equips standard siege/common gear.'
                        : 'Không có Thần Binh riêng—dùng trang bị thường trực tiếp.'}
                    </p>
                  )}
                </div>

                {/* Required Core Affixes */}
                {unit.guide.requiredAffixIds.length > 0 && (
                  <div className="bg-[#090D13] border border-slate-800 rounded-2xl p-3.5 space-y-2">
                    <span className="text-[11px] font-bold text-[#E9CA7A] flex items-center gap-1.5">
                      <Sparkles className="w-3.5 h-3.5" />
                      <span>{t(UI_STRINGS.assistant.coreAffixes)}</span>
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {unit.guide.requiredAffixIds.map((wId) => {
                        const w = ALL_WEAPONS.find((item) => item.id === wId);
                        if (!w) return null;
                        return (
                          <button
                            key={wId}
                            onClick={() => onSelectWeapon(w)}
                            className="inline-flex items-center gap-1.5 px-2 py-1 rounded-lg bg-[#D4A84E]/15 hover:bg-[#D4A84E]/25 border border-[#D4A84E]/35 text-[11px] font-bold text-[#F5E4B8] transition-colors"
                          >
                            <img src={w.imagePath} alt="" className="w-4 h-4 object-contain" />
                            <span>{nameOf(w.name)}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* Team Synergy */}
                {unit.guide.synergy && (
                  <div className="bg-[#090D13] border border-slate-800 rounded-2xl p-3.5 space-y-2 text-xs">
                    <span className="text-[11px] font-bold text-emerald-400 flex items-center gap-1.5">
                      <Users className="w-3.5 h-3.5" />
                      <span>{t(UI_STRINGS.assistant.bestPartners)}</span>
                    </span>
                    {unit.guide.synergy.bestPartners && (
                      <p className="text-slate-200 leading-relaxed">
                        {t(unit.guide.synergy.bestPartners)}
                      </p>
                    )}
                    {unit.guide.synergy.secondaryPartners && (
                      <p className="text-[11px] text-slate-400 leading-relaxed">
                        <strong className="text-sky-400">
                          {t(UI_STRINGS.assistant.secondaryPartners)}:{' '}
                        </strong>
                        {t(unit.guide.synergy.secondaryPartners)}
                      </p>
                    )}
                    {unit.guide.synergy.notRecommended && (
                      <p className="text-[11px] text-rose-300/90 leading-relaxed flex items-start gap-1">
                        <AlertCircle className="w-3.5 h-3.5 text-rose-400 shrink-0 mt-0.5" />
                        <span>{t(unit.guide.synergy.notRecommended)}</span>
                      </p>
                    )}
                  </div>
                )}

                {/* Heroes & Policies compact */}
                {(unit.guide.heroes || unit.guide.policies) && (
                  <div className="bg-[#090D13] border border-slate-800 rounded-2xl p-3 space-y-1 text-[11px] text-slate-300">
                    <span className="font-bold text-sky-400 flex items-center gap-1">
                      <BookMarked className="w-3 h-3" />
                      {t(UI_STRINGS.assistant.heroesPolicies)}
                    </span>
                    {unit.guide.heroes && <p className="line-clamp-2">{t(unit.guide.heroes)}</p>}
                    {unit.guide.policies && <p className="text-slate-400 line-clamp-2">{t(unit.guide.policies)}</p>}
                  </div>
                )}
              </div>

              <button
                onClick={() => onSelectUnit(unit)}
                className="w-full py-2.5 rounded-xl bg-gradient-to-r from-[#D4A84E] to-[#B8892F] hover:brightness-110 text-black font-extrabold text-xs shadow-brass-glow transition-all flex items-center justify-center gap-1"
              >
                <span>{t(UI_STRINGS.assistant.fullGuide)}</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </article>
          );
        })}
      </div>
    </div>
  );
};
