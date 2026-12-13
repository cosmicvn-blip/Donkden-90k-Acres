import { NORMAL_WEAPONS, EXCLUSIVE_WEAPONS } from '../data/weapons';
import { Weapon } from '../types/weapon';

export interface AffixDefinition {
  weaponId: string;
  /** Short tactical alias in EN / VI */
  shortLabel: { en: string; vi: string };
  summary: { en: string; vi: string };
  /** Matching patterns across EN, VI, and ZH */
  textPatterns: RegExp[];
}

export const AFFIX_DEFINITIONS: AffixDefinition[] = [
  {
    weaponId: 'norm-rattan-shield',
    shortLabel: { en: 'Ranged DMG -%', vi: 'Giảm Tầm Xa' },
    summary: { en: 'Reduces Ranged DMG taken by [30-60]%', vi: 'Giảm [30-60]% sát thương Tầm Xa' },
    textPatterns: [/rattan shield/i, /ranged damage/i, /đằng thuẫn/i, /khiên mây/i, /sát thương tầm xa/i, /藤盾/, /遠減/, /遠程傷害/, /遠端傷害/],
  },
  {
    weaponId: 'norm-iron-shield',
    shortLabel: { en: 'Melee DMG -%', vi: 'Giảm Cận Chiến' },
    summary: { en: 'Reduces Melee DMG taken by [10-35]%', vi: 'Giảm [10-35]% sát thương Cận Chiến' },
    textPatterns: [/iron shield/i, /melee damage/i, /thiết thuẫn/i, /khiên sắt/i, /sát thương cận chiến/i, /鐵盾/, /近減/, /近戰傷害/],
  },
  {
    weaponId: 'norm-helmet-of-calmness',
    shortLabel: { en: 'AoE Heal (5T)', vi: 'Định Tâm Hồi Máu' },
    summary: { en: 'Max HP +[10-20]%; heals self & 4 allies 20% lost HP every 5 turns', vi: 'HP tối đa +[10-20]%; mỗi 5 lượt hồi 20% HP đã mất cho bản thân & 4 đồng đội' },
    textPatterns: [/helmet of calmness/i, /lost hp/i, /định tâm/i, /定心盔/, /定心/, /已損失生命值/],
  },
  {
    weaponId: 'norm-wine-gourd',
    shortLabel: { en: 'Turn Regen', vi: 'Hồ Lô Hồi Máu' },
    summary: { en: 'Restores [1-4]% Max HP at the start of every turn', vi: 'Đầu mỗi lượt hồi [1-4]% HP tối đa' },
    textPatterns: [/wine gourd/i, /gourd/i, /tửu hồ lô/i, /hồ lô/i, /酒葫蘆/, /葫蘆/, /每回合開始時.*恢復最大生命/],
  },
  {
    weaponId: 'norm-copper-shield',
    shortLabel: { en: '50% HP Rescue', vi: 'Đồng Thuẫn Cứu Nguy' },
    summary: { en: 'At 50% HP: gains [5-15]% Shield & heals 30% Max HP', vi: 'Lần đầu còn 50% HP: tạo Lá Chắn [5-15]% & hồi 30% HP tối đa' },
    textPatterns: [/copper shield/i, /drops to 50%/i, /đồng thuẫn/i, /khiên đồng/i, /銅盾/, /恢復最大生命值30%/],
  },
  {
    weaponId: 'norm-radiant-plate-armor',
    shortLabel: { en: 'HP / DMG Reduc Reforge', vi: 'Minh Quang (Đúc HP/Giảm)' },
    summary: { en: 'Up to +50% split between Max HP & DMG Reduction via Reforging', vi: 'Đúc lại cộng tối đa 50% vào HP tối đa & Giảm Thương' },
    textPatterns: [/radiant plate/i, /minh quang/i, /明光鎧/, /百甲/, /至多可重鑄50次.*減傷/],
  },
  {
    weaponId: 'norm-lethal-umbrella',
    shortLabel: { en: 'ATK + DMG Reduc ×2', vi: 'Thiên Cơ Tán' },
    summary: { en: '+[5-15]% ATK & DMG Reduction, randomly doubles one', vi: 'Tăng [5-15]% Công & Giảm Thương, nhân đôi ngẫu nhiên 1 hiệu ứng' },
    textPatterns: [/lethal umbrella/i, /thiên cơ tán/i, /千機傘/, /千機/, /其中一個效果翻倍/],
  },
  {
    weaponId: 'norm-lamellar-cuirass',
    shortLabel: { en: 'DMG Cap', vi: 'Kim Ty Chặn Sốc' },
    summary: { en: 'Caps single hit DMG at [15-30]; excess bleeds over later turns', vi: 'Giới hạn sát thương mỗi hit tối đa [15-30], phần dư trừ dần' },
    textPatterns: [/lamellar cuirass/i, /gold silk/i, /kim ty/i, /giáp tơ vàng/i, /金絲軟甲/, /金絲/, /受到的傷害不會超過/],
  },
  {
    weaponId: 'norm-hook-swords',
    shortLabel: { en: 'Max HP% True DMG', vi: 'Song Câu % Máu Chuẩn' },
    summary: { en: '[15-35]% chance to deal (2+Lv)% target Max HP True DMG', vi: 'Tỷ lệ [15-35]% gây Sát Thương Chuẩn (2+Cấp)% HP tối đa mục tiêu' },
    textPatterns: [/hook swords?/i, /song câu/i, /雙鉤/, /遠端攜帶/],
  },
  {
    weaponId: 'norm-dual-axe',
    shortLabel: { en: 'Rage Engine', vi: 'Song Phủ Tăng Nộ' },
    summary: { en: '+1 Rage/attack; [20-50]% chance for +50 Rage after skill', vi: '+1 Nộ/đòn đánh; sau tung kỹ năng có [20-50]% hồi 50 Nộ' },
    textPatterns: [/dual axe/i, /twin axe/i, /song phủ/i, /rìu đôi/i, /雙斧/, /額外增漲1怒氣/, /增漲50怒氣/],
  },
  {
    weaponId: 'norm-darksteel-staff',
    shortLabel: { en: 'First-Hit True + Shield', vi: 'Huyền Thiết Trượng' },
    summary: { en: 'First hit on new target deals [10-25]% Max HP True DMG + 40% Shield', vi: 'Đánh mục tiêu mới gây [10-25]% HP tối đa ST Chuẩn + 40% Lá Chắn' },
    textPatterns: [/darksteel staff/i, /darksteek/i, /huyền thiết/i, /玄鐵杖/, /玄鐵/, /每次攻擊新目標/],
  },
  {
    weaponId: 'norm-mace',
    shortLabel: { en: 'Current HP% DMG', vi: 'Lang Nha % Máu Hiện Tại' },
    summary: { en: 'Bonus damage equal to [1-5]% of target’s current HP', vi: 'Gây thêm sát thương bằng [1-5]% HP hiện tại của mục tiêu' },
    textPatterns: [/\bmace\b/i, /lang nha/i, /chùy gai/i, /狼牙棒/, /狼牙/, /當前生命值.*附加傷害/],
  },
  {
    weaponId: 'norm-meteor-hammer',
    shortLabel: { en: 'Range +1 & Ignore Dodge', vi: 'Lưu Tinh (+1 Tầm, Xuyên Né)' },
    summary: { en: 'Attack Range +1, ignores [10-70]% Dodge', vi: 'Tầm đánh +1, bỏ qua [10-70]% Né tránh' },
    textPatterns: [/meteor hammer/i, /metror hammer/i, /lưu tinh/i, /流星錘/, /流星/, /攻擊範圍\+1/],
  },
  {
    weaponId: 'norm-darts',
    shortLabel: { en: 'True DMG Convert', vi: 'Phi Tiêu (Chuyển ST Chuẩn)' },
    summary: { en: 'Converts [20-50]% of damage dealt into True Damage', vi: 'Chuyển [20-50]% sát thương thành Sát Thương Chuẩn' },
    textPatterns: [/\bdarts?\b/i, /phi tiêu/i, /飛鏢/, /轉化為真實傷害/],
  },
  {
    weaponId: 'norm-flying-guillotine',
    shortLabel: { en: 'Execute + ATK Stack', vi: 'Huyết Tích Tử (Kết Liễu)' },
    summary: { en: 'Executes targets < [5-20]% HP & stacks +1 ATK', vi: 'Kết liễu mục tiêu dưới [5-20]% HP & cộng +1 Công' },
    textPatterns: [/flying guillotine/i, /huyết tích tử/i, /血滴子/, /血滴/, /直接斬殺/],
  },
  {
    weaponId: 'norm-pure-gold-shield',
    shortLabel: { en: 'Shield Boost + Periodic Shield', vi: 'Xích Kim Thuẫn' },
    summary: { en: 'Gains 4% Shield every 3 turns & boosts all Shields by [20-50]%', vi: 'Mỗi 3 lượt tạo Lá Chắn 4% & tăng mọi Lá Chắn thêm [20-50]%' },
    textPatterns: [/pure gold shield/i, /xích kim/i, /khiên vàng/i, /赤金盾/, /赤金/, /任意盾效果提高/],
  },
  {
    weaponId: 'norm-army-flag',
    shortLabel: { en: 'Death Banner Buff/Debuff', vi: 'Quân Kỳ (Cờ Trận)' },
    summary: { en: 'On death drops Flag: allies +20% DMG, enemies -20% DMG (2 tiles)', vi: 'Khi chết rơi cờ (2 ô): đồng đội +20% ST, địch -20% ST' },
    textPatterns: [/army flag/i, /quân kỳ/i, /cờ quân/i, /軍旗/, /掉落一個.*軍旗/],
  },
  {
    weaponId: 'norm-bloodrage-belt',
    shortLabel: { en: 'Skill Heal + Hit Rage', vi: 'Huyết Nộ (Nộ + Hồi)' },
    summary: { en: 'Heals 5% on skill; [20-40]% chance for +1 Rage when hit', vi: 'Tung kỹ năng hồi 5%; chịu đòn có [20-40]% nhận +1 Nộ' },
    textPatterns: [/bloodrage belt/i, /huyết nộ/i, /đai huyết nộ/i, /血怒腰帶/, /腰帶/, /額外增漲1怒氣/],
  },
  {
    weaponId: 'norm-sunfire-armor',
    shortLabel: { en: 'Turn AoE Burn True DMG', vi: 'Diễm Dương Khải' },
    summary: { en: '[20-50]% chance/turn to deal 4% Max HP True DMG to 4 enemies (1 tile)', vi: 'Đầu lượt có [20-50]% gây 4% HP tối đa ST Chuẩn lên 4 địch (1 ô)' },
    textPatterns: [/sunfire armor/i, /sun armor/i, /diễm dương/i, /viêm dương/i, /焱陽鎧/, /火甲/, /最大生命值4%的額外真實傷害/],
  },
  {
    weaponId: 'norm-dmg-reflection-armor',
    shortLabel: { en: 'True DMG Reflect', vi: 'Giáp Phản Thương' },
    summary: { en: '[20-40]% chance to reflect 5 (+1/50 Max HP) True DMG', vi: 'Có [20-40]% phản 5 (+1 mỗi 50 HP) Sát Thương Chuẩn' },
    textPatterns: [/reflection armor/i, /reflect/i, /phản thương/i, /反傷甲/, /反傷/, /反彈5點真實傷害/],
  },
  {
    weaponId: 'norm-dodge-boots',
    shortLabel: { en: 'Dodge %', vi: 'Giày Né' },
    summary: { en: '[10-35]% chance to dodge all incoming damage', vi: 'Có [10-35]% tỷ lệ né tránh toàn bộ sát thương' },
    textPatterns: [/dodge boots/i, /thiểm tỵ/i, /giày né/i, /閃避鞋/, /閃避所有傷害/],
  },
  {
    weaponId: 'norm-time-flag',
    shortLabel: { en: 'Seasonal HP / ATK Scaling', vi: 'Thời Quang Kỳ' },
    summary: { en: 'Scales Max HP or ATK every season by (3+Lv)×10 HP or (3+Lv) ATK', vi: 'Mỗi mùa tăng mạnh HP tối đa hoặc Công theo cấp độ' },
    textPatterns: [/time flag/i, /thời quang kỳ/i, /cờ thời gian/i, /時光旗/, /時光/, /每個季節增加/],
  },
  {
    weaponId: 'norm-qiankun-saber',
    shortLabel: { en: 'AoE Splash True DMG', vi: 'Càn Khôn (Lan ST Chuẩn)' },
    summary: { en: 'Normal attacks splash [30-60]% ATK True DMG to 4 enemies (1 tile)', vi: 'Đánh thường lan [30-60]% Công ST Chuẩn lên 4 địch (1 ô)' },
    textPatterns: [/qiankun/i, /càn khôn/i, /乾坤刀/, /乾坤/, /對目標1格內至多4個敵方/],
  },
  {
    weaponId: 'norm-leech-sword',
    shortLabel: { en: 'Lifesteal + Overheal Shield', vi: 'Hút Máu + Khiên' },
    summary: { en: '[10-50]% Lifesteal; overheal converts to Shield (6×Lv)', vi: '[10-50]% Hút Máu; hồi dư chuyển thành Lá Chắn (6×Cấp)' },
    textPatterns: [/leech sword/i, /hút máu kiếm/i, /hấp huyết kiếm/i, /吸血劍/, /溢出的生命將儲存為護盾/],
  },
  {
    weaponId: 'norm-crit-blade',
    shortLabel: { en: 'Crit Strike', vi: 'Bạo Kích Đao' },
    summary: { en: '[20-40]% chance for [50-180]% Critical Damage', vi: 'Có [20-40]% tỷ lệ gây [50-180]% Bạo Kích' },
    textPatterns: [/crit blade/i, /bạo kích đao/i, /暴擊刀/, /暴擊傷害/],
  },
  {
    weaponId: 'norm-longyan-sword',
    shortLabel: { en: 'ATK% + Infinite ATK Stack', vi: 'Long Uyên (Tích Công)' },
    summary: { en: '+[10-20]% ATK; 30% chance/turn to stack +1% ATK infinitely', vi: '+[10-20]% Công; 30%/lượt tăng +1% Công cộng dồn vô hạn' },
    textPatterns: [/longyan/i, /long uyên/i, /龍淵劍/, /龍淵/, /可無限疊加/],
  },
  {
    weaponId: 'norm-hourglass',
    shortLabel: { en: 'Double Action', vi: 'Sa Lậu (2 Lượt)' },
    summary: { en: '[5-25]% chance to act twice in a turn', vi: 'Có [5-25]% tỷ lệ hành động 2 lượt' },
    textPatterns: [/hourglass/i, /sa lậu/i, /đồng hồ cát/i, /沙漏/, /行動2回合/],
  },
  {
    weaponId: 'norm-billhook',
    shortLabel: { en: 'Enemy ATK% Bonus DMG', vi: 'Câu Liêm' },
    summary: { en: 'Deals bonus DMG equal to ([4-8]×Lv)% of target’s ATK', vi: 'Gây thêm sát thương bằng ([4-8]×Cấp)% Công của mục tiêu' },
    textPatterns: [/billhook/i, /câu liêm/i, /鉤鐮/, /目標攻擊力/],
  },
  {
    weaponId: 'norm-silver-serpent-whip',
    shortLabel: { en: 'New Target Burst', vi: 'Ngân Xà Tiên' },
    summary: { en: '+[20-50]% damage on first attack against a new closest target', vi: '+[20-50]% sát thương khi đánh mục tiêu gần nhất mới' },
    textPatterns: [/serpent whip/i, /ngân xà/i, /bạch xà/i, /銀蛇鞭/, /銀蛇/, /若為新目標/],
  },
  {
    weaponId: 'norm-golden-axe',
    shortLabel: { en: 'Hit-Gain Target HP Shield', vi: 'Hoàng Việt' },
    summary: { en: '[50-80]% chance on hit to gain Shield = (4+Lv)% target Max HP', vi: 'Khi trúng địch có [50-80]% nhận Lá Chắn = (4+Cấp)% HP tối đa địch' },
    textPatterns: [/golden axe/i, /hoàng việt/i, /黃鉞/, /獲得目標最大生命值/],
  },
  {
    weaponId: 'norm-chainmail',
    shortLabel: { en: 'Flat DMG Reduction Stack', vi: 'Tỏa Tử Giáp' },
    summary: { en: 'Reduces DMG taken by 5; stacks +1 reduction on hits taken', vi: 'Giảm 5 ST nhận vào; chịu đòn tích cộng dồn giảm thương' },
    textPatterns: [/chainmail/i, /tỏa tử giáp/i, /giáp xích/i, /鎖子甲/, /受到的傷害減少5/],
  },
  {
    weaponId: 'norm-thousand-tempered-blade',
    shortLabel: { en: 'ATK / Lifesteal Reforge', vi: 'Bách Tích (Đúc Công/Hút)' },
    summary: { en: 'Up to +50% split between ATK% & Lifesteal via Reforging', vi: 'Đúc lại cộng tối đa 50% vào Công% & Hút Máu' },
    textPatterns: [/thousand temper/i, /bách tích/i, /百辟刀/, /百刀/, /攻擊力\+0%，吸血\+0%/],
  },
  {
    weaponId: 'norm-spiked-mace',
    shortLabel: { en: 'Kill AoE Splash', vi: 'Tiêm Thích Cầu' },
    summary: { en: 'On kill, deals [50-100]% ATK True DMG to 8 enemies (2 tiles)', vi: 'Hạ gục gây [50-100]% Công ST Chuẩn lên 8 địch (2 ô)' },
    textPatterns: [/spiked mace/i, /tiêm thích/i, /cầu gai/i, /尖刺球/, /刺球/, /對目標2格內至多8個敵方/],
  },
  {
    weaponId: 'norm-cureblade',
    shortLabel: { en: 'Hit Heal + Ally Heal', vi: 'Hồi Huyết Đao' },
    summary: { en: 'Heals [4-10] HP per hit + 40% chance to heal lowest ally', vi: 'Đánh hồi [4-10] HP + 40% hồi cho đồng đội thấp máu nhất' },
    textPatterns: [/cureblade/i, /cure blade/i, /hồi huyết đao/i, /回血刀/, /恢復同等生命/],
  },
  {
    weaponId: 'norm-battle-axe',
    shortLabel: { en: '50% HP Berserk + Lifesteal', vi: 'Chiến Phủ' },
    summary: { en: 'At 50% HP: gains +(3×Lv) ATK & [10-30]% Lifesteal', vi: 'Còn 50% HP: tăng +(3×Cấp) Công & [10-30]% Hút Máu' },
    textPatterns: [/battle axe/i, /chiến phủ/i, /rìu chiến/i, /戰斧/, /生命首次降到50%時，攻擊力/],
  },
  {
    weaponId: 'norm-obsidian-armor',
    shortLabel: { en: '5-Turn Burst Tank', vi: 'Hắc Diệu Khải' },
    summary: { en: '+[40-80]% DMG Reduction for first 5 turns; +50% DMG taken after', vi: '5 lượt đầu giảm [40-80]% ST; sau đó chịu thêm 50% ST' },
    textPatterns: [/obsidian armor/i, /hắc diệu/i, /黑曜鎧/, /進入戰鬥後前5回合/],
  },
  {
    weaponId: 'norm-blinding-pendant',
    shortLabel: { en: 'True-DMG Counter Stun', vi: 'Huyễn Mục Trụy' },
    summary: { en: '[10-35]% chance to Stun attackers dealing True Damage', vi: 'Bị đánh ST Chuẩn có [10-35]% làm Choáng kẻ tấn công 1 lượt' },
    textPatterns: [/blinding pendant/i, /huyễn mục/i, /dây choáng/i, /眩目墜/, /眩目/, /使攻擊者眩暈1回合/],
  },
  {
    weaponId: 'norm-mirror-armor',
    shortLabel: { en: 'Multi-Attacker DR Stack', vi: 'Hộ Tâm Kính' },
    summary: { en: '+3% DMG Reduction per unique attacker (up to 10-20 stacks) + 10% heal', vi: 'Mỗi kẻ tấn công khác nhau +3% Giảm Thương (10-20 tầng) + hồi 10% HP' },
    textPatterns: [/mirror armor/i, /hộ tâm kính/i, /gương hộ tâm/i, /護心鏡/, /護心/, /受到不同目標的攻擊時/],
  },
  {
    weaponId: 'norm-crescent-blade',
    shortLabel: { en: 'Glass Cannon (+DMG / +Taken)', vi: 'Nguyệt Nha Đao' },
    summary: { en: '+[20-50]% DMG & ignores 20% DR, but takes +100% DMG', vi: '+[20-50]% ST & bỏ qua 20% Giảm Thương, nhưng nhận +100% ST' },
    textPatterns: [/crescent blade/i, /nguyệt nha/i, /月牙刀/, /月牙/, /無視20%減傷/],
  },
  {
    weaponId: 'norm-ring-of-burning-heart',
    shortLabel: { en: 'Skill Ignite True DMG', vi: 'Phần Tâm Giới' },
    summary: { en: '[20-50]% chance on skill hit to Ignite for (5×Lv) True DMG × 3 turns', vi: 'Kỹ năng trúng đích có [20-50]% Thiêu Đốt (5×Cấp) ST Chuẩn × 3 lượt' },
    textPatterns: [/burning heart/i, /phần tâm/i, /焚心戒/, /焚心/, /點燃目標/],
  },
  {
    weaponId: 'norm-jade-pendant',
    shortLabel: { en: 'Start Shield + Skill Block', vi: 'Ngọc Bội' },
    summary: { en: 'Grants 3 closest allies [5-10]% Shield + blocks 1 skill hit', vi: 'Đầu trận tạo Lá Chắn [5-10]% cho 3 đồng đội & chặn 1 kỹ năng' },
    textPatterns: [/jade pendant/i, /jade pendent/i, /ngọc bội/i, /玉珮/, /抵擋一次技能攻擊/],
  },
  {
    weaponId: 'norm-circle-blade',
    shortLabel: { en: 'Hit-Stack Lifesteal', vi: 'Hoàn Đao' },
    summary: { en: 'Taking hits stacks +[4-10]% Lifesteal (up to 60%) & +30% DMG', vi: 'Chịu đòn tích +[4-10]% Hút Máu (tối đa 60%) & +30% ST' },
    textPatterns: [/circle blade/i, /hoàn đao/i, /環刀/, /至多可疊加到60%/],
  },
];

