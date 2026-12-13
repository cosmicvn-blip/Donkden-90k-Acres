import React, { useState, useMemo } from 'react';
import { Search, SearchX, RotateCcw } from 'lucide-react';
import { ALL_POLICIES } from '../data/policies';
import { Policy, PolicyCategory, PolicyTier } from '../types/policy';
import { useLanguage } from '../i18n/LanguageContext';
import { UI_STRINGS } from '../i18n/translations';
import { BilingualName } from './BilingualLabel';

interface PoliciesCodexProps {
  onSelectPolicy: (policy: Policy) => void;
}

const TIER_STYLES: Record<PolicyTier, string> = {
  T0: 'bg-amber-500/20 text-amber-300 border-amber-500/40',
  T1: 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40',
  T2: 'bg-sky-500/20 text-sky-300 border-sky-500/40',
  Niche: 'bg-purple-500/20 text-purple-300 border-purple-500/40',
};

export const PoliciesCodex: React.FC<PoliciesCodexProps> = ({ onSelectPolicy }) => {
  const { t, nameOf } = useLanguage();
  const [searchQuery, setSearchQuery] = useState('');
  const [category, setCategory] = useState<'all' | PolicyCategory>('all');
  const [tier, setTier] = useState<'all' | PolicyTier>('all');

  const categories: PolicyCategory[] = [
    'unit-mastery',
    'combat-buff',
    'economy-growth',
    'construction-recruit',
    'equipment-forging',
  ];

  const tiers: PolicyTier[] = ['T0', 'T1', 'T2', 'Niche'];

  const filtered = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return ALL_POLICIES.filter((p) => {
      if (category !== 'all' && p.category !== category) return false;
      if (tier !== 'all' && p.tier !== tier) return false;
      if (q) {
        const fields = [
          p.name.en,
          p.name.vi,
          p.name.zh ?? '',
          p.description.en,
          p.description.vi,
          p.guide.en,
          p.guide.vi,
        ];
        if (!fields.some((f) => f.toLowerCase().includes(q))) return false;
      }
      return true;
    });
  }, [category, tier, searchQuery]);

  return (
    <div className="space-y-6">
      <div className="bg-[#0E141D] border border-slate-800 rounded-3xl p-4 sm:p-5 space-y-4 shadow-tactical">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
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

          <div className="flex flex-wrap items-center gap-1.5">
            <button
              onClick={() => setTier('all')}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold border ${
                tier === 'all'
                  ? 'bg-[#D4A84E] text-black border-[#E9CA7A]'
                  : 'bg-[#090D13] text-slate-400 border-slate-800'
              }`}
            >
              {t(UI_STRINGS.common.all)} ({ALL_POLICIES.length})
            </button>
            {tiers.map((tr) => (
              <button
                key={tr}
                onClick={() => setTier(tr)}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition-all ${
                  tier === tr
                    ? 'bg-[#D4A84E] text-black border-[#E9CA7A]'
                    : 'bg-[#090D13] text-slate-300 border-slate-800 hover:border-slate-600'
                }`}
              >
                {tr}
              </button>
            ))}

            {(searchQuery || category !== 'all' || tier !== 'all') && (
              <button
                onClick={() => {
                  setSearchQuery('');
                  setCategory('all');
                  setTier('all');
                }}
                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-slate-800 text-xs font-semibold text-slate-200"
              >
                <RotateCcw className="w-3 h-3" />
                <span>{t(UI_STRINGS.common.reset)}</span>
              </button>
            )}
          </div>
        </div>

        <div className="flex flex-wrap gap-1.5 pt-3 border-t border-slate-800/80">
          <button
            onClick={() => setCategory('all')}
            className={`px-3 py-1.5 rounded-xl text-xs font-semibold border ${
              category === 'all'
                ? 'bg-slate-700 text-white border-slate-500'
                : 'bg-[#090D13] text-slate-400 border-slate-800'
            }`}
          >
            {t(UI_STRINGS.common.all)}
          </button>
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setCategory(cat)}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold border ${
                category === cat
                  ? 'bg-[#D4A84E]/20 text-[#E9CA7A] border-[#D4A84E]/45'
                  : 'bg-[#090D13] text-slate-400 border-slate-800 hover:text-slate-200'
              }`}
            >
              {t(UI_STRINGS.policyCategories[cat])}
            </button>
          ))}
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="bg-[#0E141D] border border-slate-800 rounded-3xl py-16 text-center space-y-3">
          <SearchX className="w-12 h-12 text-slate-600 mx-auto" />
          <p className="text-sm text-slate-400">{t(UI_STRINGS.search.noResults)}</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {filtered.map((policy) => (
            <button
              key={policy.id}
              onClick={() => onSelectPolicy(policy)}
              className="text-left bg-[#0E141D] hover:bg-[#131C28] border border-slate-800 hover:border-[#D4A84E]/50 rounded-2xl p-4 flex flex-col justify-between gap-3 transition-all group shadow-md"
            >
              <div className="space-y-3">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <img
                      src={policy.imagePath}
                      alt={nameOf(policy.name)}
                      className="w-12 h-12 rounded-xl bg-[#070A0E] border border-slate-700 p-1 object-contain shrink-0"
                    />
                    <div>
                      <BilingualName
                        name={policy.name}
                        className="text-sm font-extrabold text-white group-hover:text-[#E9CA7A]"
                        subClassName="text-[11px] font-medium text-slate-400 mt-0.5"
                      />
                      <span className="text-[10px] text-slate-400 block mt-0.5">
                        {t(UI_STRINGS.policyCategories[policy.category])}
                      </span>
                    </div>
                  </div>
                  <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border shrink-0 ${TIER_STYLES[policy.tier]}`}>
                    {policy.tier}
                  </span>
                </div>

                <p className="text-xs text-slate-200 font-medium leading-relaxed">
                  {t(policy.description)}
                </p>
              </div>

              <p className="text-[11px] text-slate-400 line-clamp-2 pt-2 border-t border-slate-800/80">
                {t(policy.guide)}
              </p>
            </button>
          ))}
        </div>
      )}
    </div>
  );
};
