import React, { useState, useEffect } from 'react';
import {
  Trophy,
  Camera,
  Swords,
  Shield,
  BookMarked,
  Compass,
  Search,
  Languages,
} from 'lucide-react';
import { LanguageProvider, useLanguage } from './i18n/LanguageContext';
import { UI_STRINGS } from './i18n/translations';
import { LanguageMode } from './types/i18n';
import { Weapon } from './types/weapon';
import { Unit } from './types/unit';
import { Policy } from './types/policy';
import { ALL_WEAPONS } from './data/weapons';
import { ALL_UNITS } from './data/units';
import { ALL_POLICIES } from './data/policies';
import { ThreePickAssistant } from './components/ThreePickAssistant';
import { WeaponImageAnalyzer } from './components/WeaponImageAnalyzer';
import { WeaponsCodex } from './components/WeaponsCodex';
import { UnitsCodex } from './components/UnitsCodex';
import { PoliciesCodex } from './components/PoliciesCodex';
import { PlaybookView } from './components/PlaybookView';
import { CommandSearchModal } from './components/CommandSearchModal';
import { WeaponDetailModal } from './components/WeaponDetailModal';
import { UnitDetailModal } from './components/UnitDetailModal';
import { PolicyDetailModal } from './components/PolicyDetailModal';
import { trackVisit } from './utils/tracker';

type TabKey = 'assistant' | 'analyzer' | 'weapons' | 'units' | 'policies' | 'playbook';

