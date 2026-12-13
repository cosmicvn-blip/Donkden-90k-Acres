import { Unit } from '../types/unit';

export const RANGED_CAVALRY_UNITS: Unit[] = [
  // --- Bow Units (6) ---
  {
    id: 'unit-crossbowman',
    name: { en: 'Crossbowman', vi: 'Liên Nỏ Binh', zh: '連弩兵' },
    category: 'bow',
    attackType: 'ranged',
    imagePath: './assets/units/crossbowman.png',
    exclusiveWeaponId: 'ex-crossbow',
    description: {
      en: '#1 Bow DPS—huge skill scaling, solid HP, and 30% melee dodge.',
      vi: 'Anh cả hệ Cung: sát thương kỹ năng cao, máu dày, có 30% né tránh cận chiến.',
    },
    guide: {
      positioning: {
        en: 'Top-tier ranged DPS—high skill multipliers, durable HP pool, and built-in 30% melee dodge.',
        vi: 'Cung thủ chủ lực số 1: dồn sát thương mục tiêu cực tốt, máu ổn và né cận chiến 30%.',
      },
      requiredAffixIds: ['norm-meteor-hammer'],
      recommendedAffixIds: ['norm-hook-swords', 'norm-mace', 'norm-billhook', 'norm-dual-axe', 'norm-hourglass', 'norm-crit-blade', 'norm-crescent-blade', 'norm-darts'],
      requiredAffixesText: [
        { en: 'Range +1 (Meteor Hammer — vital for focus-fire)', vi: 'Tầm +1 (Lưu Tinh Chùy — cốt lõi bắn dồn)' },
      ],
      recommendedAffixesText: [
        { en: 'Hook Swords, Mace, Billhook (with Hook/Mace), Dual Axe (Rage), Hourglass, Crit Blade, Crescent Blade, Darts', vi: 'Song Câu, Lang Nha, Câu Liêm (kèm Song Câu/Lang Nha), Song Phủ, Sa Lậu, Bạo Kích, Nguyệt Nha, Phi Tiêu' },
      ],
      exampleBuilds: [
        { name: { en: 'Steady Meta', vi: 'Chuẩn Ổn Định' }, setup: { en: 'Mace + Hook Swords + Dual Axe > Hourglass + Range+1', vi: 'Lang Nha + Song Câu + Song Phủ > Sa Lậu + Tầm+1' } },
        { name: { en: 'True DMG Build', vi: 'Sát Thương Chuẩn' }, setup: { en: 'Hook Swords + Dual Axe + Hourglass + Range+1 (or Mace + Darts)', vi: 'Song Câu + Song Phủ + Sa Lậu + Tầm+1 (hoặc Lang Nha + Phi Tiêu)' } },
        { name: { en: 'Unforged / Budget', vi: 'Đồ Thường (Không Rèn)' }, setup: { en: 'Mace + Crescent Blade + Darts + Range+1', vi: 'Lang Nha + Nguyệt Nha + Phi Tiêu + Tầm+1' } },
      ],
      heroes: { en: 'Liu Chong = Diaochan > Liu Bei (Liu Chong adds an extra bolt +35% DMG; Diaochan counters Hero Spears).', vi: 'Lưu Sủng = Điêu Thuyền > Lưu Bị (Lưu Sủng bắn thêm 1 tiễn +35% ST; Điêu Thuyền trị Thương Tướng).' },
      tactics: { en: 'Rage trio (+1, -1, keep 1) compresses skill rotation to every 2 turns (+23.4% DMG).', vi: 'Bộ thao lược Nộ (+1, -1, giữ 1) giúp 2 lượt tung chiêu 1 lần (+23.4% ST).' },
      policies: { en: 'Bow Mastery, Might Makes Right.', vi: 'Chuyên Tinh Cung Binh, Kẻ Mạnh Làm Vua.' },
      synergy: {
        bestPartners: { en: 'Hammer & Shield (best bodyguard), Heavy Shield, Saber & Shield, Sword & Shield', vi: 'Chùy Thuẫn (bảo kê tốt nhất), Trọng Thuẫn, Đao Thuẫn, Kiếm Thuẫn' },
        secondaryPartners: { en: 'Heavy Cavalry', vi: 'Trọng Kỵ' },
        notRecommended: { en: 'Spearman & Shield (leaves backline exposed), Axe & Shield', vi: 'Thương Thuẫn (bay bỏ tuyến), Phủ Thuẫn' },
        functionality: { en: 'Focus-fire ranged carry.', vi: 'Chủ lực tầm xa bắn tập trung cực mạnh.' },
      },
    },
  },
  {
    id: 'unit-fire-bowman',
    name: { en: 'Fire Bowman', vi: 'Hỏa Cung Binh', zh: '火弓兵' },
    category: 'bow',
    attackType: 'ranged',
    imagePath: './assets/units/fire-bowman.png',
    exclusiveWeaponId: 'ex-bow-of-fire',
    description: {
      en: 'High fire-arrow trigger rate, cheap cost, and beginner friendly after buffs.',
      vi: 'Cung Lửa rất mạnh, tỷ lệ kích nổ cao, chi phí rẻ và thân thiện với người mới.',
    },
    guide: {
      positioning: {
        en: 'Midline killer with explosive AoE fire chains, low cost, and reliable scaling.',
        vi: 'Khắc tinh trung tuyến nhờ chuỗi lửa lan, sát thương cao và chi phí dễ chịu.',
      },
      requiredAffixIds: ['norm-time-flag', 'norm-dual-axe'],
      recommendedAffixIds: ['norm-qiankun-saber', 'norm-darts', 'norm-longyan-sword', 'norm-thousand-tempered-blade', 'norm-darksteel-staff', 'norm-copper-shield', 'norm-lethal-umbrella', 'norm-hourglass', 'norm-mace', 'norm-hook-swords', 'norm-crit-blade', 'norm-crescent-blade', 'norm-flying-guillotine', 'norm-meteor-hammer'],
      avoidAffixIds: ['norm-silver-serpent-whip', 'norm-ring-of-burning-heart', 'norm-spiked-mace'],
      requiredAffixesText: [
        { en: 'Time Flag', vi: 'Thời Quang Kỳ' },
        { en: 'Rage (Dual Axe)', vi: 'Nộ khí (Song Phủ)' },
      ],
      recommendedAffixesText: [
        { en: 'Qiankun / Darts, Longyan / Thousand Tempered, Darksteel, Copper Shield, Lethal Umbrella, Hourglass', vi: 'Càn Khôn / Phi Tiêu, Long Uyên / Bách Tích, Huyền Thiết, Đồng Thuẫn, Thiên Cơ, Sa Lậu' },
      ],
      usableOrAvoidAffixes: {
        en: 'Avoid: Silver Serpent Whip, Ring of Burning Heart, Spiked Mace (low last-hit rate).',
        vi: 'Không khuyên: Ngân Xà Tiên, Phần Tâm Giới, Tiêm Thích Cầu (ít ăn mạng kết liễu).',
      },
      tactics: { en: 'Fire Intensity +1 and 50% 1-tile Fire Spread.', vi: 'Hỏa thế +1 và Hỏa tiễn 50% lan thêm 1 ô.' },
      synergy: {
        bestPartners: { en: 'Lamellar Cuirass Shields (Hammer > Heavy = Saber >= Sword & Shield)', vi: 'Thuẫn mặc Kim Ty Nhuyễn Giáp (Chùy > Trọng = Đao >= Kiếm Thuẫn)' },
        secondaryPartners: { en: 'Tank Long Swordsman, Longspearman', vi: 'Trường Kiếm thủ, Trường Thương' },
        notRecommended: { en: 'Heavy Cavalry (exposes backline)', vi: 'Trọng Kỵ (dễ bị áp sát)' },
        functionality: { en: 'Chain-burn AoE ranged carry.', vi: 'Cung bắn lửa lan thiêu đốt hàng giữa.' },
      },
    },
  },
  {
    id: 'unit-longbowman',
    name: { en: 'Longbowman', vi: 'Trường Cung Binh', zh: '長弓兵' },
    category: 'bow',
    attackType: 'ranged',
    imagePath: './assets/units/longbowman.png',
    exclusiveWeaponId: 'ex-longbow',
    description: {
      en: 'Multi-target defense shredder; shines with Qiankun Saber against crowded enemy lines.',
      vi: 'Chuyên thủ ô và bắn tán xạ đa mục tiêu; kết hợp Càn Khôn Đao cực bá khi địch đông.',
    },
    guide: {
      positioning: {
        en: 'Premier defensive AoE archer; up to +85% built-in skill scaling when hitting stacked enemies.',
        vi: 'Cung thủ phòng thủ đa mục tiêu đỉnh cao, tự có lượng lớn tăng sát thương kỹ năng.',
      },
      weaknessOrStrategy: {
        en: 'Struggles vs ultra-heavy Shields; only 142 base HP so frontline protection is mandatory.',
        vi: 'Bắn thuẫn siêu cứng hơi đuối; máu gốc chỉ 142 rất mỏng, bắt buộc cần dàn thuẫn che chắn.',
      },
      requiredAffixIds: ['norm-dual-axe'],
      recommendedAffixIds: ['norm-crescent-blade', 'norm-darksteel-staff', 'norm-copper-shield', 'norm-qiankun-saber', 'norm-mace', 'norm-hook-swords', 'norm-time-flag', 'norm-darts', 'norm-crit-blade', 'norm-meteor-hammer', 'norm-longyan-sword', 'norm-thousand-tempered-blade'],
      requiredAffixesText: [{ en: 'Rage (Dual Axe)', vi: 'Nộ khí (Song Phủ)' }],
      recommendedAffixesText: [
        { en: 'Crescent Blade, Darksteel Staff, Copper Shield, Qiankun Saber, Mace, Hook Swords, Time Flag, Darts', vi: 'Nguyệt Nha, Huyền Thiết, Đồng Thuẫn, Càn Khôn, Lang Nha, Song Câu, Thời Quang, Phi Tiêu' },
      ],
      exampleBuilds: [
        { name: { en: 'Qiankun AoE', vi: 'Càn Khôn Lan' }, setup: { en: 'Dual Axe + Time Flag + Qiankun Saber + Longyan/Thousand/Umbrella/Darksteel', vi: 'Song Phủ + Thời Quang + Càn Khôn + Long Uyên/Bách Tích/Thiên Cơ/Huyền Thiết' } },
        { name: { en: 'Balanced Qiankun', vi: 'Càn Khôn Cân Bằng' }, setup: { en: 'Dual Axe + Time Flag + Qiankun Saber + Hook Swords/Mace', vi: 'Song Phủ + Thời Quang + Càn Khôn + Song Câu/Lang Nha' } },
        { name: { en: 'Traditional Bow', vi: 'Cung Truyền Thống' }, setup: { en: 'Mace + Hook Swords + Dual Axe + Darksteel/Time Flag/Crescent', vi: 'Lang Nha + Song Câu + Song Phủ + Huyền Thiết/Thời Quang/Nguyệt Nha' } },
      ],
      heroes: { en: 'Lady Sun (Sun Shangxiang) > Taishi Ci (AoE bow burst).', vi: 'Tôn Thượng Hương > Thái Sử Từ (tăng bùng nổ cung đa mục tiêu).' },
      policies: { en: 'Bow Mastery / Might Makes Right.', vi: 'Chuyên Tinh Cung Binh / Kẻ Mạnh Làm Vua.' },
      synergy: {
        bestPartners: { en: 'Hammer & Shield (Hammer > Heavy = Saber >= Sword & Shield)', vi: 'Chùy Thuẫn (Chùy > Trọng = Đao >= Kiếm Thuẫn)' },
        secondaryPartners: { en: 'Long Swordsman, Longspearman', vi: 'Trường Kiếm, Trường Thương' },
        functionality: { en: 'Defensive multi-target barrage.', vi: 'Bắn mưa tên phòng thủ đa mục tiêu.' },
      },
    },
  },
  {
    id: 'unit-improved-crossbowman',
    name: { en: 'Improved Crossbowman', vi: 'Cường Nỏ Binh', zh: '強弩兵' },
    category: 'bow',
    attackType: 'ranged',
    imagePath: './assets/units/improved-crossbowman.png',
    exclusiveWeaponId: 'ex-improved-crossbow',
    description: {
      en: 'Single-target sniper with massive 46 base ATK & knockback at max range.',
      vi: 'Xạ thủ bắn tỉa đơn mục tiêu có Công gốc tới 46 kèm đẩy lùi ở tầm xa nhất.',
    },
    guide: {
      positioning: {
        en: 'Sniper cannon (46 base ATK). Fires every 2 turns—doubling value of Time Flag & ATK multipliers.',
        vi: 'Pháo đài bắn tỉa đơn mục tiêu (Công gốc 46). 2 lượt bắn 1 phát nên Thời Quang Kỳ và đồ tăng Công cực kỳ giá trị.',
      },
      weaknessOrStrategy: {
        en: 'Only 85 base HP! Extremely fragile vs DMG Reflection & divers. Hook Swords/Billhook give half value due to 2-turn reload.',
        vi: 'Máu gốc chỉ 85 siêu giấy, rất sợ Phản Thương và kỵ đột kích. Song Câu/Câu Liêm kém hiệu quả vì bắn chậm.',
      },
      requiredAffixIds: ['norm-time-flag'],
      recommendedAffixIds: ['norm-longyan-sword', 'norm-thousand-tempered-blade', 'norm-darts', 'norm-crescent-blade', 'norm-crit-blade', 'norm-mace', 'norm-hourglass', 'norm-silver-serpent-whip', 'norm-spiked-mace', 'norm-qiankun-saber', 'norm-meteor-hammer'],
      avoidAffixIds: ['norm-hook-swords', 'norm-billhook'],
      requiredAffixesText: [{ en: 'Time Flag', vi: 'Thời Quang Kỳ' }],
      recommendedAffixesText: [
        { en: 'Longyan / Thousand Tempered, Darts, Crescent, Crit, Mace, Hourglass, Silver Serpent Whip, Spiked Mace', vi: 'Long Uyên / Bách Tích, Phi Tiêu, Nguyệt Nha, Bạo Kích, Lang Nha, Sa Lậu, Ngân Xà, Tiêm Thích Cầu' },
      ],
      usableOrAvoidAffixes: {
        en: 'Usable: Meteor Hammer (6-tile range), Umbrella, Darksteel, Guillotine. Avoid: Hook Swords, Billhook.',
        vi: 'Dùng được: Lưu Tinh Chùy (tầm 6 ô), Thiên Cơ, Huyền Thiết, Huyết Tích Tử. Tránh: Song Câu, Câu Liêm.',
      },
      exampleBuilds: [
        { name: { en: 'Defense Qiankun', vi: 'Càn Khôn Thủ Thành' }, setup: { en: 'Time Flag + Qiankun + Thousand Tempered + Longyan/Whip', vi: 'Thời Quang + Càn Khôn + Bách Tích + Long Uyên/Ngân Xà' } },
        { name: { en: 'Single-Target Nuke', vi: 'Bắn Tỉa Hạt Nhân' }, setup: { en: 'Time Flag + Darts + Crescent + Crit/Spiked Mace >= Mace', vi: 'Thời Quang + Phi Tiêu + Nguyệt Nha + Bạo Kích/Cầu Gai >= Lang Nha' } },
        { name: { en: 'Flag Cheese', vi: 'Bài Dị Quân Kỳ' }, setup: { en: 'Army Flag + Lamellar Cuirass + Darksteel/Jade/Guillotine', vi: 'Quân Kỳ + Kim Ty + Huyền Thiết/Ngọc Bội/Huyết Tích Tử' } },
      ],
      heroes: { en: 'Huang Zhong > Lady Sun (single-target sniper scaling).', vi: 'Hoàng Trung > Tôn Thượng Hương (tăng sát thương bắn tỉa đơn).' },
      policies: { en: 'Bow Mastery.', vi: 'Chuyên Tinh Cung Binh.' },
      synergy: {
        bestPartners: { en: 'Hammer & Shield (must protect 85 HP sniper)', vi: 'Chùy Thuẫn (bắt buộc che chắn cho Cường Nỏ)' },
        secondaryPartners: { en: 'Long Swordsman, Longspearman', vi: 'Trường Kiếm, Trường Thương' },
        functionality: { en: 'Armor-piercing single-target nuke & knockback.', vi: 'Bắn tỉa dứt điểm đơn mục tiêu & đẩy lùi.' },
      },
    },
  },
  {
    id: 'unit-toxibowman',
    name: { en: 'Toxibowman', vi: 'Độc Cung Binh', zh: '毒弓兵' },
    category: 'bow',
    attackType: 'ranged',
    imagePath: './assets/units/toxibowman.png',
    exclusiveWeaponId: 'ex-toxibow',
    description: {
      en: 'Anti-heal & Paralysis control archer; 1 squad per tile shuts down sustain comps.',
      vi: 'Cung khống chế Tê Liệt & Cấm Hồi Máu; chỉ cần kẹp 1 đội là khắc chế mạnh các đội hình hồi phục.',
    },
    guide: {
      positioning: {
        en: 'Semi-support anti-heal/stun unit; skill applies Hook Swords ticks every turn.',
        vi: 'Bán hỗ trợ cấm hồi máu & Tê Liệt; kỹ năng kích hiệu ứng Song Câu rất đều, trị đội hồi máu cực tốt.',
      },
      weaknessOrStrategy: {
        en: 'Run 1 squad per battle tile—stacking too many reduces overall team burst.',
        vi: 'Mỗi ô chỉ nên xếp 1 đội Độc Cung, nhét nhiều quá sẽ thiếu sát thương dứt điểm.',
      },
      requiredAffixIds: ['norm-dual-axe'],
      recommendedAffixIds: ['norm-darksteel-staff', 'norm-mace', 'norm-hook-swords', 'norm-billhook', 'norm-crescent-blade', 'norm-copper-shield'],
      requiredAffixesText: [{ en: 'Rage (Dual Axe)', vi: 'Nộ khí (Song Phủ)' }],
      recommendedAffixesText: [
        { en: 'Darksteel Staff, Mace, Hook Swords, Billhook, Crescent Blade, Copper Shield (Usable: Hourglass, Crit/Darts, Meteor Hammer)', vi: 'Huyền Thiết, Lang Nha, Song Câu, Câu Liêm, Nguyệt Nha, Đồng Thuẫn (Dùng được: Sa Lậu, Lưu Tinh trị Triệu Vân)' },
      ],
      exampleBuilds: [
        { name: { en: 'Standard Control', vi: 'Chuẩn Khống Chế' }, setup: { en: 'Dual Axe + Darksteel Staff + Mace + Hook Swords', vi: 'Song Phủ + Huyền Thiết + Lang Nha + Song Câu' } },
        { name: { en: 'Full Support', vi: 'Thuần Hỗ Trợ' }, setup: { en: 'Dual Axe + Darksteel Staff + Flying Guillotine + Mace/Billhook', vi: 'Song Phủ + Huyền Thiết + Huyết Tích Tử + Lang Nha/Câu Liêm' } },
      ],
      heroes: { en: 'Taishi Ci > Li Ru / Jia Xu (Poison & anti-heal amplification).', vi: 'Thái Sử Từ > Lý Nho / Giả Hủ (tăng sát thương Độc & Cấm Hồi).' },
      policies: { en: 'Bow Mastery.', vi: 'Chuyên Tinh Cung Binh.' },
      synergy: {
        bestPartners: { en: 'Hammer & Shield (Bow-Shield comp)', vi: 'Chùy Thuẫn (đội hình Cung-Thuẫn)' },
        secondaryPartners: { en: 'Long Swordsman, Longspearman', vi: 'Trường Kiếm, Trường Thương' },
        functionality: { en: 'Anti-heal lockdown & Paralysis CC.', vi: 'Cấm hồi máu & gây Tê Liệt khống chế.' },
      },
    },
  },
  {
    id: 'unit-hunter',
    name: { en: 'Hunter', vi: 'Thợ Săn', zh: '獵人' },
    category: 'bow',
    attackType: 'ranged',
    imagePath: './assets/units/hunter.png',
    exclusiveWeaponId: 'ex-hunters-bow',
    description: {
      en: 'PvE farming ("mole") & Sun Quan Rage-battery specialist; heals and inspires allies.',
      vi: 'Chuyên gia đi đào đất ("chuột") & bơm Nộ theo Tôn Quyền; cổ vũ hồi máu cho đồng minh.',
    },
    guide: {
      positioning: {
        en: 'Pure logistics & support archer for PvE tile digging or Sun Quan Rage-buffing.',
        vi: 'Binh chủng hậu cần & hỗ trợ thuần túy: đánh quái đào đất hoặc bơm nửa cây Nộ với Tôn Quyền.',
      },
      weaknessOrStrategy: {
        en: 'Lower raw PvP DPS than other Bowmen; shines with Sun Quan or Mole farming.',
        vi: 'Sát thương PvP kém hơn các cung khác, chủ yếu dùng đi farm đất hoặc đánh bài Tôn Quyền.',
      },
      requiredAffixIds: [],
      recommendedAffixIds: ['norm-cureblade', 'norm-mace', 'norm-dual-axe', 'norm-hook-swords', 'norm-darts', 'norm-crit-blade', 'norm-time-flag'],
      requiredAffixesText: [{ en: 'Flexible (Depends on Mole vs Sun Quan role)', vi: 'Tùy biến theo mục đích (Đào đất hay Bơm Nộ)' }],
      recommendedAffixesText: [
        { en: 'Cureblade (Lv.14 mole digging) + Mace (Lv.20 speed clear) or Dual Axe (Sun Quan comp)', vi: 'Hồi Huyết Đao (cấp 14 đào đất) + Lang Nha (cấp 20) hoặc Song Phủ (bài Tôn Quyền)' },
      ],
      exampleBuilds: [
        { name: { en: 'Mole Digger', vi: 'Đào Đất Hậu Cần' }, setup: { en: 'Cureblade (Lv.14) + Mace (Lv.20) + Saber & Shield', vi: 'Hồi Huyết Đao + Lang Nha + Đao Thuẫn' } },
        { name: { en: 'Sun Quan Battery', vi: 'Tôn Quyền Bơm Nộ' }, setup: { en: 'Dual Axe + Sun Quan + Spear Cavalry/Long Swordsman/Lancer', vi: 'Song Phủ + Tôn Quyền + Thương Kỵ/Trường Kiếm/Trường Mâu' } },
      ],
      heroes: { en: 'Sun Quan > Liang Hongyu (Sun Quan grants 50% Rage to top-8 ATK allies).', vi: 'Tôn Quyền > Lương Hồng Ngọc (Tôn Quyền bơm 50% Nộ cho 8 đồng đội Công cao nhất).' },
      policies: { en: 'Monster Bane / Bow Mastery.', vi: 'Khắc Tinh Quái Dã / Chuyên Tinh Cung Binh.' },
      synergy: {
        bestPartners: { en: 'Saber & Shield, Hammer & Shield (farming escort)', vi: 'Đao Thuẫn, Chùy Thuẫn (che chắn đào đất)' },
        secondaryPartners: { en: 'Spear Cavalry, Long Swordsman (Sun Quan battery)', vi: 'Thương Kỵ, Trường Kiếm (nhận Nộ từ Tôn Quyền)' },
        functionality: { en: 'Tile farming & Rage support.', vi: 'Đào đất PvE & hỗ trợ Nộ khí.' },
      },
    },
  },

  // --- Cavalry Units (6) ---
  {
    id: 'unit-sword-cavalry',
    name: { en: 'Sword Cavalry', vi: 'Kiếm Kỵ Binh', zh: '劍騎兵' },
    category: 'cavalry',
    attackType: 'melee',
    imagePath: './assets/units/sword-cavalry.png',
    exclusiveWeaponId: 'ex-great-sword',
    description: {
      en: 'High-speed backline assassin; Great Sword chains Leap Slash on kills (85%).',
      vi: 'Kỵ binh tốc độ cao chuyên nhảy chém hậu tuyến; hạ mục tiêu có 85% nhảy chém tiếp.',
    },
    guide: {
      positioning: {
        en: 'Fast flank diver that leaps past tanks to chain-kill fragile backline archers.',
        vi: 'Kỵ xung kích nhảy thẳng vào giữa-cuối đội hình địch, hủy diệt dàn cung giấy.',
      },
      weaknessOrStrategy: {
        en: 'Hard countered by Spearmen (Longspearman, Lancer, Modao) interception.',
        vi: 'Sợ bị các loại Thương Binh (Trường Thương, Trường Mâu, Mạch Đao) chặn đánh chính diện.',
      },
      requiredAffixIds: ['norm-rattan-shield', 'norm-helmet-of-calmness', 'norm-wine-gourd', 'norm-copper-shield'],
      recommendedAffixIds: ['norm-dodge-boots', 'norm-iron-shield', 'norm-bloodrage-belt', 'norm-crit-blade', 'norm-radiant-plate-armor', 'norm-leech-sword', 'norm-lamellar-cuirass', 'norm-hook-swords'],
      requiredAffixesText: [
        { en: 'Rattan Shield', vi: 'Đằng Thuẫn' },
        { en: 'Helmet of Calmness / Wine Gourd', vi: 'Định Tâm Khôi / Tửu Hồ Lô' },
        { en: 'Copper Shield', vi: 'Đồng Thuẫn' },
      ],
      recommendedAffixesText: [
        { en: 'Dodge Boots, Iron Shield, Bloodrage Belt, Crit Blade, Radiant Plate, Leech Sword, Lamellar, Hook Swords', vi: 'Giày Né, Thiết Thuẫn, Huyết Nộ Yêu Đái, Bạo Kích Đao, Minh Quang, Hút Máu, Kim Ty, Song Câu' },
      ],
      exampleBuilds: [
        { name: { en: 'Backline Dive', vi: 'Nhảy Chém Hậu Tuyến' }, setup: { en: 'Rattan + Helmet/Gourd + Copper Shield + Dodge/Iron/Belt', vi: 'Đằng Thuẫn + Định Tâm/Hồ Lô + Đồng Thuẫn + Giày Né/Thiết Thuẫn/Huyết Nộ' } },
        { name: { en: 'Crit Executioner', vi: 'Bạo Kích Cắt Đuôi' }, setup: { en: 'Rattan + Crit Blade + Hook Swords + Leech/Copper', vi: 'Đằng Thuẫn + Bạo Kích + Song Câu + Hút Máu/Đồng Thuẫn' } },
      ],
      heroes: { en: 'Ma Chao > Xiahou Dun / Xiahou Yuan (Ma Chao charge amp is premier).', vi: 'Mã Siêu > Hạ Hầu Đôn / Hạ Hầu Uyên (Mã Siêu tăng mạnh sát thương xung phong).' },
      policies: { en: 'Cavalry Mastery / Might Makes Right.', vi: 'Chuyên Tinh Kỵ Binh / Kẻ Mạnh Làm Vua.' },
      synergy: {
        bestPartners: { en: 'Bow Cavalry, Broadsword Cavalry (cavalry dive)', vi: 'Cung Kỵ, Đại Đao Kỵ (cùng đánh bọc hậu)' },
        secondaryPartners: { en: 'Spearman & Shield, Twin Spearman', vi: 'Thương Thuẫn, Song Thương' },
      },
    },
  },
  {
    id: 'unit-broadsword-cavalry',
    name: { en: 'Broadsword Cavalry', vi: 'Đại Đao Kỵ Binh', zh: '大刀騎兵' },
    category: 'cavalry',
    attackType: 'melee',
    imagePath: './assets/units/broadsword-cavalry.png',
    exclusiveWeaponId: 'ex-guandao',
    description: {
      en: 'Heavy cleaving shock cavalry; retains 50% stacked DMG on target switch.',
      vi: 'Kỵ binh hạng nặng chém cực rát, giữ lại 50% sát thương cộng dồn khi đổi mục tiêu.',
    },
    guide: {
      positioning: {
        en: 'Heavy cleaving charger that melts melee & light armor targets.',
        vi: 'Kỵ chém bùng nổ sát thương diện rộng, càn quét tuyến cận chiến và giáp nhẹ cực nhanh.',
      },
      weaknessOrStrategy: {
        en: 'Weak to focused ranged fire and clustered Spearmen.',
        vi: 'Ngại bị cung tập trung bắn và các cụm Thương Binh.',
      },
      requiredAffixIds: ['norm-darts', 'norm-crit-blade', 'norm-rattan-shield'],
      recommendedAffixIds: ['norm-helmet-of-calmness', 'norm-wine-gourd', 'norm-copper-shield', 'norm-leech-sword', 'norm-dodge-boots', 'norm-qiankun-saber', 'norm-mace'],
      requiredAffixesText: [
        { en: 'Darts (True DMG)', vi: 'Phi Tiêu (Sát Thương Chuẩn)' },
        { en: 'Crit Blade', vi: 'Bạo Kích Đao' },
        { en: 'Rattan Shield', vi: 'Đằng Thuẫn' },
      ],
      recommendedAffixesText: [
        { en: 'Helmet, Wine Gourd, Copper Shield, Leech Sword, Dodge Boots, Qiankun Saber, Mace', vi: 'Định Tâm, Hồ Lô, Đồng Thuẫn, Hút Máu, Giày Né, Càn Khôn, Lang Nha' },
      ],
      exampleBuilds: [
        { name: { en: 'Burst Cleave', vi: 'Bùng Nổ Phách Khảm' }, setup: { en: 'Darts + Crit Blade + Rattan Shield + Helmet/Gourd/Copper', vi: 'Phi Tiêu + Bạo Kích + Đằng Thuẫn + Định Tâm/Hồ Lô/Đồng Thuẫn' } },
        { name: { en: 'Lifesteal Sweep', vi: 'Quét Hút Máu' }, setup: { en: 'Darts + Leech Sword + Rattan Shield + Qiankun/Mace', vi: 'Phi Tiêu + Hút Máu + Đằng Thuẫn + Càn Khôn/Lang Nha' } },
      ],
      heroes: { en: 'Guan Yu > Zhang Liao (Guan Yu Guandao cleave scaling is massive).', vi: 'Quan Vũ > Trương Liêu (Quan Vũ tăng bội số sát thương Đại Đao cực lớn).' },
      policies: { en: 'Cavalry Mastery / Might Makes Right.', vi: 'Chuyên Tinh Kỵ Binh / Kẻ Mạnh Làm Vua.' },
      synergy: {
        bestPartners: { en: 'Sword Cavalry, Heavy Cavalry', vi: 'Kiếm Kỵ, Trọng Kỵ' },
        functionality: { en: 'Heavy AoE cleaving shock cavalry.', vi: 'Kỵ hạng nặng chém càn quét tuyến đầu.' },
      },
    },
  },
  {
    id: 'unit-bow-cavalry',
    name: { en: 'Bow Cavalry', vi: 'Cung Kỵ Binh', zh: '弓騎兵' },
    category: 'cavalry',
    attackType: 'ranged',
    imagePath: './assets/units/bow-cavalry.png',
    exclusiveWeaponId: 'ex-recurve-bow',
    description: {
      en: 'Agile kiting ranged cavalry; gains +20% ATK vs melee targets.',
      vi: 'Kỵ xạ cơ động chuyên thả diều du kích, tăng 20% Công khi bắn quân cận chiến.',
    },
    guide: {
      positioning: {
        en: 'Hit-and-run skirmisher that kites melee troops and bullies slower units.',
        vi: 'Kỵ cung thả diều cực khó chịu, chuyên rỉa quân cận chiến.',
      },
      weaknessOrStrategy: {
        en: 'Vulnerable to Improved Crossbow focus-fire and blocked paths.',
        vi: 'Ngại Cường Nỏ bắn tập trung hoặc bị kẹt đường không lùi được.',
      },
      requiredAffixIds: ['norm-rattan-shield', 'norm-darts', 'norm-helmet-of-calmness', 'norm-wine-gourd'],
      recommendedAffixIds: ['norm-crit-blade', 'norm-dodge-boots', 'norm-lethal-umbrella', 'norm-time-flag', 'norm-hourglass', 'norm-crescent-blade', 'norm-silver-serpent-whip'],
      requiredAffixesText: [
        { en: 'Rattan Shield', vi: 'Đằng Thuẫn' },
        { en: 'Darts', vi: 'Phi Tiêu' },
        { en: 'Helmet of Calmness / Wine Gourd', vi: 'Định Tâm Khôi / Tửu Hồ Lô' },
      ],
      recommendedAffixesText: [
        { en: 'Crit Blade, Dodge Boots, Lethal Umbrella, Time Flag, Hourglass, Crescent Blade, Silver Serpent Whip', vi: 'Bạo Kích, Giày Né, Thiên Cơ Tán, Thời Quang Kỳ, Sa Lậu, Nguyệt Nha, Ngân Xà Tiên' },
      ],
      exampleBuilds: [
        { name: { en: 'Skirmish Kite', vi: 'Du Kích Thả Diều' }, setup: { en: 'Rattan Shield + Darts + Helmet/Gourd + Crit/Dodge/Umbrella', vi: 'Đằng Thuẫn + Phi Tiêu + Định Tâm/Hồ Lô + Bạo Kích/Giày Né/Thiên Cơ' } },
      ],
      heroes: { en: 'Gongsun Zan > Taishi Ci (Boosts Cavalry movement speed & ATK).', vi: 'Công Tôn Toản > Thái Sử Từ (tăng cả tốc chạy lẫn công cho Cung Kỵ).' },
      policies: { en: 'Cavalry Mastery / Bow Mastery.', vi: 'Chuyên Tinh Kỵ Binh / Chuyên Tinh Cung Binh.' },
      synergy: {
        bestPartners: { en: 'Heavy Cavalry, Sword & Shield', vi: 'Trọng Kỵ, Kiếm Thuẫn' },
        functionality: { en: 'Mobile kiting & anti-melee harassment.', vi: 'Cơ động thả diều, rỉa quân cận chiến.' },
      },
    },
  },
  {
    id: 'unit-axe-cavalry',
    name: { en: 'Axe Cavalry', vi: 'Phủ Kỵ Binh', zh: '斧騎兵' },
    category: 'cavalry',
    attackType: 'melee',
    imagePath: './assets/units/axe-cavalry.png',
    exclusiveWeaponId: 'ex-mountain-splitting-axe',
    description: {
      en: 'Ferocious cleave charger generating Shields per hit or +30% single-target DMG.',
      vi: 'Kỵ rìu hung hãn Thuận Phách tạo Lá Chắn mỗi địch trúng hoặc tăng 30% sát thương đơn.',
    },
    guide: {
      positioning: {
        en: 'Line-breaking cleave cavalry that gains shields in clumps or burst in duels.',
        vi: 'Kỵ phá trận mạnh mẽ, đánh đông tạo giáp mà đánh đơn tăng 30% sát thương.',
      },
      requiredAffixIds: ['norm-rattan-shield', 'norm-hook-swords', 'norm-helmet-of-calmness', 'norm-wine-gourd'],
      recommendedAffixIds: ['norm-copper-shield', 'norm-dodge-boots', 'norm-bloodrage-belt', 'norm-battle-axe', 'norm-iron-shield', 'norm-pure-gold-shield', 'norm-billhook'],
      requiredAffixesText: [
        { en: 'Rattan Shield', vi: 'Đằng Thuẫn' },
        { en: 'Hook Swords', vi: 'Song Câu' },
        { en: 'Helmet of Calmness / Wine Gourd', vi: 'Định Tâm Khôi / Tửu Hồ Lô' },
      ],
      recommendedAffixesText: [
        { en: 'Copper Shield, Dodge Boots, Bloodrage Belt, Battle Axe, Iron Shield, Pure Gold Shield, Billhook', vi: 'Đồng Thuẫn, Giày Né, Huyết Nộ, Chiến Phủ, Thiết Thuẫn, Xích Kim, Câu Liêm' },
      ],
      exampleBuilds: [
        { name: { en: 'Linebreaker', vi: 'Thuận Phách Phá Trận' }, setup: { en: 'Rattan + Hook Swords + Helmet/Gourd + Copper/Dodge/Belt', vi: 'Đằng Thuẫn + Song Câu + Định Tâm/Hồ Lô + Đồng Thuẫn/Giày Né/Huyết Nộ' } },
      ],
      heroes: { en: 'Pang De > Xu Huang.', vi: 'Bàng Đức > Từ Hoảng.' },
      policies: { en: 'Cavalry Mastery / Might Makes Right.', vi: 'Chuyên Tinh Kỵ Binh / Kẻ Mạnh Làm Vua.' },
      synergy: {
        bestPartners: { en: 'Heavy Cavalry, Twin Spearman, Long Swordsman', vi: 'Trọng Kỵ, Song Thương, Trường Kiếm' },
      },
    },
  },
  {
    id: 'unit-spear-cavalry',
    name: { en: 'Spear Cavalry', vi: 'Thương Kỵ Binh', zh: '槍騎兵' },
    category: 'cavalry',
    attackType: 'melee',
    imagePath: './assets/units/spear-cavalry.png',
    exclusiveWeaponId: 'ex-halberd',
    description: {
      en: 'Halberd-sweeping shock cavalry with innate +20% Lifesteal sustain.',
      vi: 'Kỵ kích quét ngang diện rộng kèm sẵn 20% Hút Máu cực bền bỉ.',
    },
    guide: {
      positioning: {
        en: 'Sustained AoE cavalry brawler anchored by Lü Bu / Sun Ce.',
        vi: 'Kỵ binh đánh lan kèm hút máu bền bỉ, rất bá khi đi cùng Lữ Bố / Tôn Sách.',
      },
      weaknessOrStrategy: {
        en: 'Watch out for dense backline focus fire.',
        vi: 'Cần tránh lao lẻ vào cụm hỏa lực tầm xa dày đặc.',
      },
      requiredAffixIds: ['norm-leech-sword', 'norm-rattan-shield', 'norm-helmet-of-calmness', 'norm-wine-gourd'],
      recommendedAffixIds: ['norm-copper-shield', 'norm-dodge-boots', 'norm-bloodrage-belt', 'norm-iron-shield', 'norm-crit-blade', 'norm-radiant-plate-armor', 'norm-qiankun-saber'],
      requiredAffixesText: [
        { en: 'Leech Sword', vi: 'Hút Máu Kiếm' },
        { en: 'Rattan Shield', vi: 'Đằng Thuẫn' },
        { en: 'Helmet of Calmness / Wine Gourd', vi: 'Định Tâm Khôi / Tửu Hồ Lô' },
      ],
      recommendedAffixesText: [
        { en: 'Copper Shield, Dodge Boots, Bloodrage Belt, Iron Shield, Crit Blade, Radiant Plate, Qiankun', vi: 'Đồng Thuẫn, Giày Né, Huyết Nộ, Thiết Thuẫn, Bạo Kích, Minh Quang, Càn Khôn' },
      ],
      exampleBuilds: [
        { name: { en: 'Sweep Lifesteal', vi: 'Hoành Tảo Hút Máu' }, setup: { en: 'Leech Sword + Rattan Shield + Helmet/Gourd + Copper/Dodge/Belt', vi: 'Hút Máu Kiếm + Đằng Thuẫn + Định Tâm/Hồ Lô + Đồng Thuẫn/Giày Né/Huyết Nộ' } },
      ],
      heroes: { en: 'Lü Bu > Sun Ce (Lü Bu sweep damage is monstrous).', vi: 'Lữ Bố > Tôn Sách (Lữ Bố quét Hoành Tảo sát thương cực bá đạo).' },
      policies: { en: 'Cavalry Mastery / Might Makes Right.', vi: 'Chuyên Tinh Kỵ Binh / Kẻ Mạnh Làm Vua.' },
      synergy: {
        bestPartners: { en: 'Heavy Cavalry, Twin Spearman', vi: 'Trọng Kỵ, Song Thương' },
      },
    },
  },
  {
    id: 'unit-heavy-cavalry',
    name: { en: 'Heavy Cavalry', vi: 'Trọng Kỵ Binh', zh: '重騎兵' },
    category: 'cavalry',
    attackType: 'melee',
    imagePath: './assets/units/heavy-cavalry.png',
    exclusiveWeaponId: 'ex-sledgehammer',
    description: {
      en: 'Armored CC vanguard—Ram stuns targets for 1 turn and disrupts enemy lines.',
      vi: 'Kỵ thiết giáp khống chế hàng đầu: chiêu Xung Chàng làm Choáng địch 1 lượt và phá đội hình.',
    },
    guide: {
      positioning: {
        en: 'Tanky stun cavalry acting as a mobile frontline disruptor for archers.',
        vi: 'Kỵ siêu trâu vừa làm lá chắn vừa húc Choáng phá vỡ đội hình địch.',
      },
      weaknessOrStrategy: {
        en: 'Vulnerable to braced frontline Spearmen.',
        vi: 'Ngại đụng trực diện Thương Binh giữ vị trí.',
      },
      requiredAffixIds: ['norm-copper-shield', 'norm-rattan-shield', 'norm-helmet-of-calmness', 'norm-wine-gourd'],
      recommendedAffixIds: ['norm-iron-shield', 'norm-dodge-boots', 'norm-bloodrage-belt', 'norm-pure-gold-shield', 'norm-sunfire-armor', 'norm-leech-sword', 'norm-radiant-plate-armor', 'norm-lamellar-cuirass'],
      requiredAffixesText: [
        { en: 'Copper Shield', vi: 'Đồng Thuẫn' },
        { en: 'Rattan Shield', vi: 'Đằng Thuẫn' },
        { en: 'Helmet of Calmness / Wine Gourd', vi: 'Định Tâm Khôi / Tửu Hồ Lô' },
      ],
      recommendedAffixesText: [
        { en: 'Iron Shield, Dodge Boots, Bloodrage Belt, Pure Gold Shield, Sunfire Armor, Leech Sword, Radiant Plate, Lamellar', vi: 'Thiết Thuẫn, Giày Né, Huyết Nộ, Xích Kim Thuẫn, Diễm Dương, Hút Máu, Minh Quang, Kim Ty' },
      ],
      exampleBuilds: [
        { name: { en: 'CC Bruiser Tank', vi: 'Thuẫn Kỵ Khống Chế' }, setup: { en: 'Copper + Rattan + Helmet/Gourd + Iron/Dodge/Belt/Pure Gold', vi: 'Đồng Thuẫn + Đằng Thuẫn + Định Tâm/Hồ Lô + Thiết Thuẫn/Giày Né/Huyết Nộ/Xích Kim' } },
      ],
      heroes: { en: 'Dong Zhuo > Hua Xiong.', vi: 'Đổng Trác > Hoa Hùng.' },
      policies: { en: 'Cavalry Mastery / Shield Mastery.', vi: 'Chuyên Tinh Kỵ Binh / Chuyên Tinh Thuẫn Binh.' },
      synergy: {
        bestPartners: { en: 'Crossbowman, Fire Bowman, Long Swordsman', vi: 'Liên Nỏ, Hỏa Cung, Trường Kiếm' },
      },
    },
  },

  // --- Siege Units (2) ---
  {
    id: 'unit-catapult',
    name: { en: 'Catapult', vi: 'Đại Nỏ Xa', zh: '大弩車' },
    category: 'siege',
    attackType: 'ranged',
    imagePath: './assets/units/catapult.png',
    description: {
      en: 'Early-game PvE & tile-farming MVP; ultra-long range piercing bolts.',
      vi: 'Vua khai hoang đầu trận! Tầm bắn siêu xa xuyên thấu hàng trước và pháo đài.',
    },
    guide: {
      positioning: {
        en: 'Core Day 1–2 tile-clearing siege engine (used in 1-Tank + 4-Catapult PvE farming comps).',
        vi: 'Khí giới nòng cốt khai hoang Ngày 1–2 (công thức chuẩn 1 Thuẫn + 4 Đại Nỏ Xa ăn đất Địa Ngục).',
      },
      requiredAffixIds: ['norm-rattan-shield', 'norm-darts', 'norm-helmet-of-calmness', 'norm-wine-gourd'],
      recommendedAffixIds: ['norm-crit-blade', 'norm-qiankun-saber', 'norm-lethal-umbrella', 'norm-time-flag', 'norm-hourglass', 'norm-crescent-blade'],
      requiredAffixesText: [
        { en: 'Rattan Shield, Darts, Helmet/Gourd (or pure unequipped 4-squad PvE volley)', vi: 'Đằng Thuẫn, Phi Tiêu, Định Tâm/Hồ Lô (đầu game đi 4 xe chay càn đất cực lời)' },
      ],
      recommendedAffixesText: [
        { en: 'Crit Blade, Qiankun Saber, Lethal Umbrella, Time Flag, Hourglass, Crescent Blade', vi: 'Bạo Kích, Càn Khôn, Thiên Cơ Tán, Thời Quang, Sa Lậu, Nguyệt Nha' },
      ],
      exampleBuilds: [
        { name: { en: 'Piercing Siege', vi: 'Xuyên Thấu Công Thành' }, setup: { en: 'Rattan + Darts + Helmet/Gourd + Crit/Qiankun/Umbrella', vi: 'Đằng Thuẫn + Phi Tiêu + Định Tâm/Hồ Lô + Bạo Kích/Càn Khôn/Thiên Cơ' } },
      ],
      policies: { en: 'Monster Bane (PvE farming) / Siege Specialist.', vi: 'Khắc Tinh Quái Dã (farm đất) / Cao Thủ Công Thành.' },
      synergy: {
        bestPartners: { en: 'Copper-Shield Heavy Shield / Hammer & Shield (PvE 1+4 comp)', vi: 'Trọng Thuẫn / Chùy Thuẫn mặc Đồng Thuẫn (bài 1+4 cày đất)' },
        functionality: { en: 'Zero-loss PvE tile clearing & long-range siege piercing.', vi: 'Khai hoang ít tốn máu & bắn xuyên tầm xa.' },
      },
    },
  },
  {
    id: 'unit-trebuchet',
    name: { en: 'Trebuchet', vi: 'Xe Bắn Đá', zh: '投石車' },
    category: 'siege',
    attackType: 'ranged',
    imagePath: './assets/units/trebuchet.png',
    description: {
      en: 'Heavy area-bombardment siege engine unlocked via Siege Conquest policy; wrecks walls.',
      vi: 'Khí giới oanh tạc diện rộng mở khóa qua chính sách Công Thành Lược Địa; chuyên phá thành và công trình.',
    },
    guide: {
      positioning: {
        en: 'Massive AoE bombardment & building-demolishing siege engine behind hard shield walls.',
        vi: 'Pháo đài oanh tạc diện rộng và phá công trình cực nhanh khi có thuẫn cứng bảo kê.',
      },
      requiredAffixIds: ['norm-rattan-shield', 'norm-darts', 'norm-helmet-of-calmness', 'norm-wine-gourd'],
      recommendedAffixIds: ['norm-crit-blade', 'norm-qiankun-saber', 'norm-lethal-umbrella', 'norm-time-flag', 'norm-hourglass', 'norm-spiked-mace'],
      requiredAffixesText: [
        { en: 'Rattan Shield, Darts, Helmet/Gourd', vi: 'Đằng Thuẫn, Phi Tiêu, Định Tâm/Hồ Lô' },
      ],
      recommendedAffixesText: [
        { en: 'Crit Blade, Qiankun Saber, Lethal Umbrella, Time Flag, Hourglass, Spiked Mace', vi: 'Bạo Kích, Càn Khôn, Thiên Cơ Tán, Thời Quang, Sa Lậu, Tiêm Thích Cầu' },
      ],
      exampleBuilds: [
        { name: { en: 'Area Bombardment', vi: 'Oanh Tạc Diện Rộng' }, setup: { en: 'Rattan + Darts + Helmet/Gourd + Crit/Qiankun/Umbrella', vi: 'Đằng Thuẫn + Phi Tiêu + Định Tâm/Hồ Lô + Bạo Kích/Càn Khôn/Thiên Cơ' } },
      ],
      policies: { en: 'Siege Conquest (Required to unlock) / Siege Specialist.', vi: 'Công Thành Lược Địa (Bắt buộc để mở khóa) / Cao Thủ Công Thành.' },
      synergy: {
        bestPartners: { en: 'Heavy Shield, Hammer & Shield (frontline stall)', vi: 'Trọng Thuẫn, Chùy Thuẫn (chắn tuyến đầu)' },
        functionality: { en: 'AoE siege bombardment & structure demolition.', vi: 'Ném đá diện rộng & hủy diệt thành lũy.' },
      },
    },
  },
];
