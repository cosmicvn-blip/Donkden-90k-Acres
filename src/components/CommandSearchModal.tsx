import React, { useState, useMemo, useEffect, useRef } from 'react';
import { Search, X, Shield, Swords, BookMarked, ArrowRight } from 'lucide-react';
import { ALL_WEAPONS } from '../data/weapons';
import { ALL_UNITS } from '../data/units';
import { ALL_POLICIES } from '../data/policies';
import { Weapon } from '../types/weapon';
import { Unit } from '../types/unit';
import { Policy } from '../types/policy';
import { useLanguage } from '../i18n/LanguageContext';
import { UI_STRINGS } from '../i18n/translations';

interface CommandSearchModalProps {
  open: boolean;
  onClose: () => void;
  onSelectWeapon: (weapon: Weapon) => void;
  onSelectUnit: (unit: Unit) => void;
  onSelectPolicy: (policy: Policy) => void;
}

export const CommandSearchModal: React.FC<CommandSearchModalProps> = ({
  open,
  onClose,
  onSelectWeapon,
  onSelectUnit,
  onSelectPolicy,
}) => {
  const { t, nameOf, subNameOf } = useLanguage();
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (open) {
      setQuery('');
      setTimeout(() => inputRef.current?.focus(), 40);
    }
  }, [open]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && open) onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) {
      return {
        units: ALL_UNITS.slice(0, 4),
        weapons: ALL_WEAPONS.slice(0, 5),
        policies: ALL_POLICIES.slice(0, 4),
      };
    }

    const matchLoc = (loc: { en: string; vi: string; zh?: string }) =>
      loc.en.toLowerCase().includes(q) ||
      loc.vi.toLowerCase().includes(q) ||
      (loc.zh ? loc.zh.toLowerCase().includes(q) : false);

    return {
      units: ALL_UNITS.filter(
        (u) =>
          matchLoc(u.name) ||
          u.description.en.toLowerCase().includes(q) ||
          u.description.vi.toLowerCase().includes(q)
      ).slice(0, 6),
      weapons: ALL_WEAPONS.filter(
        (w) =>
          matchLoc(w.name) ||
          (w.skillName && matchLoc(w.skillName)) ||
          w.effect.en.toLowerCase().includes(q) ||
          w.effect.vi.toLowerCase().includes(q)
      ).slice(0, 8),
      policies: ALL_POLICIES.filter(
        (p) =>
          matchLoc(p.name) ||
          p.description.en.toLowerCase().includes(q) ||
          p.description.vi.toLowerCase().includes(q)
      ).slice(0, 6),
    };
  }, [query]);

  if (!open) return null;

  const hasAny =
    results.units.length > 0 || results.weapons.length > 0 || results.policies.length > 0;

  return (
    <div
      role="dialog"
      aria-modal="true"
      className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-start justify-center p-4 pt-16 sm:pt-24"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl bg-[#0E141D] border border-slate-700/80 rounded-2xl shadow-tactical overflow-hidden animate-modal"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 px-4 py-3.5 border-b border-slate-800 bg-[#0B1017]">
          <Search className="w-4 h-4 text-[#D4A84E] shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t(UI_STRINGS.search.placeholder)}
            className="flex-1 bg-transparent text-sm text-slate-100 placeholder-slate-500 focus:outline-none"
          />
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
            aria-label={t(UI_STRINGS.common.close)}
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="max-h-[65vh] overflow-y-auto p-3 space-y-4">
          {!hasAny ? (
            <div className="py-10 text-center text-sm text-slate-400">
              {t(UI_STRINGS.search.noResults)}
            </div>
          ) : (
            <>
              {results.units.length > 0 && (
                <div>
                  <div className="px-2 pb-1.5 text-[11px] font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                    <Shield className="w-3.5 h-3.5 text-emerald-400" />
                    <span>{t(UI_STRINGS.tabs.units)}</span>
                  </div>
                  <div className="space-y-1">
                    {results.units.map((u) => (
                      <button
                        key={u.id}
                        onClick={() => {
                          onSelectUnit(u);
                          onClose();
                        }}
                        className="w-full flex items-center justify-between gap-3 px-3 py-2 rounded-xl hover:bg-slate-800/70 text-left transition-colors group"
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <img
                            src={u.imagePath}
                            alt={nameOf(u.name)}
                            className="w-9 h-9 rounded-lg object-contain bg-[#070A0E] border border-slate-800 p-0.5 shrink-0"
                          />
                          <div className="min-w-0">
                            <p className="text-sm font-semibold text-slate-100 truncate">
                              {nameOf(u.name)}
                              {subNameOf(u.name) && (
                                <span className="ml-1.5 text-xs text-slate-400 font-normal">
                                  ({subNameOf(u.name)})
                                </span>
                              )}
                            </p>
                            <p className="text-xs text-slate-400 truncate">{t(u.description)}</p>
                          </div>
                        </div>
                        <ArrowRight className="w-4 h-4 text-slate-500 group-hover:text-[#D4A84E] shrink-0" />
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {results.weapons.length > 0 && (
                <div>
                  <div className="px-2 pb-1.5 text-[11px] font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                    <Swords className="w-3.5 h-3.5 text-[#D4A84E]" />
                    <span>{t(UI_STRINGS.tabs.weapons)}</span>
                  </div>
                  <div className="space-y-1">
                    {results.weapons.map((w) => (
                      <button
                        key={w.id}
                        onClick={() => {
                          onSelectWeapon(w);
                          onClose();
                        }}
                        className="w-full flex items-center justify-between gap-3 px-3 py-2 rounded-xl hover:bg-slate-800/70 text-left transition-colors group"
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <img
                            src={w.imagePath}
                            alt={nameOf(w.name)}
                            className="w-9 h-9 rounded-lg object-contain bg-[#070A0E] border border-slate-800 p-0.5 shrink-0"
                          />
                          <div className="min-w-0">
                            <div className="flex items-center gap-2">
                              <span className="text-sm font-semibold text-slate-100 truncate">
                                {nameOf(w.name)}
                              </span>
                              {subNameOf(w.name) && (
                                <span className="text-xs text-slate-400 truncate">
                                  ({subNameOf(w.name)})
                                </span>
                              )}
                              <span
                                className={`text-[10px] px-1.5 py-0.5 rounded font-bold ${
                                  w.category === 'exclusive'
                                    ? 'bg-[#D4A84E]/20 text-[#E9CA7A]'
                                    : 'bg-sky-500/15 text-sky-300'
                                }`}
                              >
                                {w.category === 'exclusive'
                                  ? t(UI_STRINGS.common.exclusiveShort)
                                  : `Lv.${w.unlockLevel}`}
                              </span>
                            </div>
                            <p className="text-xs text-slate-400 truncate">{t(w.effect)}</p>
                          </div>
                        </div>
                        <ArrowRight className="w-4 h-4 text-slate-500 group-hover:text-[#D4A84E] shrink-0" />
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {results.policies.length > 0 && (
                <div>
                  <div className="px-2 pb-1.5 text-[11px] font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                    <BookMarked className="w-3.5 h-3.5 text-sky-400" />
                    <span>{t(UI_STRINGS.tabs.policies)}</span>
                  </div>
                  <div className="space-y-1">
                    {results.policies.map((p) => (
                      <button
                        key={p.id}
                        onClick={() => {
                          onSelectPolicy(p);
                          onClose();
                        }}
                        className="w-full flex items-center justify-between gap-3 px-3 py-2 rounded-xl hover:bg-slate-800/70 text-left transition-colors group"
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <img
                            src={p.imagePath}
                            alt={nameOf(p.name)}
                            className="w-9 h-9 rounded-lg object-contain bg-[#070A0E] border border-slate-800 p-0.5 shrink-0"
                          />
                          <div className="min-w-0">
                            <div className="flex items-center gap-2">
                              <span className="text-sm font-semibold text-slate-100 truncate">
                                {nameOf(p.name)}
                              </span>
                              <span className="text-[10px] px-1.5 py-0.5 rounded bg-emerald-500/20 text-emerald-300 font-bold">
                                {p.tier}
                              </span>
                            </div>
                            <p className="text-xs text-slate-400 truncate">{t(p.description)}</p>
                          </div>
                        </div>
                        <ArrowRight className="w-4 h-4 text-slate-500 group-hover:text-[#D4A84E] shrink-0" />
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </>
          )}
        </div>

        <div className="px-4 py-2.5 border-t border-slate-800 bg-[#090D13] text-[11px] text-slate-400">
          {t(UI_STRINGS.search.hint)}
        </div>
      </div>
    </div>
  );
};
