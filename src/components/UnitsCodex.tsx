import React, { useState, useMemo } from 'react';
import { Search, SearchX, Zap, ChevronRight } from 'lucide-react';
import { ALL_UNITS } from '../data/units';
import { ALL_WEAPONS } from '../data/weapons';
import { Unit, UnitCategory } from '../types/unit';
import { Weapon } from '../types/weapon';
import { useLanguage } from '../i18n/LanguageContext';
import { UI_STRINGS } from '../i18n/translations';
import { BilingualName } from './BilingualLabel';

interface UnitsCodexProps {
  onSelectUnit: (unit: Unit) => void;
  onSelectWeapon: (weapon: Weapon) => void;
}

export const UnitsCodex: React.FC<UnitsCodexProps> = ({ onSelectUnit, onSelectWeapon }) => {
  const { t, nameOf } = useLanguage();
  const [searchQuery, setSearchQuery] = useState('');
  const [category, setCategory] = useState<'all' | UnitCategory>('all');

  const filtered = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return ALL_UNITS.filter((u) => {
      if (category !== 'all' && u.category !== category) return false;
      if (q) {
        const w = u.exclusiveWeaponId
          ? ALL_WEAPONS.find((item) => item.id === u.exclusiveWeaponId)
          : undefined;
        const fields = [
          u.name.en,
          u.name.vi,
          u.name.zh ?? '',
          u.description.en,
          u.description.vi,
          w?.name.en ?? '',
          w?.name.vi ?? '',
        ];
        if (!fields.some((f) => f.toLowerCase().includes(q))) return false;
      }
      return true;
    });
  }, [category, searchQuery]);

  const categories: UnitCategory[] = ['shield', 'spear', 'bow', 'cavalry', 'siege'];

  return (
    <div className="space-y-6">
      {/* Filter Bar */}
      <div className="bg-[#0E141D] border border-slate-800 rounded-3xl p-4 sm:p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4 shadow-tactical">
        <div className="flex flex-wrap items-center gap-1.5 bg-[#070A0E] p-1.5 rounded-2xl border border-slate-800">
          <button
            onClick={() => setCategory('all')}
            className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all ${
              category === 'all' ? 'bg-[#D4A84E] text-black' : 'text-slate-400 hover:text-white'
            }`}
          >
            {t(UI_STRINGS.common.all)} ({ALL_UNITS.length})
          </button>
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setCategory(cat)}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all ${
                category === cat ? 'bg-[#D4A84E] text-black' : 'text-slate-400 hover:text-white'
              }`}
            >
              {t(UI_STRINGS.unitCategories[cat])}
            </button>
          ))}
        </div>

        <div className="relative flex-1 max-w-md">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={t(UI_STRINGS.search.placeholder)}
            className="w-full bg-[#070A0E] border border-slate-700/80 rounded-xl pl-10 pr-4 py-2.5 text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:border-[#D4A84E]"
          />
        </div>
      </div>

      {/* Unit Cards */}
      {filtered.length === 0 ? (
        <div className="bg-[#0E141D] border border-slate-800 rounded-3xl py-16 text-center space-y-3">
          <SearchX className="w-12 h-12 text-slate-600 mx-auto" />
          <p className="text-sm text-slate-400">{t(UI_STRINGS.search.noResults)}</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {filtered.map((unit) => {
            const exWeapon = unit.exclusiveWeaponId
              ? ALL_WEAPONS.find((w) => w.id === unit.exclusiveWeaponId)
              : undefined;

            return (
              <div
                key={unit.id}
                onClick={() => onSelectUnit(unit)}
                className="bg-[#0E141D] hover:bg-[#131C28] border border-slate-800 hover:border-[#D4A84E]/50 rounded-3xl p-5 flex flex-col justify-between gap-4 cursor-pointer transition-all group shadow-md"
              >
                <div className="space-y-3.5">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3.5">
                      <img
                        src={unit.imagePath}
                        alt={nameOf(unit.name)}
                        className="w-14 h-14 rounded-2xl bg-[#070A0E] border border-slate-700 p-1.5 object-contain shrink-0 group-hover:scale-105 transition-transform"
                      />
                      <div>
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
                          className="text-base font-extrabold text-white group-hover:text-[#E9CA7A] transition-colors"
                          subClassName="text-[11px] font-medium text-slate-400"
                        />
                      </div>
                    </div>
                    <ChevronRight className="w-4 h-4 text-slate-500 group-hover:text-[#D4A84E] shrink-0" />
                  </div>

                  <p className="text-xs text-slate-300 leading-relaxed line-clamp-2">
                    {t(unit.description)}
                  </p>
                </div>

                <div className="pt-3 border-t border-slate-800/90 flex items-center justify-between gap-2">
                  {exWeapon ? (
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onSelectWeapon(exWeapon);
                      }}
                      className="inline-flex items-center gap-2 px-2.5 py-1.5 rounded-xl bg-[#D4A84E]/10 hover:bg-[#D4A84E]/20 border border-[#D4A84E]/30 text-xs font-bold text-[#F5E4B8] transition-colors"
                    >
                      <Zap className="w-3.5 h-3.5 text-[#E9CA7A]" />
                      <img src={exWeapon.imagePath} alt="" className="w-4 h-4 object-contain" />
                      <span>{nameOf(exWeapon.name)}</span>
                    </button>
                  ) : (
                    <span className="text-xs text-slate-500">Siege Ordnance</span>
                  )}

                  <span className="text-[11px] font-bold text-[#E9CA7A]">
                    {t(UI_STRINGS.common.details)} →
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
