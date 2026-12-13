import React, { useState, useMemo } from 'react';
import { Search, RotateCcw, LayoutGrid, LayoutList, SearchX, Hammer, Sparkles } from 'lucide-react';
import { ALL_WEAPONS, EXCLUSIVE_WEAPONS, NORMAL_WEAPONS } from '../data/weapons';
import { ALL_UNITS } from '../data/units';
import { Weapon, WeaponCategory, WeaponSubtype } from '../types/weapon';
import { useLanguage } from '../i18n/LanguageContext';
import { UI_STRINGS } from '../i18n/translations';
import { BilingualName } from './BilingualLabel';

interface WeaponsCodexProps {
  onSelectWeapon: (weapon: Weapon) => void;
}

export const WeaponsCodex: React.FC<WeaponsCodexProps> = ({ onSelectWeapon }) => {
  const { t, nameOf } = useLanguage();
  const [searchQuery, setSearchQuery] = useState('');
  const [category, setCategory] = useState<'all' | WeaponCategory>('all');
  const [subtype, setSubtype] = useState<'all' | WeaponSubtype>('all');
  const [levelRange, setLevelRange] = useState<'all' | '1-5' | '7-10' | '12-14'>('all');
  const [sortBy, setSortBy] = useState<'level-asc' | 'level-desc' | 'name'>('level-asc');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

  const resetFilters = () => {
    setSearchQuery('');
    setCategory('all');
    setSubtype('all');
    setLevelRange('all');
    setSortBy('level-asc');
  };

  const filtered = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return ALL_WEAPONS.filter((w) => {
      if (category !== 'all' && w.category !== category) return false;
      if (subtype !== 'all' && w.subtype !== subtype) return false;
      if (levelRange === '1-5' && w.unlockLevel > 5) return false;
      if (levelRange === '7-10' && (w.unlockLevel < 7 || w.unlockLevel > 10)) return false;
      if (levelRange === '12-14' && w.unlockLevel < 12) return false;

      if (q) {
        const unit = w.exclusiveUnitId
          ? ALL_UNITS.find((u) => u.id === w.exclusiveUnitId)
          : undefined;
        const fields = [
          w.name.en,
          w.name.vi,
          w.name.zh ?? '',
          w.skillName?.en ?? '',
          w.skillName?.vi ?? '',
          w.effect.en,
          w.effect.vi,
          unit?.name.en ?? '',
          unit?.name.vi ?? '',
        ];
        if (!fields.some((f) => f.toLowerCase().includes(q))) return false;
      }
      return true;
    }).sort((a, b) => {
      if (sortBy === 'level-asc') return a.unlockLevel - b.unlockLevel;
      if (sortBy === 'level-desc') return b.unlockLevel - a.unlockLevel;
      return nameOf(a.name).localeCompare(nameOf(b.name));
    });
  }, [category, subtype, levelRange, searchQuery, sortBy, nameOf]);

  const subtypes: WeaponSubtype[] = [
    'shield',
    'armor',
    'blade',
    'sword',
    'spear',
    'bow',
    'blunt',
    'accessory',
  ];

  return (
    <div className="space-y-6">
      {/* Filter Control Panel */}
      <div className="bg-[#0E141D] border border-slate-800 rounded-3xl p-4 sm:p-5 space-y-4 shadow-tactical">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
          {/* Category Pills */}
          <div className="flex flex-wrap items-center gap-1.5 bg-[#070A0E] p-1.5 rounded-2xl border border-slate-800">
            <button
              onClick={() => setCategory('all')}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all ${
                category === 'all'
                  ? 'bg-[#D4A84E] text-black'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              {t(UI_STRINGS.common.all)} ({ALL_WEAPONS.length})
            </button>
            <button
              onClick={() => setCategory('exclusive')}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all ${
                category === 'exclusive'
                  ? 'bg-[#D4A84E] text-black'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              {t(UI_STRINGS.common.exclusive)} ({EXCLUSIVE_WEAPONS.length})
            </button>
            <button
              onClick={() => setCategory('normal')}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all ${
                category === 'normal'
                  ? 'bg-sky-400 text-black'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              {t(UI_STRINGS.common.normal)} ({NORMAL_WEAPONS.length})
            </button>
          </div>

          {/* Search */}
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

        {/* Secondary Filters */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-slate-800/80">
          <div className="flex flex-wrap items-center gap-1.5">
            <button
              onClick={() => setSubtype('all')}
              className={`px-2.5 py-1 rounded-lg text-xs font-semibold border transition-colors ${
                subtype === 'all'
                  ? 'bg-slate-700 text-white border-slate-500'
                  : 'bg-[#090D13] text-slate-400 border-slate-800 hover:text-slate-200'
              }`}
            >
              {t(UI_STRINGS.common.all)}
            </button>
            {subtypes.map((st) => (
              <button
                key={st}
                onClick={() => setSubtype(st)}
                className={`px-2.5 py-1 rounded-lg text-xs font-semibold border transition-colors ${
                  subtype === st
                    ? 'bg-[#D4A84E]/20 text-[#E9CA7A] border-[#D4A84E]/45'
                    : 'bg-[#090D13] text-slate-400 border-slate-800 hover:text-slate-200'
                }`}
              >
                {t(UI_STRINGS.weaponSubtypes[st])}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <select
              value={levelRange}
              onChange={(e) => setLevelRange(e.target.value as typeof levelRange)}
              className="bg-[#070A0E] border border-slate-700 rounded-xl px-3 py-1.5 text-xs font-semibold text-slate-200 focus:outline-none"
            >
              <option value="all">{t(UI_STRINGS.common.unlockLv)}: {t(UI_STRINGS.common.all)}</option>
              <option value="1-5">Lv.1 – Lv.5</option>
              <option value="7-10">Lv.7 – Lv.10</option>
              <option value="12-14">Lv.12 – Lv.14</option>
            </select>

            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
              className="bg-[#070A0E] border border-slate-700 rounded-xl px-3 py-1.5 text-xs font-semibold text-slate-200 focus:outline-none"
            >
              <option value="level-asc">Lv ↑</option>
              <option value="level-desc">Lv ↓</option>
              <option value="name">A → Z</option>
            </select>

            <div className="flex items-center bg-[#070A0E] border border-slate-800 rounded-xl p-0.5">
              <button
                onClick={() => setViewMode('grid')}
                className={`p-1.5 rounded-lg ${viewMode === 'grid' ? 'bg-[#D4A84E] text-black' : 'text-slate-400'}`}
                title={t(UI_STRINGS.common.gridView)}
              >
                <LayoutGrid className="w-3.5 h-3.5" />
              </button>
              <button
                onClick={() => setViewMode('list')}
                className={`p-1.5 rounded-lg ${viewMode === 'list' ? 'bg-[#D4A84E] text-black' : 'text-slate-400'}`}
                title={t(UI_STRINGS.common.listView)}
              >
                <LayoutList className="w-3.5 h-3.5" />
              </button>
            </div>

            {(searchQuery || category !== 'all' || subtype !== 'all' || levelRange !== 'all') && (
              <button
                onClick={resetFilters}
                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-slate-200"
              >
                <RotateCcw className="w-3 h-3" />
                <span>{t(UI_STRINGS.common.reset)}</span>
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Results Count */}
      <div className="text-xs text-slate-400 px-1">
        {t(UI_STRINGS.common.showing)}{' '}
        <strong className="text-[#E9CA7A] font-mono">{filtered.length}</strong>{' '}
        {t(UI_STRINGS.common.items)}
      </div>

      {/* Weapon Cards */}
      {filtered.length === 0 ? (
        <div className="bg-[#0E141D] border border-slate-800 rounded-3xl py-16 text-center space-y-3">
          <SearchX className="w-12 h-12 text-slate-600 mx-auto" />
          <p className="text-sm text-slate-400">{t(UI_STRINGS.search.noResults)}</p>
        </div>
      ) : viewMode === 'grid' ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {filtered.map((weapon) => {
            const isEx = weapon.category === 'exclusive';
            const unit = weapon.exclusiveUnitId
              ? ALL_UNITS.find((u) => u.id === weapon.exclusiveUnitId)
              : undefined;

            return (
              <button
                key={weapon.id}
                onClick={() => onSelectWeapon(weapon)}
                className="text-left bg-[#0E141D] hover:bg-[#131C28] border border-slate-800 hover:border-[#D4A84E]/50 rounded-2xl p-4 flex flex-col justify-between gap-3 transition-all group shadow-md"
              >
                <div className="space-y-3">
                  <div className="flex items-start justify-between gap-2">
                    <div
                      className={`w-12 h-12 rounded-xl p-1.5 flex items-center justify-center border shrink-0 ${
                        isEx
                          ? 'bg-[#D4A84E]/10 border-[#D4A84E]/35'
                          : 'bg-sky-500/10 border-sky-500/25'
                      }`}
                    >
                      <img
                        src={weapon.imagePath}
                        alt={nameOf(weapon.name)}
                        className="w-full h-full object-contain group-hover:scale-105 transition-transform"
                      />
                    </div>
                    <div className="flex flex-col items-end gap-1">
                      <span
                        className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${
                          isEx
                            ? 'bg-[#D4A84E]/15 text-[#E9CA7A] border-[#D4A84E]/35'
                            : 'bg-sky-500/15 text-sky-300 border-sky-500/25'
                        }`}
                      >
                        {isEx ? t(UI_STRINGS.common.exclusiveShort) : t(UI_STRINGS.common.normalShort)}
                      </span>
                      <span className="text-[10px] font-mono text-slate-400 flex items-center gap-1">
                        <Hammer className="w-3 h-3" /> Lv.{weapon.unlockLevel}
                      </span>
                    </div>
                  </div>

                  <div>
                    <BilingualName
                      name={weapon.name}
                      className="text-sm font-extrabold text-white group-hover:text-[#E9CA7A] transition-colors"
                      subClassName="text-[11px] font-medium text-slate-400 mt-0.5"
                    />
                    {unit && (
                      <div className="mt-1 text-[11px] font-semibold text-emerald-400">
                        {nameOf(unit.name)}
                      </div>
                    )}
                    {weapon.skillName && (
                      <div className="mt-1 inline-flex items-center gap-1 text-[10px] font-bold text-amber-300/90">
                        <Sparkles className="w-3 h-3" />
                        <span>{nameOf(weapon.skillName)}</span>
                      </div>
                    )}
                  </div>

                  <p className="text-xs text-slate-400 line-clamp-3 leading-relaxed">
                    {t(weapon.effect)}
                  </p>
                </div>

                <div className="pt-2 border-t border-slate-800/80 flex items-center gap-3 text-[11px] font-mono">
                  {weapon.stats.hp && (
                    <span className="text-emerald-400">HP +{weapon.stats.hp}</span>
                  )}
                  {weapon.stats.atk && (
                    <span className="text-rose-400">ATK +{weapon.stats.atk}</span>
                  )}
                </div>
              </button>
            );
          })}
        </div>
      ) : (
        <div className="flex flex-col gap-2.5">
          {filtered.map((weapon) => {
            const isEx = weapon.category === 'exclusive';
            const unit = weapon.exclusiveUnitId
              ? ALL_UNITS.find((u) => u.id === weapon.exclusiveUnitId)
              : undefined;
            return (
              <button
                key={weapon.id}
                onClick={() => onSelectWeapon(weapon)}
                className="text-left bg-[#0E141D] hover:bg-[#131C28] border border-slate-800 hover:border-[#D4A84E]/50 rounded-2xl p-3.5 flex items-center gap-4 transition-all"
              >
                <img
                  src={weapon.imagePath}
                  alt={nameOf(weapon.name)}
                  className="w-12 h-12 rounded-xl bg-[#070A0E] border border-slate-700 p-1 object-contain shrink-0"
                />
                <div className="flex-1 min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <BilingualName name={weapon.name} inline className="text-sm font-bold text-white" />
                    <span
                      className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                        isEx ? 'bg-[#D4A84E]/20 text-[#E9CA7A]' : 'bg-sky-500/15 text-sky-300'
                      }`}
                    >
                      Lv.{weapon.unlockLevel}
                    </span>
                    {unit && (
                      <span className="text-[11px] text-emerald-400 font-semibold">
                        · {nameOf(unit.name)}
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-slate-400 mt-1 line-clamp-1">{t(weapon.effect)}</p>
                </div>
                <div className="hidden sm:flex items-center gap-3 text-xs font-mono shrink-0">
                  {weapon.stats.hp && <span className="text-emerald-400">HP +{weapon.stats.hp}</span>}
                  {weapon.stats.atk && <span className="text-rose-400">ATK +{weapon.stats.atk}</span>}
                </div>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
};
