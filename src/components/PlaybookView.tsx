import React, { useState } from 'react';
import {
  Calendar,
  Shield,
  Database,
  CheckCircle2,
  Clock,
  Trophy,
  Zap,
  Calculator,
} from 'lucide-react';
import {
  DEVELOPMENT_TIMELINE,
  RESOURCE_TILE_STRATEGIES,
  RESOURCE_YIELD_DATABASE,
  RESOURCE_DIFFICULTY_MATRIX,
  BATTLE_RULES,
  COUNTER_DECKING_TABLE,
} from '../data/tkGuide';
import { useLanguage } from '../i18n/LanguageContext';

type PlaybookTab = 'timeline' | 'tiles' | 'yields' | 'rules' | 'counter' | 'score';

export const PlaybookView: React.FC = () => {
  const { t, primaryLang } = useLanguage();
  const [subTab, setSubTab] = useState<PlaybookTab>('timeline');
  const [yieldFilter, setYieldFilter] = useState<'all' | 'measured' | 'estimated'>('all');
  const [marchSec, setMarchSec] = useState<number>(40);

  const filteredYields = RESOURCE_YIELD_DATABASE.filter((item) => {
    if (yieldFilter === 'measured') return item.isMeasured;
    if (yieldFilter === 'estimated') return !item.isMeasured;
    return true;
  });

  // Approximate formula matching the TK counter-decking table (~0.77 * sec)
  const exactMatch = COUNTER_DECKING_TABLE.find((row) => row.marchSeconds === marchSec);
  const estimatedHp = exactMatch ? exactMatch.towerHp : Math.max(1, Math.round(marchSec * 0.77));

  const subTabs: { id: PlaybookTab; icon: React.ReactNode; label: { en: string; vi: string } }[] = [
    { id: 'timeline', icon: <Calendar className="w-4 h-4" />, label: { en: 'Opening Timeline', vi: 'Lịch Trình Khai Hoang' } },
    { id: 'tiles', icon: <Shield className="w-4 h-4" />, label: { en: 'Tile Comps', vi: 'Đội Hình Ăn Đất' } },
    { id: 'yields', icon: <Database className="w-4 h-4" />, label: { en: 'Tile Yields', vi: 'Sản Lượng Đất' } },
    { id: 'rules', icon: <CheckCircle2 className="w-4 h-4" />, label: { en: '11 War Rules', vi: '11 Quy Tắc Chiến Trường' } },
    { id: 'counter', icon: <Clock className="w-4 h-4" />, label: { en: 'Anti-Gatekeep Calc', vi: 'Tính Giây Kẹp Cửa' } },
    { id: 'score', icon: <Trophy className="w-4 h-4" />, label: { en: 'Loss Score Formula', vi: 'Công Thức Điểm Tổn Thất' } },
  ];

  return (
    <div className="space-y-6">
      {/* Banner */}
      <div className="rounded-3xl bg-gradient-to-r from-[#141D2B] via-[#0F1622] to-[#0B1018] border border-[#D4A84E]/30 p-5 sm:p-6 shadow-tactical">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
          <div>
            <h2 className="text-xl sm:text-2xl font-extrabold text-white">
              {primaryLang === 'en'
                ? 'TK Grand Tactical Playbook & Calculators'
                : 'Bách Khoa Chiến Thuật Thực Chiến & Bảng Tính TK'}
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 mt-1">
              {primaryLang === 'en'
                ? 'Day 1–3 build targets, Hell 1–2 farming comps, measured tile yields, 11 alliance war rules & march timing.'
                : 'Lịch trình phát triển Ngày 1–3, đội hình ăn đất Địa Ngục 1–2, bảng sản lượng, 11 quân quy và tính giây kẹp cửa.'}
            </p>
          </div>
          <span className="text-xs font-bold px-3 py-1.5 rounded-full bg-[#D4A84E]/15 text-[#E9CA7A] border border-[#D4A84E]/35 shrink-0">
            H1 = Hell 1 · H2 = Hell 2
          </span>
        </div>
      </div>

      {/* Sub-tab Strip */}
      <div className="flex flex-wrap gap-2">
        {subTabs.map((st) => (
          <button
            key={st.id}
            onClick={() => setSubTab(st.id)}
            className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-bold border transition-all ${
              subTab === st.id
                ? 'bg-[#D4A84E] text-black border-[#E9CA7A] shadow-brass-glow'
                : 'bg-[#0E141D] text-slate-300 border-slate-800 hover:border-slate-600'
            }`}
          >
            {st.icon}
            <span>{t(st.label)}</span>
          </button>
        ))}
      </div>

      {/* Sub-tab Content */}
      {subTab === 'timeline' && (
        <div className="space-y-4">
          <div className="bg-[#D4A84E]/10 border border-[#D4A84E]/35 rounded-2xl p-4 space-y-1.5">
            <h4 className="text-xs sm:text-sm font-extrabold text-[#E9CA7A] flex items-center gap-1.5">
              <Zap className="w-4 h-4" />
              <span>
                {primaryLang === 'en'
                  ? 'Pro Trick: Free Catapult Healing Before Capital Lv.10'
                  : 'Mẹo Thực Chiến: Hồi Máu Đại Nỏ Xa Miễn Phí Trước Thành Chính Cấp 10'}
              </span>
            </h4>
            <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
              {primaryLang === 'en'
                ? 'Pick Armor Mastery or Lv.1 Power policy (or Grade-7 Huang Gai in Hero Hall Lv.1). Entering battle raises max HP cap from 50 to 60 and reverts afterward—effectively healing +10 HP per tile for free!'
                : 'Chọn chính sách cộng máu đầu trận (hoặc tướng Hoàng Cái bậc 7 ở Anh Hùng Điện cấp 1). Khi vào trận giới hạn máu tăng 50 → 60 rồi tụt lại 50 sau trận, giúp hồi miễn phí +10 máu sau mỗi ô đất!'}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {DEVELOPMENT_TIMELINE.map((item, idx) => (
              <div
                key={idx}
                className="bg-[#0E141D] border border-slate-800 rounded-2xl p-5 space-y-3"
              >
                <div className="text-base font-extrabold text-[#E9CA7A] border-b border-slate-800 pb-2">
                  {t(item.day)}
                </div>
                <ul className="space-y-1.5">
                  {item.targets.map((tgt, i) => (
                    <li key={i} className="text-xs text-slate-200 flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 shrink-0" />
                      <span>{t(tgt)}</span>
                    </li>
                  ))}
                </ul>
                <p className="text-xs text-slate-400 leading-relaxed pt-2 border-t border-slate-800/80">
                  {t(item.notes)}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}

      {subTab === 'tiles' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {RESOURCE_TILE_STRATEGIES.map((tile, idx) => (
            <div
              key={idx}
              className="bg-[#0E141D] border border-slate-800 rounded-2xl p-5 space-y-3"
            >
              <div className="flex items-start justify-between gap-2 border-b border-slate-800 pb-2.5">
                <div>
                  <h4 className="text-base font-extrabold text-white">{t(tile.tileType)}</h4>
                  <span className="text-xs text-slate-400">{t(tile.level)}</span>
                </div>
                <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-emerald-500/15 text-emerald-300 border border-emerald-500/30">
                  {t(tile.yieldComparison)}
                </span>
              </div>

              <div className="space-y-1.5 text-xs">
                <p>
                  <strong className="text-[#E9CA7A]">
                    {primaryLang === 'en' ? 'Drops: ' : 'Rơi đồ: '}
                  </strong>
                  <span className="text-slate-200">{t(tile.drops)}</span>
                </p>
                <p>
                  <strong className="text-sky-300">
                    {primaryLang === 'en' ? 'Lineup: ' : 'Đội hình: '}
                  </strong>
                  <span className="text-slate-200 font-semibold">{t(tile.composition)}</span>
                </p>
                <p>
                  <strong className="text-emerald-300">
                    {primaryLang === 'en' ? 'Execution: ' : 'Cách đánh: '}
                  </strong>
                  <span className="text-slate-200">{t(tile.tactic)}</span>
                </p>
                <p className="text-slate-400 pt-1 border-t border-slate-800/70">{t(tile.notes)}</p>
              </div>
            </div>
          ))}
        </div>
      )}

      {subTab === 'yields' && (
        <div className="space-y-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
            {RESOURCE_DIFFICULTY_MATRIX.map((d, i) => (
              <div
                key={i}
                className="bg-[#0E141D] border border-slate-800 rounded-2xl p-3.5 space-y-2"
              >
                <div className="text-xs font-extrabold text-[#E9CA7A]">{t(d.tierName)}</div>
                <div className="flex flex-wrap gap-1">
                  {d.variants.map((v, j) => (
                    <span
                      key={j}
                      className="text-[10px] px-1.5 py-0.5 rounded bg-slate-800 text-slate-300"
                    >
                      {t(v)}
                    </span>
                  ))}
                </div>
                <p className="text-[11px] text-slate-400 leading-relaxed">{t(d.description)}</p>
              </div>
            ))}
          </div>

          <div className="bg-[#0E141D] border border-slate-800 rounded-2xl overflow-hidden">
            <div className="p-4 border-b border-slate-800 flex flex-wrap items-center justify-between gap-2">
              <span className="text-sm font-bold text-white">
                {primaryLang === 'en' ? 'Resource Tile Yield Table' : 'Bảng Sản Lượng Tài Nguyên'}
              </span>
              <div className="flex gap-1.5">
                {(['all', 'measured', 'estimated'] as const).map((f) => (
                  <button
                    key={f}
                    onClick={() => setYieldFilter(f)}
                    className={`px-3 py-1 rounded-lg text-xs font-bold ${
                      yieldFilter === f
                        ? 'bg-[#D4A84E] text-black'
                        : 'bg-[#070A0E] text-slate-400 border border-slate-800'
                    }`}
                  >
                    {f === 'all'
                      ? primaryLang === 'en'
                        ? 'All'
                        : 'Tất cả'
                      : f === 'measured'
                      ? primaryLang === 'en'
                        ? 'Measured'
                        : 'Thực đo'
                      : primaryLang === 'en'
                      ? 'Estimated'
                      : 'Ước tính'}
                  </button>
                ))}
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-[#090D13] text-slate-400 border-b border-slate-800">
                  <tr>
                    <th className="p-3">{primaryLang === 'en' ? 'Plot' : 'Loại Đất'}</th>
                    <th className="p-3">{primaryLang === 'en' ? 'Difficulty' : 'Độ Khó'}</th>
                    <th className="p-3 font-mono">{primaryLang === 'en' ? 'Food' : 'Lương'}</th>
                    <th className="p-3 font-mono">{primaryLang === 'en' ? 'Wood' : 'Gỗ'}</th>
                    <th className="p-3 font-mono">{primaryLang === 'en' ? 'Stone' : 'Đá'}</th>
                    <th className="p-3">{primaryLang === 'en' ? 'Source' : 'Loại Số Liệu'}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/80">
                  {filteredYields.map((row, idx) => (
                    <tr key={idx} className="hover:bg-[#131C28]">
                      <td className="p-3 font-bold text-slate-100">{t(row.tileName)}</td>
                      <td className="p-3 text-slate-300">{t(row.difficultyVariant)}</td>
                      <td className="p-3 font-mono text-emerald-400">{row.food}</td>
                      <td className="p-3 font-mono text-amber-300">{row.wood}</td>
                      <td className="p-3 font-mono text-sky-300">{row.stone}</td>
                      <td className="p-3">
                        <span
                          className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                            row.isMeasured
                              ? 'bg-emerald-500/20 text-emerald-300'
                              : 'bg-slate-800 text-slate-400'
                          }`}
                        >
                          {row.isMeasured
                            ? primaryLang === 'en'
                              ? 'Measured'
                              : 'Thực đo'
                            : primaryLang === 'en'
                            ? 'Estimated'
                            : 'Ước tính'}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {subTab === 'rules' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {BATTLE_RULES.map((rule, i) => (
            <div
              key={i}
              className="bg-[#0E141D] border border-slate-800 rounded-2xl p-4 flex items-start gap-3"
            >
              <span className="w-7 h-7 rounded-xl bg-[#D4A84E]/20 text-[#E9CA7A] font-mono font-bold text-xs flex items-center justify-center shrink-0">
                {i + 1}
              </span>
              <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">{t(rule)}</p>
            </div>
          ))}
        </div>
      )}

      {subTab === 'counter' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          <div className="bg-[#0E141D] border border-slate-800 rounded-2xl p-5 space-y-4">
            <h3 className="text-base font-extrabold text-[#E9CA7A] flex items-center gap-2">
              <Calculator className="w-4 h-4" />
              <span>
                {primaryLang === 'en'
                  ? 'Interactive March-Time vs Tower HP Helper'
                  : 'Bảng Tính Nhanh Giây Hành Quân ↔ Máu Chòi'}
              </span>
            </h3>
            <p className="text-xs text-slate-300 leading-relaxed">
              {primaryLang === 'en'
                ? 'Adjust your remaining march seconds to check the target tower HP threshold when counter-gatekeeping or reinforcing:'
                : 'Kéo hoặc nhập số giây hành quân còn lại để xem ngưỡng máu chòi/tháp tương ứng khi căn kẹp cửa hoặc tiếp viện:'}
            </p>

            <div className="bg-[#070A0E] border border-slate-800 rounded-2xl p-4 space-y-3">
              <div className="flex items-center justify-between text-xs">
                <span className="text-slate-400">
                  {primaryLang === 'en' ? 'March Time (Seconds):' : 'Số giây hành quân:'}
                </span>
                <span className="text-lg font-mono font-extrabold text-[#E9CA7A]">{marchSec}s</span>
              </div>
              <input
                type="range"
                min={20}
                max={60}
                value={marchSec}
                onChange={(e) => setMarchSec(Number(e.target.value))}
                className="w-full accent-[#D4A84E]"
              />
              <div className="pt-2 border-t border-slate-800 flex items-center justify-between">
                <span className="text-xs text-slate-300">
                  {primaryLang === 'en' ? 'Target Tower HP:' : 'Máu chòi tương ứng:'}
                </span>
                <span className="text-xl font-mono font-extrabold text-emerald-400">
                  {estimatedHp} HP
                </span>
              </div>
            </div>
          </div>

          <div className="bg-[#0E141D] border border-slate-800 rounded-2xl overflow-hidden">
            <div className="p-4 border-b border-slate-800 font-bold text-sm text-white">
              {primaryLang === 'en'
                ? 'TK Verified Reference Table (36s – 43s)'
                : 'Bảng Chuẩn Thực Chiến TK (36s – 43s)'}
            </div>
            <table className="w-full text-xs text-left">
              <thead className="bg-[#090D13] text-slate-400 border-b border-slate-800">
                <tr>
                  <th className="p-3">{primaryLang === 'en' ? 'March Seconds' : 'Giây Hành Quân'}</th>
                  <th className="p-3">{primaryLang === 'en' ? 'Tower HP' : 'Máu Chòi Tương Ứng'}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800">
                {COUNTER_DECKING_TABLE.map((row) => (
                  <tr key={row.marchSeconds} className="hover:bg-[#131C28]">
                    <td className="p-3 font-mono font-bold text-[#E9CA7A]">{row.marchSeconds}s</td>
                    <td className="p-3 font-mono font-bold text-emerald-400">{row.towerHp}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {subTab === 'score' && (
        <div className="bg-[#0E141D] border border-slate-800 rounded-3xl p-6 space-y-4">
          <h3 className="text-lg font-extrabold text-[#E9CA7A] flex items-center gap-2">
            <Trophy className="w-5 h-5" />
            <span>
              {primaryLang === 'en'
                ? 'Battle Loss & Contribution Score Mechanics'
                : 'Cơ Chế Tính Điểm Chiến Công & Tổn Thất'}
            </span>
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs sm:text-sm text-slate-200 leading-relaxed">
            <div className="bg-[#090D13] border border-slate-800 rounded-2xl p-4 space-y-2">
              <h4 className="font-bold text-emerald-400">
                {primaryLang === 'en' ? 'Efficiency Principle' : 'Nguyên Tắc Tối Ưu Tổn Thất'}
              </h4>
              <p>
                {primaryLang === 'en'
                  ? 'High-cost squads (Heavy Shield 140%, Hammer & Shield) inflict heavy resource drain when wiped in suboptimal defense slots. Always trade disposable squads on defensive tiles and commit forged squads where you hold type & policy advantages.'
                  : 'Lính đắt tiền (Trọng Thuẫn 140%, Chùy Thuẫn) nếu chết ở ô thủ bất lợi sẽ tiêu hao cực nhiều tài nguyên hồi quân. Luôn dùng lính thường lót ô thủ và chỉ tung quân rèn chuẩn khi có lợi thế khắc chế & chính sách.'}
              </p>
            </div>
            <div className="bg-[#090D13] border border-slate-800 rounded-2xl p-4 space-y-2">
              <h4 className="font-bold text-sky-400">
                {primaryLang === 'en' ? 'PvE vs PvP ROI Benchmark' : 'Mốc Lời Lỗ PvE (Địa Ngục 2 vs Đất 4)'}
              </h4>
              <p>
                {primaryLang === 'en'
                  ? 'Hell 2 drops guaranteed Nails & Scrolls with minimal Shield losses (3–4 units), whereas Lv.4 Hard tiles only increase raw resource yield by ~9.1% while spiking troop casualties dramatically.'
                  : 'Địa Ngục 2 chắc chắn rơi Đinh/Cuộn mà chỉ chết 3–4 lính thuẫn; trong khi Đất Cấp 4 sản lượng chỉ hơn khoảng 9.1% nhưng tỷ lệ hao quân tăng vọt.'}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
