import React, { useState, useEffect, useRef } from 'react';
import {
  Camera,
  Upload,
  Sparkles,
  CheckCircle2,
  PlusCircle,
  Settings,
  Loader2,
  FileText,
  Check,
  Swords,
  Layers,
  X,
  Wand2,
} from 'lucide-react';
import { EXCLUSIVE_WEAPONS, NORMAL_WEAPONS } from '../data/weapons';
import { ALL_UNITS } from '../data/units';
import { Weapon } from '../types/weapon';
import { Unit } from '../types/unit';
import {
  ALL_42_AFFIXES,
  getAffixByWeaponId,
  detectExclusiveWeaponFromText,
  detectNormalAffixesFromText,
} from '../utils/affixMapper';
import { useLanguage } from '../i18n/LanguageContext';
import { UI_STRINGS } from '../i18n/translations';
import { BilingualName } from './BilingualLabel';

interface WeaponImageAnalyzerProps {
  onSelectWeapon: (weapon: Weapon) => void;
  onSelectUnit: (unit: Unit) => void;
}

type OcrLang = 'eng' | 'vie' | 'chi_tra';

interface VisionConfig {
  apiKey: string;
  model: string;
  ocrLang: OcrLang;
}

export const WeaponImageAnalyzer: React.FC<WeaponImageAnalyzerProps> = ({
  onSelectWeapon,
  onSelectUnit,
}) => {
  const { t, nameOf, primaryLang } = useLanguage();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [selectedExId, setSelectedExId] = useState<string>('ex-two-handed-sword');
  const [checkedIds, setCheckedIds] = useState<string[]>([
    'norm-rattan-shield',
    'norm-leech-sword',
    'norm-time-flag',
    'norm-lethal-umbrella',
    'norm-helmet-of-calmness',
    'norm-mace',
    'norm-chainmail',
    'norm-crescent-blade',
  ]);

  const [pastedImage, setPastedImage] = useState<string | null>(null);
  const [rawText, setRawText] = useState<string>('');
  const [isScanning, setIsScanning] = useState(false);
  const [scanStatus, setScanStatus] = useState<string>('');
  const [settingsOpen, setSettingsOpen] = useState(false);

  const [visionConfig, setVisionConfig] = useState<VisionConfig>(() => {
    try {
      const saved = localStorage.getItem('nta_vision_config');
      if (saved) return JSON.parse(saved);
    } catch {
      // ignore invalid storage
    }
    return {
      apiKey: '',
      model: 'gemini-2.0-flash',
      ocrLang: 'eng',
    };
  });

  const saveVisionConfig = (next: VisionConfig) => {
    setVisionConfig(next);
    localStorage.setItem('nta_vision_config', JSON.stringify(next));
  };

  const selectedEx =
    EXCLUSIVE_WEAPONS.find((w) => w.id === selectedExId) || EXCLUSIVE_WEAPONS[0];
  const matchedUnit = ALL_UNITS.find((u) => u.id === selectedEx.exclusiveUnitId);

  const scoreAffix = (weaponId: string, unit?: Unit) => {
    if (!unit) {
      return {
        score: 20,
        tier: 'usable' as const,
        reason: { en: 'General Common Equipment', vi: 'Trang bị thường đa dụng' },
      };
    }

    if (unit.guide.requiredAffixIds.includes(weaponId)) {
      return {
        score: 100,
        tier: 'required' as const,
        reason: {
          en: 'Core Mandatory Affix in TK Meta Guide',
          vi: 'Dòng Bắt Buộc cốt lõi theo cẩm nang TK',
        },
      };
    }

    if (unit.guide.avoidAffixIds?.includes(weaponId)) {
      return {
        score: 5,
        tier: 'avoid' as const,
        reason: {
          en: 'Low efficiency / Not recommended for this unit',
          vi: 'Hiệu suất thấp / Không khuyên dùng cho binh chủng này',
        },
      };
    }

    if (unit.guide.recommendedAffixIds.includes(weaponId)) {
      return {
        score: 70,
        tier: 'recommended' as const,
        reason: {
          en: 'High-synergy Recommended Affix',
          vi: 'Dòng Khuyên Dùng phối hợp cực tốt',
        },
      };
    }

    return {
      score: 25,
      tier: 'usable' as const,
      reason: {
        en: 'Situational / Filler Affix',
        vi: 'Dòng phụ / dùng tạm được',
      },
    };
  };

  const applyDetectedText = (text: string) => {
    setRawText(text);
    const detectedEx = detectExclusiveWeaponFromText(text);
    if (detectedEx) {
      setSelectedExId(detectedEx.id);
    }
    const detected8 = detectNormalAffixesFromText(text);
    if (detected8.length > 0) {
      setCheckedIds(detected8);
    }
  };

  const runImageAnalysis = async (dataUrl: string) => {
    setIsScanning(true);
    setScanStatus(
      primaryLang === 'en'
        ? 'Scanning screenshot...'
        : 'Đang phân tích ảnh chụp...'
    );

    const apiKey = visionConfig.apiKey.trim();
    if (apiKey) {
      try {
        const base64Data = dataUrl.replace(/^data:image\/\w+;base64,/, '');
        const mimeMatch = dataUrl.match(/^data:(image\/\w+);base64,/);
        const mimeType = mimeMatch ? mimeMatch[1] : 'image/png';
        const prompt =
          'Extract all visible text verbatim from this Ninety Thousand Acres weapon forging/smelting screenshot, including the Exclusive Weapon name, unit name, 8 rolled equipment effect lines, and skill description.';

        const controller = new AbortController();
        const timeout = setTimeout(() => controller.abort(), 18000);
        const res = await fetch(
          `https://generativelanguage.googleapis.com/v1beta/models/${visionConfig.model || 'gemini-2.0-flash'}:generateContent?key=${encodeURIComponent(apiKey)}`,
          {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            signal: controller.signal,
            body: JSON.stringify({
              contents: [
                {
                  parts: [
                    { text: prompt },
                    { inline_data: { mime_type: mimeType, data: base64Data } },
                  ],
                },
              ],
            }),
          }
        );
        clearTimeout(timeout);

        if (res.ok) {
          const json = await res.json();
          const extracted = json.candidates?.[0]?.content?.parts?.[0]?.text || '';
          if (extracted) {
            applyDetectedText(extracted);
            setScanStatus(
              primaryLang === 'en'
                ? 'Gemini Vision scan complete & matched!'
                : 'Đã quét bằng Gemini Vision và đối chiếu thành công!'
            );
            setIsScanning(false);
            return;
          }
        }
      } catch {
        // Fall through to local Tesseract OCR
      }
    }

    try {
      setScanStatus(
        primaryLang === 'en'
          ? `Running local browser OCR (${visionConfig.ocrLang})...`
          : `Đang chạy OCR cục bộ trên trình duyệt (${visionConfig.ocrLang})...`
      );
      const { createWorker } = await import('tesseract.js');
      const worker = await createWorker(visionConfig.ocrLang);
      const ret = await worker.recognize(dataUrl);
      await worker.terminate();
      const text = ret.data.text || '';
      applyDetectedText(text);
      setScanStatus(
        primaryLang === 'en'
          ? 'Local OCR complete! Verify or refine the 8 slots below.'
          : 'OCR cục bộ hoàn tất! Kiểm tra hoặc chỉnh thêm trong 8 ô bên dưới.'
      );
    } catch {
      setScanStatus(
        primaryLang === 'en'
          ? 'Image loaded. Select the 8 rolled gear icons below.'
          : 'Đã tải ảnh. Bạn có thể bấm chọn trực tiếp 8 trang bị bên dưới.'
      );
    } finally {
      setIsScanning(false);
    }
  };

  useEffect(() => {
    const onPaste = (e: ClipboardEvent) => {
      const items = e.clipboardData?.items;
      if (!items) return;
      for (let i = 0; i < items.length; i++) {
        if (items[i].type.includes('image')) {
          const file = items[i].getAsFile();
          if (!file) continue;
          const reader = new FileReader();
          reader.onload = (ev) => {
            const result = ev.target?.result;
            if (typeof result === 'string') {
              setPastedImage(result);
              runImageAnalysis(result);
            }
          };
          reader.readAsDataURL(file);
          break;
        }
      }
    };
    window.addEventListener('paste', onPaste);
    return () => window.removeEventListener('paste', onPaste);
  });

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      const result = ev.target?.result;
      if (typeof result === 'string') {
        setPastedImage(result);
        runImageAnalysis(result);
      }
    };
    reader.readAsDataURL(file);
  };

  const toggleWeaponId = (weaponId: string) => {
    setCheckedIds((prev) => {
      if (prev.includes(weaponId)) {
        return prev.length > 1 ? prev.filter((id) => id !== weaponId) : prev;
      }
      if (prev.length >= 8) {
        return [...prev.slice(0, 7), weaponId];
      }
      return [...prev, weaponId];
    });
  };

  const active8 = checkedIds.slice(0, 8);
  const scored8 = active8
    .map((id) => ({
      id,
      weapon: NORMAL_WEAPONS.find((w) => w.id === id),
      affix: getAffixByWeaponId(id),
      ...scoreAffix(id, matchedUnit),
    }))
    .sort((a, b) => b.score - a.score);

  const top2 = scored8.slice(0, 2);

  const missingCoreIds = (matchedUnit?.guide.requiredAffixIds || []).filter(
    (reqId) => !active8.includes(reqId)
  );

  const tierBadgeClass = (tier: 'required' | 'recommended' | 'usable' | 'avoid') => {
    if (tier === 'required') return 'bg-[#D4A84E]/25 text-[#F5E4B8] border-[#D4A84E]/45';
    if (tier === 'recommended') return 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40';
    if (tier === 'avoid') return 'bg-rose-500/20 text-rose-300 border-rose-500/40';
    return 'bg-slate-800 text-slate-300 border-slate-700';
  };

  const tierLabel = (tier: 'required' | 'recommended' | 'usable' | 'avoid') => {
    if (tier === 'required') return t(UI_STRINGS.analyzer.tierRequired);
    if (tier === 'recommended') return t(UI_STRINGS.analyzer.tierRecommended);
    if (tier === 'avoid') return t(UI_STRINGS.analyzer.tierAvoid);
    return t(UI_STRINGS.analyzer.tierUsable);
  };

  return (
    <div className="space-y-6">
      {/* Settings Modal */}
      {settingsOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setSettingsOpen(false)}
        >
          <div
            className="w-full max-w-md bg-[#0F151E] border border-slate-700 rounded-3xl p-6 space-y-4 shadow-tactical animate-modal"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <h3 className="font-bold text-[#E9CA7A] flex items-center gap-2 text-base">
                <Settings className="w-4 h-4" />
                <span>{t(UI_STRINGS.analyzer.apiSettings)}</span>
              </h3>
              <button
                onClick={() => setSettingsOpen(false)}
                className="p-1.5 rounded-lg text-slate-400 hover:text-white"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-3 text-xs">
              <div>
                <label className="block font-bold text-slate-300 mb-1">
                  {primaryLang === 'en'
                    ? 'Optional Gemini API Key (for AI screenshot OCR)'
                    : 'Gemini API Key (tùy chọn cho AI đọc ảnh)'}
                </label>
                <input
                  type="password"
                  value={visionConfig.apiKey}
                  onChange={(e) =>
                    saveVisionConfig({ ...visionConfig, apiKey: e.target.value })
                  }
                  placeholder="AIza..."
                  className="w-full bg-[#070A0E] border border-slate-700 rounded-xl px-3 py-2 text-slate-100 font-mono focus:outline-none focus:border-[#D4A84E]"
                />
                <p className="text-[11px] text-slate-400 mt-1">
                  {primaryLang === 'en'
                    ? 'Stored locally in your browser only. Leave blank to use free offline Tesseract OCR + visual gear picker.'
                    : 'Chỉ lưu cục bộ trên trình duyệt của bạn. Bỏ trống để dùng OCR miễn phí + bảng chọn icon.'}
                </p>
              </div>

              <div>
                <label className="block font-bold text-slate-300 mb-1">
                  {primaryLang === 'en' ? 'Offline OCR Language' : 'Ngôn Ngữ Quét OCR Cục Bộ'}
                </label>
                <select
                  value={visionConfig.ocrLang}
                  onChange={(e) =>
                    saveVisionConfig({ ...visionConfig, ocrLang: e.target.value as OcrLang })
                  }
                  className="w-full bg-[#070A0E] border border-slate-700 rounded-xl px-3 py-2 text-slate-100 focus:outline-none focus:border-[#D4A84E]"
                >
                  <option value="eng">English (eng)</option>
                  <option value="vie">Tiếng Việt (vie)</option>
                  <option value="chi_tra">Traditional Chinese (chi_tra)</option>
                </select>
              </div>
            </div>

            <div className="flex justify-end pt-2">
              <button
                onClick={() => setSettingsOpen(false)}
                className="px-5 py-2 rounded-xl bg-[#D4A84E] hover:brightness-110 text-black font-extrabold text-xs"
              >
                {t(UI_STRINGS.common.close)}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Header Banner */}
      <div className="rounded-3xl bg-gradient-to-r from-[#141D2B] via-[#0F1622] to-[#0B1018] border border-[#D4A84E]/30 p-5 sm:p-6 flex flex-col md:flex-row md:items-center justify-between gap-4 shadow-tactical">
        <div className="space-y-1.5">
          <div className="flex items-center gap-2">
            <Camera className="w-5 h-5 text-[#E9CA7A]" />
            <h2 className="text-xl sm:text-2xl font-extrabold text-white">
              {t(UI_STRINGS.analyzer.title)}
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-slate-300 max-w-3xl">
            {t(UI_STRINGS.analyzer.subtitle)}
          </p>
        </div>

        <button
          onClick={() => setSettingsOpen(true)}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#090D13] hover:bg-slate-800 border border-slate-700 text-xs font-bold text-slate-200 shrink-0"
        >
          <Settings className="w-4 h-4 text-[#E9CA7A]" />
          <span>{t(UI_STRINGS.analyzer.apiSettings)}</span>
        </button>
      </div>

      {/* Main 2-Column Workspace */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left: Input & Exclusive Weapon Selector */}
        <div className="lg:col-span-5 space-y-5">
          {/* Step 1: Screenshot / Text Input */}
          <div className="bg-[#0E141D] border border-slate-800 rounded-3xl p-5 space-y-4 shadow-md">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <span className="text-sm font-bold text-slate-100">
                {t(UI_STRINGS.analyzer.step1)}
              </span>
              {isScanning && <Loader2 className="w-4 h-4 text-[#E9CA7A] animate-spin" />}
            </div>

            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={handleFileUpload}
              className="hidden"
            />

            <div
              onClick={() => fileInputRef.current?.click()}
              className={`border-2 border-dashed rounded-2xl p-5 text-center cursor-pointer transition-all min-h-[160px] flex flex-col items-center justify-center ${
                pastedImage
                  ? 'border-[#D4A84E]/50 bg-[#070A0E]'
                  : 'border-slate-700 hover:border-[#D4A84E]/50 bg-[#070A0E]/60'
              }`}
            >
              {pastedImage ? (
                <div className="space-y-2 w-full">
                  <img
                    src={pastedImage}
                    alt="Screenshot"
                    className="max-h-48 mx-auto rounded-xl object-contain border border-slate-700"
                  />
                  {scanStatus && (
                    <p className="text-[11px] font-bold text-emerald-400">{scanStatus}</p>
                  )}
                </div>
              ) : (
                <div className="space-y-2">
                  <Upload className="w-8 h-8 text-[#E9CA7A] mx-auto" />
                  <p className="text-xs font-bold text-slate-200">
                    {t(UI_STRINGS.analyzer.dropHint)}
                  </p>
                  <p className="text-[11px] text-slate-500">
                    EN · VI · ZH OCR ({visionConfig.ocrLang})
                  </p>
                </div>
              )}
            </div>

            <div className="space-y-2">
              <label className="text-xs font-semibold text-slate-400 flex items-center gap-1.5">
                <FileText className="w-3.5 h-3.5 text-[#E9CA7A]" />
                <span>{t(UI_STRINGS.analyzer.pasteTextLabel)}</span>
              </label>
              <textarea
                rows={3}
                value={rawText}
                onChange={(e) => setRawText(e.target.value)}
                placeholder="e.g. Two-handed Sword, Rattan Shield, Leech Sword, Time Flag..."
                className="w-full bg-[#070A0E] border border-slate-700 rounded-xl p-3 text-xs text-slate-200 placeholder-slate-600 focus:outline-none focus:border-[#D4A84E]"
              />
              <button
                onClick={() => applyDetectedText(rawText)}
                disabled={!rawText.trim()}
                className="w-full py-2 rounded-xl bg-slate-800 hover:bg-slate-700 disabled:opacity-40 text-xs font-bold text-[#F5E4B8] inline-flex items-center justify-center gap-1.5 transition-colors"
              >
                <Wand2 className="w-3.5 h-3.5" />
                <span>
                  {primaryLang === 'en' ? 'Parse Text into 8 Slots' : 'Phân Tích Văn Bản Vào 8 Ô'}
                </span>
              </button>
            </div>
          </div>

          {/* Step 2: Exclusive Weapon Selector & Unit Profile */}
          <div className="bg-[#0E141D] border border-slate-800 rounded-3xl p-5 space-y-4 shadow-md">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <span className="text-sm font-bold text-[#E9CA7A] flex items-center gap-2">
                <Swords className="w-4 h-4" />
                <span>{t(UI_STRINGS.analyzer.step2)}</span>
              </span>
            </div>

            <select
              value={selectedExId}
              onChange={(e) => setSelectedExId(e.target.value)}
              className="w-full bg-[#070A0E] border border-slate-700 rounded-xl px-3 py-2.5 text-sm font-bold text-[#F5E4B8] focus:outline-none focus:border-[#D4A84E]"
            >
              {EXCLUSIVE_WEAPONS.map((ex) => {
                const u = ALL_UNITS.find((unit) => unit.id === ex.exclusiveUnitId);
                return (
                  <option key={ex.id} value={ex.id}>
                    {nameOf(ex.name)} — {u ? nameOf(u.name) : ''}
                  </option>
                );
              })}
            </select>

            <div className="bg-[#070A0E] border border-slate-800 rounded-2xl p-3.5 flex items-center gap-3.5">
              <img
                src={selectedEx.imagePath}
                alt={nameOf(selectedEx.name)}
                className="w-12 h-12 rounded-xl bg-[#0E141D] border border-[#D4A84E]/35 p-1 object-contain cursor-pointer"
                onClick={() => onSelectWeapon(selectedEx)}
              />
              <div className="min-w-0 flex-1">
                <BilingualName
                  name={selectedEx.name}
                  inline
                  className="text-sm font-extrabold text-white"
                />
                {matchedUnit && (
                  <button
                    onClick={() => onSelectUnit(matchedUnit)}
                    className="block text-xs font-semibold text-emerald-400 hover:underline mt-0.5"
                  >
                    {nameOf(matchedUnit.name)} →
                  </button>
                )}
              </div>
            </div>

            {matchedUnit && (
              <p className="text-xs text-slate-300 leading-relaxed bg-[#090D13] border border-slate-800 rounded-xl p-3">
                {t(matchedUnit.guide.positioning)}
              </p>
            )}
          </div>
        </div>

        {/* Right: Verdict + Visual 42-Gear Picker */}
        <div className="lg:col-span-7 space-y-5">
          {/* Step 4 (Top Highlight): Top 2 Picks & Smelting Gaps */}
          <div className="bg-[#0E141D] border border-[#D4A84E]/35 rounded-3xl p-5 space-y-4 shadow-tactical">
            <h3 className="text-base font-extrabold text-[#E9CA7A] flex items-center gap-2 border-b border-slate-800 pb-3">
              <Sparkles className="w-4 h-4" />
              <span>{t(UI_STRINGS.analyzer.step4)}</span>
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Top 2 Keep */}
              <div className="bg-[#090D13] border border-[#D4A84E]/30 rounded-2xl p-4 space-y-3">
                <span className="text-xs font-extrabold text-[#E9CA7A] block">
                  ★ {t(UI_STRINGS.analyzer.keepTop2)}
                </span>
                <div className="space-y-2.5">
                  {top2.map((item, i) => (
                    <div
                      key={item.id}
                      onClick={() => item.weapon && onSelectWeapon(item.weapon)}
                      className="p-3 rounded-xl bg-[#111822] hover:bg-[#16202D] border border-[#D4A84E]/35 cursor-pointer transition-colors space-y-1.5"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex items-center gap-2 min-w-0">
                          <span className="text-xs font-black text-[#E9CA7A]">#{i + 1}</span>
                          {item.weapon && (
                            <img
                              src={item.weapon.imagePath}
                              alt=""
                              className="w-6 h-6 object-contain shrink-0"
                            />
                          )}
                          <span className="text-xs font-bold text-white">
                            {item.weapon ? nameOf(item.weapon.name) : item.id}
                          </span>
                        </div>
                        <span
                          className={`text-[10px] font-bold px-2 py-0.5 rounded-full border shrink-0 ${tierBadgeClass(
                            item.tier
                          )}`}
                        >
                          {tierLabel(item.tier)}
                        </span>
                      </div>
                      <p className="text-[11px] text-slate-300">{t(item.reason)}</p>
                      {item.affix && (
                        <p className="text-[10px] text-slate-400">{t(item.affix.summary)}</p>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {/* Missing Core Smelts */}
              <div className="bg-[#090D13] border border-sky-500/30 rounded-2xl p-4 space-y-3">
                <span className="text-xs font-extrabold text-sky-300 flex items-center gap-1.5">
                  <PlusCircle className="w-3.5 h-3.5" />
                  <span>{t(UI_STRINGS.analyzer.missingCore)}</span>
                </span>

                {missingCoreIds.length > 0 ? (
                  <div className="space-y-2">
                    {missingCoreIds.map((reqId, idx) => {
                      const w = NORMAL_WEAPONS.find((item) => item.id === reqId);
                      const affix = getAffixByWeaponId(reqId);
                      if (!w) return null;
                      return (
                        <div
                          key={reqId}
                          onClick={() => onSelectWeapon(w)}
                          className="p-3 rounded-xl bg-[#111822] hover:bg-[#16202D] border border-sky-500/30 cursor-pointer transition-colors space-y-1"
                        >
                          <div className="flex items-center justify-between gap-2">
                            <div className="flex items-center gap-2">
                              <img src={w.imagePath} alt="" className="w-6 h-6 object-contain" />
                              <span className="text-xs font-bold text-sky-200">
                                {idx + 1}. {nameOf(w.name)}
                              </span>
                            </div>
                            <span className="text-[10px] font-mono text-slate-400">
                              Lv.{w.unlockLevel}
                            </span>
                          </div>
                          {affix && (
                            <p className="text-[11px] text-slate-400">{t(affix.summary)}</p>
                          )}
                        </div>
                      );
                    })}
                  </div>
                ) : (
                  <div className="p-3.5 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-xs text-emerald-300 flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
                    <span>{t(UI_STRINGS.analyzer.completeCore)}</span>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Step 3: Current 8 Selected + Visual 42-Gear Grid */}
          <div className="bg-[#0E141D] border border-slate-800 rounded-3xl p-5 space-y-4 shadow-md">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <span className="text-sm font-bold text-slate-100 flex items-center gap-2">
                <Layers className="w-4 h-4 text-[#E9CA7A]" />
                <span>{t(UI_STRINGS.analyzer.step3)}</span>
              </span>
              <span className="text-xs font-mono font-bold px-2.5 py-0.5 rounded-full bg-[#D4A84E]/20 text-[#E9CA7A]">
                {active8.length} / 8
              </span>
            </div>

            {/* Active 8 List */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {scored8.map((item, idx) => (
                <div
                  key={item.id}
                  className="bg-[#070A0E] border border-slate-800 rounded-xl p-2.5 flex items-center justify-between gap-2"
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <span className="text-[11px] font-mono text-slate-500">{idx + 1}.</span>
                    {item.weapon && (
                      <img
                        src={item.weapon.imagePath}
                        alt=""
                        className="w-6 h-6 object-contain shrink-0"
                      />
                    )}
                    <div className="min-w-0">
                      <div className="text-xs font-bold text-slate-100 truncate">
                        {item.weapon ? nameOf(item.weapon.name) : item.id}
                      </div>
                      {item.affix && (
                        <div className="text-[10px] text-slate-400 truncate">
                          {t(item.affix.shortLabel)}
                        </div>
                      )}
                    </div>
                  </div>
                  <span
                    className={`text-[10px] font-bold px-2 py-0.5 rounded-full border shrink-0 ${tierBadgeClass(
                      item.tier
                    )}`}
                  >
                    {tierLabel(item.tier)}
                  </span>
                </div>
              ))}
            </div>

            {/* 42-Gear Visual Icon Picker */}
            <div className="pt-3 border-t border-slate-800 space-y-2.5">
              <span className="text-xs font-bold text-slate-400 block">
                {primaryLang === 'en'
                  ? 'Click any of the 42 Common Equipment icons to toggle into your 8 rolled slots:'
                  : 'Bấm trực tiếp vào icon trong kho 42 Trang Bị Thường để chọn/đổi 8 dòng đang có:'}
              </span>

              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-1.5 max-h-80 overflow-y-auto pr-1">
                {ALL_42_AFFIXES.map((affix) => {
                  const w = NORMAL_WEAPONS.find((item) => item.id === affix.weaponId);
                  if (!w) return null;
                  const isChecked = active8.includes(w.id);
                  const evalInfo = scoreAffix(w.id, matchedUnit);

                  return (
                    <button
                      key={w.id}
                      onClick={() => toggleWeaponId(w.id)}
                      className={`p-1.5 rounded-xl border text-left flex items-center justify-between gap-1.5 transition-all ${
                        isChecked
                          ? evalInfo.tier === 'required'
                            ? 'bg-[#D4A84E] text-black border-[#F5E4B8] font-bold'
                            : evalInfo.tier === 'recommended'
                            ? 'bg-emerald-600 text-white border-emerald-400 font-bold'
                            : 'bg-slate-700 text-white border-slate-500 font-bold'
                          : 'bg-[#070A0E] text-slate-300 border-slate-800 hover:border-slate-600'
                      }`}
                    >
                      <div className="flex items-center gap-1.5 min-w-0">
                        <img
                          src={w.imagePath}
                          alt=""
                          className="w-5 h-5 object-contain shrink-0"
                        />
                        <span className="text-[11px] truncate">{nameOf(w.name)}</span>
                      </div>
                      {isChecked && <Check className="w-3 h-3 shrink-0" />}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