const WarRoomShell: React.FC = () => {
  const { mode, setMode, t } = useLanguage();
  const [activeTab, setActiveTab] = useState<TabKey>('assistant');
  const [searchOpen, setSearchOpen] = useState(false);

  const [selectedWeapon, setSelectedWeapon] = useState<Weapon | null>(null);
  const [selectedUnit, setSelectedUnit] = useState<Unit | null>(null);
  const [selectedPolicy, setSelectedPolicy] = useState<Policy | null>(null);

  useEffect(() => {
    trackVisit(mode);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const navItems: {
    key: TabKey;
    icon: React.ReactNode;
    label: { en: string; vi: string };
    badge?: string;
  }[] = [
    { key: 'assistant', icon: <Trophy className="w-4 h-4" />, label: UI_STRINGS.tabs.assistant },
    { key: 'analyzer', icon: <Camera className="w-4 h-4" />, label: UI_STRINGS.tabs.analyzer, badge: '8→2' },
    { key: 'weapons', icon: <Swords className="w-4 h-4" />, label: UI_STRINGS.tabs.weapons, badge: String(ALL_WEAPONS.length) },
    { key: 'units', icon: <Shield className="w-4 h-4" />, label: UI_STRINGS.tabs.units, badge: String(ALL_UNITS.length) },
    { key: 'policies', icon: <BookMarked className="w-4 h-4" />, label: UI_STRINGS.tabs.policies, badge: String(ALL_POLICIES.length) },
    { key: 'playbook', icon: <Compass className="w-4 h-4" />, label: UI_STRINGS.tabs.playbook },
  ];

  const langOptions: { key: LanguageMode; label: string }[] = [
    { key: 'vi', label: 'VI' },
    { key: 'bilingual', label: 'VI / EN' },
    { key: 'en', label: 'EN' },
  ];

  return (
    <div className="min-h-screen flex bg-[#070A0E] text-slate-100 tactical-grid-bg">
      {/* Desktop Left Tactical Rail */}
      <aside className="hidden lg:flex lg:w-64 lg:flex-col lg:fixed lg:inset-y-0 bg-[#0A0F16]/95 backdrop-blur-xl border-r border-slate-800/80 z-30">
        <div className="p-5 border-b border-slate-800/80">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#E9CA7A] to-[#8E651E] p-[1px] shadow-brass-glow shrink-0">
              <div className="w-full h-full rounded-[11px] bg-[#0B1017] flex items-center justify-center">
                <Shield className="w-5 h-5 text-[#E9CA7A]" />
              </div>
            </div>
            <div className="min-w-0">
              <h1 className="text-sm font-extrabold tracking-tight text-white">
                {t(UI_STRINGS.appTitle)}
              </h1>
              <p className="text-[11px] text-[#D4A84E] leading-snug mt-0.5">{t(UI_STRINGS.appSubtitle)}</p>
            </div>
          </div>
        </div>

        <nav className="flex-1 p-3 space-y-1 overflow-y-auto">
          {navItems.map((item) => {
            const isActive = activeTab === item.key;
            return (
              <button
                key={item.key}
                onClick={() => setActiveTab(item.key)}
                className={`w-full flex items-center justify-between gap-2.5 px-3.5 py-2.5 rounded-xl text-xs font-bold transition-all ${
                  isActive
                    ? 'bg-gradient-to-r from-[#D4A84E]/20 to-transparent text-[#F5E4B8] border border-[#D4A84E]/40 shadow-sm'
                    : 'text-slate-400 hover:text-slate-100 hover:bg-slate-800/50 border border-transparent'
                }`}
              >
                <span className="flex items-center gap-2.5 truncate">
                  <span className={isActive ? 'text-[#E9CA7A]' : 'text-slate-500'}>
                    {item.icon}
                  </span>
                  <span className="truncate">{t(item.label)}</span>
                </span>
                {item.badge && (
                  <span
                    className={`text-[10px] font-mono px-1.5 py-0.5 rounded-md ${
                      isActive
                        ? 'bg-[#D4A84E]/25 text-[#F5E4B8]'
                        : 'bg-slate-800/80 text-slate-400'
                    }`}
                  >
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        <div className="p-4 border-t border-slate-800/80 text-[11px] text-slate-500 space-y-1">
          <div className="font-bold text-[#E9CA7A]">Donkden 90k Acres</div>
          <div className="font-semibold text-slate-400">26 Units · 66 Gear · 47 Policies</div>
          <div>EN & VI Official Terminology</div>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 lg:pl-64 flex flex-col min-w-0">
        {/* Sticky Top Command Bar */}
        <header className="sticky top-0 z-20 bg-[#0A0F16]/90 backdrop-blur-xl border-b border-slate-800/80">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 flex items-center justify-between gap-3">
            {/* Mobile Brand */}
            <div className="flex items-center gap-2.5 lg:hidden">
              <div className="w-8 h-8 rounded-lg bg-[#D4A84E]/20 border border-[#D4A84E]/40 flex items-center justify-center">
                <Shield className="w-4 h-4 text-[#E9CA7A]" />
              </div>
              <span className="text-sm font-extrabold text-white truncate">
                {t(UI_STRINGS.appTitle)}
              </span>
            </div>

            <div className="hidden lg:flex items-center gap-2 text-xs font-bold text-[#E9CA7A] bg-[#D4A84E]/10 border border-[#D4A84E]/25 px-3 py-1.5 rounded-xl shrink-0">
              <span>Donkden Edition</span>
            </div>

            {/* Global Command Search Trigger */}
            <button
              onClick={() => setSearchOpen(true)}
              className="flex-1 max-w-md flex items-center justify-between gap-2 px-3.5 py-2 rounded-xl bg-[#070A0E] hover:bg-[#0D131C] border border-slate-800 hover:border-slate-700 text-xs text-slate-400 transition-colors"
            >
              <span className="flex items-center gap-2 truncate">
                <Search className="w-3.5 h-3.5 text-[#D4A84E] shrink-0" />
                <span className="truncate">{t(UI_STRINGS.search.globalTitle)}</span>
              </span>
              <kbd className="hidden sm:inline-block px-1.5 py-0.5 rounded bg-slate-800 text-[10px] font-mono text-slate-300 border border-slate-700">
                Ctrl+K
              </kbd>
            </button>

            {/* 3-State Language Switcher: VI | VI / EN | EN */}
            <div className="flex items-center gap-1 bg-[#070A0E] p-1 rounded-xl border border-slate-800 shrink-0">
              <Languages className="w-3.5 h-3.5 text-[#D4A84E] ml-1.5 mr-0.5 hidden sm:block" />
              {langOptions.map((opt) => (
                <button
                  key={opt.key}
                  onClick={() => setMode(opt.key)}
                  className={`px-2.5 py-1 rounded-lg text-[11px] font-extrabold transition-all ${
                    mode === opt.key
                      ? 'bg-[#D4A84E] text-black shadow-sm'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          {/* Mobile / Tablet Nav */}
          <div className="lg:hidden border-t border-slate-800/70 px-3 py-2 flex flex-wrap items-center gap-1.5">
            {navItems.map((item) => {
              const isActive = activeTab === item.key;
              return (
                <button
                  key={item.key}
                  onClick={() => setActiveTab(item.key)}
                  className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl text-[11px] font-bold transition-all ${
                    isActive
                      ? 'bg-[#D4A84E] text-black'
                      : 'bg-[#0E141D] text-slate-300 border border-slate-800'
                  }`}
                >
                  {item.icon}
                  <span>{t(item.label)}</span>
                </button>
              );
            })}
          </div>
        </header>

        {/* Active View */}
        <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 py-6 pb-20">
          {activeTab === 'assistant' && (
            <ThreePickAssistant
              onSelectWeapon={(w) => setSelectedWeapon(w)}
              onSelectUnit={(u) => setSelectedUnit(u)}
            />
          )}
          {activeTab === 'analyzer' && (
            <WeaponImageAnalyzer
              onSelectWeapon={(w) => setSelectedWeapon(w)}
              onSelectUnit={(u) => setSelectedUnit(u)}
            />
          )}
          {activeTab === 'weapons' && (
            <WeaponsCodex onSelectWeapon={(w) => setSelectedWeapon(w)} />
          )}
          {activeTab === 'units' && (
            <UnitsCodex
              onSelectUnit={(u) => setSelectedUnit(u)}
              onSelectWeapon={(w) => setSelectedWeapon(w)}
            />
          )}
          {activeTab === 'policies' && (
            <PoliciesCodex onSelectPolicy={(p) => setSelectedPolicy(p)} />
          )}
          {activeTab === 'playbook' && <PlaybookView />}
        </main>
      </div>

      {/* Modals */}
      <CommandSearchModal
        open={searchOpen}
        onClose={() => setSearchOpen(false)}
        onSelectWeapon={(w) => setSelectedWeapon(w)}
        onSelectUnit={(u) => setSelectedUnit(u)}
        onSelectPolicy={(p) => setSelectedPolicy(p)}
      />
      <WeaponDetailModal
        weapon={selectedWeapon}
        onClose={() => setSelectedWeapon(null)}
        onSelectUnit={(u) => setSelectedUnit(u)}
      />
      <UnitDetailModal
        unit={selectedUnit}
        onClose={() => setSelectedUnit(null)}
        onSelectWeapon={(w) => setSelectedWeapon(w)}
      />
      <PolicyDetailModal
        policy={selectedPolicy}
        onClose={() => setSelectedPolicy(null)}
        onSelectUnit={(u) => setSelectedUnit(u)}
        onSelectWeapon={(w) => setSelectedWeapon(w)}
      />
    </div>
  );
};

export default function App() {
  return (
    <LanguageProvider>
      <WarRoomShell />
    </LanguageProvider>
  );
}