// Deduplicate by weaponId (notice norm-crescent-blade appeared once above? Let's make sure all 42 are unique!)
const UNIQUE_AFFIX_MAP = new Map<string, AffixDefinition>();
for (const def of AFFIX_DEFINITIONS) {
  if (!UNIQUE_AFFIX_MAP.has(def.weaponId)) {
    UNIQUE_AFFIX_MAP.set(def.weaponId, def);
  }
}

export const ALL_42_AFFIXES: AffixDefinition[] = Array.from(UNIQUE_AFFIX_MAP.values());

export function getAffixByWeaponId(weaponId: string): AffixDefinition | undefined {
  return UNIQUE_AFFIX_MAP.get(weaponId);
}

export function getNormalWeaponById(weaponId: string): Weapon | undefined {
  return NORMAL_WEAPONS.find((w) => w.id === weaponId);
}

/** Detect exclusive weapon from EN / VI / ZH raw OCR or pasted text */
export function detectExclusiveWeaponFromText(rawText: string): Weapon | undefined {
  const normalized = rawText.replace(/\s+/g, ' ').trim();
  const compact = normalized.replace(/\s+/g, '');

  for (const w of EXCLUSIVE_WEAPONS) {
    const enMatch = new RegExp(`\\b${w.name.en.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\b`, 'i').test(normalized);
    const viMatch = normalized.toLowerCase().includes(w.name.vi.toLowerCase());
    const zhMatch = w.name.zh ? compact.includes(w.name.zh) : false;
    const skillEn = w.skillName?.en ? normalized.toLowerCase().includes(w.skillName.en.toLowerCase()) : false;
    const skillVi = w.skillName?.vi ? normalized.toLowerCase().includes(w.skillName.vi.toLowerCase()) : false;
    const skillZh = w.skillName?.zh ? compact.includes(w.skillName.zh) : false;
    if (enMatch || viMatch || zhMatch || skillEn || skillVi || skillZh) {
      return w;
    }
  }
  return undefined;
}

/** Detect up to 8 Normal Equipment IDs from raw EN / VI / ZH text */
export function detectNormalAffixesFromText(rawText: string): string[] {
  if (!rawText.trim()) return [];
  const lines = rawText.split(/[✦+•\n\r;]+/);
  const detected: string[] = [];

  for (const line of lines) {
    if (detected.length >= 8) break;
    const clean = line.trim();
    if (clean.length < 3) continue;
    for (const def of ALL_42_AFFIXES) {
      if (detected.includes(def.weaponId)) continue;
      if (def.textPatterns.some((pat) => pat.test(clean))) {
        detected.push(def.weaponId);
        break;
      }
    }
  }

  if (detected.length < 8) {
    for (const def of ALL_42_AFFIXES) {
      if (detected.length >= 8) break;
      if (detected.includes(def.weaponId)) continue;
      if (def.textPatterns.some((pat) => pat.test(rawText))) {
        detected.push(def.weaponId);
      }
    }
  }

  return detected.slice(0, 8);
}
