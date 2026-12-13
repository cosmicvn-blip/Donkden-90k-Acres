import { Unit } from '../types/unit';

export const INFANTRY_UNITS: Unit[] = [
  // --- Shield Units (6) ---
  {
    id: 'unit-hammer-shield-soldier',
    name: { en: 'Hammer & Shield Soldier', vi: 'Chùy Thuẫn Binh', zh: '錘盾兵' },
    category: 'shield',
    attackType: 'melee',
    imagePath: './assets/units/hammer-shield-soldier.png',
    exclusiveWeaponId: 'ex-iron-hammer',
    description: {
      en: 'T0 universal frontline tank; becomes even sturdier with 4-slot free forging.',
      vi: 'Thuẫn tuyến đầu đa dụng chuẩn T0; càng cứng cáp hơn khi mở đủ 4 ô rèn tự do.',
    },
    guide: {
      positioning: {
        en: 'T0 universal frontline protector; top-tier utility and durability after full forging.',
        vi: 'Thuẫn đa dụng bậc T0, bảo kê trung-hậu tuyến cực tốt và rất trâu sau khi rèn đủ đồ.',
      },
      weaknessOrStrategy: {
        en: 'Weak to Darts Broadsword Cavalry & Darts Bow Cavalry; high unit cost requires careful deployment.',
        vi: 'Ngại Đại Đao Kỵ hoặc Cung Kỵ cầm Phi Tiêu; chi phí đắt nên cần cân nhắc khi xuất trận.',
      },
      requiredAffixIds: ['norm-rattan-shield', 'norm-helmet-of-calmness', 'norm-wine-gourd', 'norm-copper-shield'],
      recommendedAffixIds: [
        'norm-blinding-pendant',
        'norm-mirror-armor',
        'norm-dodge-boots',
        'norm-radiant-plate-armor',
        'norm-lamellar-cuirass',
        'norm-iron-shield',
      ],
      avoidAffixIds: ['norm-pure-gold-shield', 'norm-chainmail', 'norm-sunfire-armor'],
      requiredAffixesText: [
        { en: 'Rattan Shield (Ranged DR)', vi: 'Đằng Thuẫn (Giảm Tầm Xa)' },
        { en: 'Helmet of Calmness / Wine Gourd', vi: 'Định Tâm Khôi / Tửu Hồ Lô' },
        { en: 'Copper Shield (~+43% effective HP, high early ROI)', vi: 'Đồng Thuẫn (~+43% máu hiệu dụng, cực lời đầu game)' },
      ],
      recommendedAffixesText: [
        { en: 'Blinding Pendant', vi: 'Huyễn Mục Trụy' },
        { en: 'Mirror Armor', vi: 'Hộ Tâm Kính' },
        { en: 'Dodge Boots', vi: 'Thiểm Tỵ Hài' },
        { en: 'Radiant Plate Armor', vi: 'Minh Quang Khải' },
        { en: 'Lamellar Cuirass', vi: 'Kim Ty Nhuyễn Giáp' },
        { en: 'Iron Shield', vi: 'Thiết Thuẫn' },
      ],
      usableOrAvoidAffixes: {
        en: 'Usable: Army Flag, Bloodrage Belt, Darksteel Staff. Avoid: Pure Gold Shield, Chainmail, Sunfire Armor (too squishy). Niche: DMG Reflection Armor with Twin Spearman.',
        vi: 'Dùng được: Quân Kỳ, Huyết Nộ Yêu Đái, Huyền Thiết Trượng. Không khuyên: Xích Kim Thuẫn, Tỏa Tử Giáp, Diễm Dương Khải. Bài dị: Giáp Phản Thương đi cùng Song Thương.',
      },
      exampleBuilds: [
        {
          name: { en: 'Pure Tank', vi: 'Thuần Chống Chịu' },
          setup: {
            en: 'Rattan Shield + Helmet/Gourd + Copper Shield + Blinding/Mirror/Dodge/Lamellar',
            vi: 'Đằng Thuẫn + Định Tâm/Hồ Lô + Đồng Thuẫn + Huyễn Mục/Hộ Tâm/Giày Né/Kim Ty',
          },
        },
        {
          name: { en: 'Dual Reduction', vi: 'Song Giảm Thương' },
          setup: {
            en: 'Radiant/Iron Shield/Mirror/Dodge (without Rattan) + Helmet/Gourd + Copper Shield',
            vi: 'Minh Quang/Thiết Thuẫn/Hộ Tâm/Giày Né + Định Tâm/Hồ Lô + Đồng Thuẫn',
          },
        },
        {
          name: { en: 'Anti-Gatekeep', vi: 'Chuyên Chống Kẹp Cửa' },
          setup: {
            en: 'Rattan Shield + Copper Shield + Blinding Pendant + Mirror/Dodge/Lamellar',
            vi: 'Đằng Thuẫn + Đồng Thuẫn + Huyễn Mục Trụy + Hộ Tâm/Giày Né/Kim Ty',
          },
        },
      ],
      secondaryExclusives: {
        en: 'Stops Twin Spearman, Lancer, Spearman & Shield, and Cavalry charges to shield backline bows.',
        vi: 'Chặn Song Thương, Trường Mâu, Thương Thuẫn và Kỵ Binh, bảo kê dàn cung tuyến sau.',
      },
      heroes: {
        en: 'Lian Po = Huang Gai (Lian Po boosts team DMG; Huang Gai protects & buffs backline ATK).',
        vi: 'Liêm Pha = Hoàng Cái (Liêm Pha thiên tăng sát thương đội; Hoàng Cái bảo kê và buff Công hậu tuyến).',
      },
      tactics: {
        en: 'High-tier "3-Turn Silence" > "Silence + Rage Drain"; Lian Po exclusives add Rage/Heal.',
        vi: 'Thao lược "Câm Lặng 3 Lượt" > "Câm Lặng Trừ Nộ"; đồ riêng Liêm Pha bù Nộ/Hồi máu.',
      },
      policies: {
        en: 'Shield Mastery / Might Makes Right; Guardian Aura for defense.',
        vi: 'Chuyên Tinh Thuẫn Binh / Kẻ Mạnh Làm Vua; Hào Quang Thủ Vệ khi thủ nhà.',
      },
      synergy: {
        bestPartners: { en: 'Crossbowman, Improved Crossbowman, Fire Bowman, Longbowman (Bow-Shield)', vi: 'Liên Nỏ, Cường Nỏ, Hỏa Cung, Trường Cung (Cung-Thuẫn)' },
        secondaryPartners: { en: 'Heavy Shield, Saber & Shield, Sword & Shield', vi: 'Trọng Thuẫn, Đao Thuẫn, Kiếm Thuẫn' },
        notRecommended: { en: 'Spearman & Shield (flies forward), Axe & Shield (low ROI)', vi: 'Thương Thuẫn (lao lên bỏ tuyến), Phủ Thuẫn (hiệu suất thấp)' },
        functionality: { en: 'Blocks divers & cavalry charges; anchors backline DPS.', vi: 'Chắn đột kích & kỵ binh, bảo vệ sát thương chủ lực tuyến sau.' },
        specialPlaystyles: { en: 'Bow-Shield Fortress Formation', vi: 'Đội hình Cung-Thuẫn kinh điển' },
      },
    },
  },
  {
    id: 'unit-sword-shield-soldier',
    name: { en: 'Sword & Shield Soldier', vi: 'Kiếm Thuẫn Binh', zh: '劍盾兵' },
    category: 'shield',
    attackType: 'melee',
    imagePath: './assets/units/sword-shield-soldier.png',
    exclusiveWeaponId: 'ex-sword-shield',
    description: {
      en: 'King of Shield units: low cost, consistent power, ideal for spamming every match.',
      vi: 'Anh cả hệ Thuẫn: chi phí thấp, sức mạnh ổn định, cực hợp đánh mọi trận.',
    },
    guide: {
      positioning: {
        en: 'Flagship Shield unit—low cost, reliable scaling, excels in both offense and sustained brawls.',
        vi: 'Thuẫn số 1 về độ ổn định và chi phí; công thủ toàn diện, đẩy ô rất khỏe.',
      },
      requiredAffixIds: ['norm-rattan-shield', 'norm-helmet-of-calmness', 'norm-wine-gourd'],
      recommendedAffixIds: [
        'norm-lethal-umbrella',
        'norm-mirror-armor',
        'norm-dodge-boots',
        'norm-radiant-plate-armor',
        'norm-lamellar-cuirass',
        'norm-iron-shield',
        'norm-darksteel-staff',
        'norm-copper-shield',
        'norm-hook-swords',
        'norm-qiankun-saber',
      ],
      requiredAffixesText: [
        { en: 'Rattan Shield (replaceable by Radiant Plate in special builds)', vi: 'Đằng Thuẫn (có thể thay bằng Minh Quang ở bài dị)' },
        { en: 'Helmet of Calmness > Wine Gourd', vi: 'Định Tâm Khôi > Tửu Hồ Lô' },
      ],
      recommendedAffixesText: [
        { en: 'Lethal Umbrella', vi: 'Thiên Cơ Tán' },
        { en: 'Mirror Armor', vi: 'Hộ Tâm Kính' },
        { en: 'Dodge Boots', vi: 'Thiểm Tỵ Hài' },
        { en: 'Radiant Plate Armor', vi: 'Minh Quang Khải' },
        { en: 'Lamellar Cuirass', vi: 'Kim Ty Nhuyễn Giáp' },
        { en: 'Iron Shield / Copper Shield / Darksteel Staff / Hook Swords / Qiankun', vi: 'Thiết Thuẫn / Đồng Thuẫn / Huyền Thiết / Song Câu / Càn Khôn' },
      ],
      exampleBuilds: [
        {
          name: { en: 'Pure Tank', vi: 'Thuần Chống Chịu' },
          setup: {
            en: 'Rattan Shield + Helmet/Gourd + Copper Shield + Blinding/Mirror/Dodge/Lamellar/Radiant',
            vi: 'Đằng Thuẫn + Định Tâm/Hồ Lô + Đồng Thuẫn + Huyễn Mục/Hộ Tâm/Giày Né/Kim Ty/Minh Quang',
          },
        },
        {
          name: { en: 'Bruiser Tank', vi: 'Thuẫn Công Thủ' },
          setup: {
            en: 'Rattan Shield + Helmet/Gourd + Lethal Umbrella + Mirror/Dodge/Radiant/Hook Swords/Qiankun',
            vi: 'Đằng Thuẫn + Định Tâm/Hồ Lô + Thiên Cơ Tán + Hộ Tâm/Giày Né/Minh Quang/Song Câu/Càn Khôn',
          },
        },
        {
          name: { en: 'Radiant Dual-DR', vi: 'Minh Quang Song Giảm' },
          setup: {
            en: 'Radiant Plate + Helmet + Lethal Umbrella/Mirror/Dodge + Lamellar/Darksteel/Copper/Qiankun',
            vi: 'Minh Quang + Định Tâm + Thiên Cơ/Hộ Tâm/Giày Né + Kim Ty/Huyền Thiết/Đồng Thuẫn/Càn Khôn',
          },
        },
        {
          name: { en: 'Reflect / Sunfire', vi: 'Phản Thương / Hỏa Giáp' },
          setup: {
            en: 'Radiant Plate + Helmet + DMG Reflection or Sunfire + Survival slot',
            vi: 'Minh Quang + Định Tâm + Giáp Phản Thương hoặc Diễm Dương + 1 món sinh tồn',
          },
        },
      ],
      heroes: {
        en: 'Cao Cao > Deng Ai (Cao Cao max-stack +15% HP & ATK is top priority).',
        vi: 'Tào Tháo > Đặng Ngải (Tào Tháo tích tối đa +15% HP & Công là lựa chọn số 1).',
      },
      policies: {
        en: 'Shield Mastery / Might Makes Right.',
        vi: 'Chuyên Tinh Thuẫn Binh / Kẻ Mạnh Làm Vua.',
      },
      synergy: {
        bestPartners: { en: 'Modao Soldier (anti-cavalry), Crossbowman, Fire Bowman', vi: 'Mạch Đao Binh (chém kỵ), Liên Nỏ, Hỏa Cung' },
        secondaryPartners: { en: 'Lancer, Dagger-axe Soldier, Bow Cavalry', vi: 'Trường Mâu, Trường Qua, Cung Kỵ' },
        functionality: { en: 'Frontline map pressure and consistent team DPS.', vi: 'Đẩy đất ép sân và gây sát thương ổn định.' },
        specialPlaystyles: { en: 'Range+1 Sword & Shield with Axe & Shield or Heavy Cavalry.', vi: 'Kiếm Thuẫn +1 tầm đánh đi cùng Phủ Thuẫn hoặc Trọng Kỵ.' },
      },
    },
  },
  {
    id: 'unit-heavy-shield-soldier',
    name: { en: 'Heavy Shield Soldier', vi: 'Trọng Thuẫn Binh', zh: '重盾兵' },
    category: 'shield',
    attackType: 'melee',
    imagePath: './assets/units/heavy-shield-soldier.png',
    exclusiveWeaponId: 'ex-heavy-shield',
    description: {
      en: 'Hardest wall in the game once tactics are complete, though costly (140% upkeep).',
      vi: 'Bức tường cứng nhất game khi đủ thao lược, nhưng chi phí cao (140%).',
    },
    guide: {
      positioning: {
        en: 'Ultimate meatshield tank—absorbs massive punishment to buy time for backline archers.',
        vi: 'Thuẫn lì đòn nhất, máu cực dày để câu giờ cho tuyến sau xả sát thương.',
      },
      requiredAffixIds: ['norm-rattan-shield', 'norm-helmet-of-calmness', 'norm-wine-gourd', 'norm-copper-shield'],
      recommendedAffixIds: ['norm-blinding-pendant', 'norm-mirror-armor', 'norm-dodge-boots', 'norm-radiant-plate-armor', 'norm-iron-shield'],
      requiredAffixesText: [
        { en: 'Rattan Shield', vi: 'Đằng Thuẫn' },
        { en: 'Helmet of Calmness / Wine Gourd', vi: 'Định Tâm Khôi / Tửu Hồ Lô' },
        { en: 'Copper Shield', vi: 'Đồng Thuẫn' },
      ],
      recommendedAffixesText: [
        { en: 'Blinding Pendant, Mirror Armor, Dodge Boots, Radiant Plate, Iron Shield (Lamellar weaker in True DMG meta)', vi: 'Huyễn Mục, Hộ Tâm Kính, Giày Né, Minh Quang, Thiết Thuẫn (Kim Ty yếu hơn khi gặp nhiều ST Chuẩn)' },
      ],
      exampleBuilds: [
        {
          name: { en: 'Pure Wall', vi: 'Thuần Tường Thành' },
          setup: { en: 'Rattan Shield + Helmet/Gourd + Copper Shield + Blinding/Mirror/Dodge', vi: 'Đằng Thuẫn + Định Tâm/Hồ Lô + Đồng Thuẫn + Huyễn Mục/Hộ Tâm/Giày Né' },
        },
        {
          name: { en: 'Dual DR', vi: 'Song Giảm Thương' },
          setup: { en: 'Pick 2 of (Mirror/Dodge/Radiant/Blinding) + Helmet/Gourd + Copper Shield', vi: 'Chọn 2 trong (Hộ Tâm/Giày Né/Minh Quang/Huyễn Mục) + Định Tâm/Hồ Lô + Đồng Thuẫn' },
        },
        {
          name: { en: 'Reflect / Burn', vi: 'Phản Thương / Hỏa Giáp' },
          setup: { en: 'Rattan/Radiant + Helmet + Reflection or Sunfire + Copper Shield', vi: 'Đằng Thuẫn/Minh Quang + Định Tâm + Phản Thương hoặc Diễm Dương + Đồng Thuẫn' },
        },
      ],
      heroes: {
        en: 'Wei Xiaokuan = Zhou Tai > Cao Ren (Wei Xiaokuan taunts & cuts all DMG incl. True DMG by 50%; Zhou Tai shields allies with 30% DR).',
        vi: 'Vi Hiếu Khoan = Chu Thái > Tào Nhân (Vi Hiếu Khoan khiêu khích + giảm 50% mọi sát thương kể cả ST Chuẩn; Chu Thái giảm 30% ST cho đồng đội).',
      },
      tactics: {
        en: 'Mini Copper Shield > Cao Ren exclusive; Zhou Tai/Wei Xiaokuan exclusives, Mini Gourd, Shield Wall +1.',
        vi: 'Tiểu Đồng Thuẫn > đồ riêng Tào Nhân; đồ riêng Chu Thái/Vi Hiếu Khoan, Tiểu Hồ Lô, Lập Thuẫn +1.',
      },
      policies: {
        en: 'Shield Mastery optional—save policy slots for Barter & Trade or Relentless Training.',
        vi: 'Chuyên Tinh Thuẫn Binh không bắt buộc, nên ưu tiên Giao Năng Dịch Tác hoặc Tinh Tiến Bất Giải.',
      },
      synergy: {
        bestPartners: { en: 'Crossbowman, Fire Bowman, Longbowman', vi: 'Liên Nỏ, Hỏa Cung, Trường Cung' },
        secondaryPartners: { en: 'Hammer & Shield (Dual-Tank Bow comp), Modao Soldier', vi: 'Chùy Thuẫn (Song Thuẫn + Cung), Mạch Đao' },
        functionality: { en: 'Outlasts and grinds down enemies for slow-scaling archers.', vi: 'Chống chịu câu giờ cho cung thủ bắn rỉa thắng giao tranh.' },
      },
    },
  },
  {
    id: 'unit-saber-shield-soldier',
    name: { en: 'Saber & Shield Soldier', vi: 'Đao Thuẫn Binh', zh: '刀盾兵' },
    category: 'shield',
    attackType: 'melee',
    imagePath: './assets/units/saber-shield-soldier.png',
    exclusiveWeaponId: 'ex-wood-shield',
    description: {
      en: 'Core of Xu Sheng Immunity comp; huge shields make it tankier than Heavy Shield vs True DMG.',
      vi: 'Hạt nhân đội hình Miễn Dịch Từ Thịnh; lượng khiên dày giúp cứng hơn Trọng Thuẫn trước Sát Thương Chuẩn.',
    },
    guide: {
      positioning: {
        en: 'Xu Sheng control-immunity anchor; shields absorb True DMG bursts effectively.',
        vi: 'Nòng cốt đội hình Miễn Dịch (Từ Thịnh); lớp lá chắn cực hiệu quả chống sốc Sát Thương Chuẩn.',
      },
      requiredAffixIds: ['norm-rattan-shield', 'norm-helmet-of-calmness', 'norm-wine-gourd', 'norm-copper-shield'],
      recommendedAffixIds: ['norm-blinding-pendant', 'norm-pure-gold-shield', 'norm-mirror-armor', 'norm-dodge-boots', 'norm-radiant-plate-armor', 'norm-iron-shield', 'norm-lamellar-cuirass'],
      requiredAffixesText: [
        { en: 'Rattan Shield', vi: 'Đằng Thuẫn' },
        { en: 'Helmet of Calmness / Wine Gourd', vi: 'Định Tâm Khôi / Tửu Hồ Lô' },
        { en: 'Copper Shield', vi: 'Đồng Thuẫn' },
      ],
      recommendedAffixesText: [
        { en: 'Blinding Pendant, Pure Gold Shield, Mirror Armor, Dodge Boots, Radiant Plate, Iron Shield, Lamellar Cuirass', vi: 'Huyễn Mục, Xích Kim Thuẫn, Hộ Tâm, Giày Né, Minh Quang, Thiết Thuẫn, Kim Ty' },
      ],
      exampleBuilds: [
        {
          name: { en: 'Immunity Tank', vi: 'Thuẫn Miễn Dịch' },
          setup: { en: 'Rattan Shield + Helmet/Gourd + Copper Shield + Pure Gold Shield/Blinding/Mirror', vi: 'Đằng Thuẫn + Định Tâm/Hồ Lô + Đồng Thuẫn + Xích Kim/Huyễn Mục/Hộ Tâm' },
        },
        {
          name: { en: 'Reflect / Sunfire', vi: 'Phản Thương / Hỏa Giáp' },
          setup: { en: 'Rattan Shield + Radiant Plate + Helmet + Reflection or Sunfire', vi: 'Đằng Thuẫn + Minh Quang + Định Tâm + Phản Thương hoặc Diễm Dương' },
        },
      ],
      heroes: {
        en: 'Xu Sheng > Yue Jin (Xu Sheng immunity is rare and game-defining).',
        vi: 'Từ Thịnh > Nhạc Tiến (hiệu ứng miễn khống chế của Từ Thịnh cực hiếm và giá trị).',
      },
      tactics: {
        en: 'Xu Sheng Exclusive > Shield Effect +30% > DMG Reduction 20%.',
        vi: 'Thao lược riêng Từ Thịnh > Hiệu quả Lá Chắn +30% > Giảm Thương 20%.',
      },
      policies: { en: 'Shield Mastery optional.', vi: 'Chuyên Tinh Thuẫn Binh không bắt buộc.' },
      synergy: {
        bestPartners: { en: 'Modao Soldier, Lancer, Twin Spearman (immunity prevents skill lock)', vi: 'Mạch Đao, Trường Mâu, Song Thương (miễn dịch giúp ra chiêu mượt)' },
        secondaryPartners: { en: 'Crossbowman, Fire Bowman (shield protection)', vi: 'Liên Nỏ, Hỏa Cung (bảo vệ bằng lá chắn)' },
        functionality: { en: 'Shields allies and dominates chaotic multi-squad brawls.', vi: 'Tạo khiên bảo vệ đồng đội, rất mạnh trong hỗn chiến.' },
      },
    },
  },
  {
    id: 'unit-spearman-shield-soldier',
    name: { en: 'Spearman & Shield Soldier', vi: 'Thương Thuẫn Binh', zh: '槍盾兵' },
    category: 'shield',
    attackType: 'melee',
    imagePath: './assets/units/spearman-shield-soldier.png',
    exclusiveWeaponId: 'ex-long-spear',
    description: {
      en: 'Hero-dependent bruiser shield that charges into enemy backlines and counters bows.',
      vi: 'Thuẫn công thủ phụ thuộc Tướng và "3 Đỡ Đòn"; lao thẳng vào đội hình địch khắc chế Cung.',
    },
    guide: {
      positioning: {
        en: 'Bruiser vanguard dependent on "Triple Parry" tactics; dashes past frontlines to pressure archers.',
        vi: 'Thuẫn tấn công lao thẳng qua tuyến đầu để ép chết dàn cung thủ tuyến sau.',
      },
      requiredAffixIds: ['norm-rattan-shield', 'norm-helmet-of-calmness', 'norm-radiant-plate-armor'],
      recommendedAffixIds: ['norm-wine-gourd', 'norm-copper-shield', 'norm-mirror-armor', 'norm-dodge-boots', 'norm-iron-shield', 'norm-lamellar-cuirass', 'norm-blinding-pendant', 'norm-crit-blade', 'norm-dual-axe', 'norm-bloodrage-belt', 'norm-darksteel-staff'],
      requiredAffixesText: [
        { en: 'Rattan Shield', vi: 'Đằng Thuẫn' },
        { en: 'Helmet of Calmness > Wine Gourd', vi: 'Định Tâm Khôi > Tửu Hồ Lô' },
        { en: 'Radiant Plate Armor (Max HP scales Charge DMG)', vi: 'Minh Quang Khải (Máu cao giúp Xung Phong cực đau)' },
      ],
      recommendedAffixesText: [
        { en: 'Copper Shield, Mirror Armor, Dodge Boots, Crit Blade, Dual Axe, Bloodrage Belt, Darksteel Staff', vi: 'Đồng Thuẫn, Hộ Tâm, Giày Né, Bạo Kích Đao, Song Phủ, Huyết Nộ Yêu Đái, Huyền Thiết' },
      ],
      exampleBuilds: [
        {
          name: { en: 'Bruiser (Recommended)', vi: 'Thuẫn Công Thủ (Khuyên dùng)' },
          setup: { en: 'Rattan + Radiant + Helmet + Crit / Dual Axe / Belt / Darksteel', vi: 'Đằng Thuẫn + Minh Quang + Định Tâm + Bạo Kích/Song Phủ/Huyết Nộ/Huyền Thiết' },
        },
        {
          name: { en: 'Pure Tank', vi: 'Thuần Thủ' },
          setup: { en: 'Rattan + Radiant + Helmet/Gourd + Copper/Blinding/Mirror/Dodge', vi: 'Đằng Thuẫn + Minh Quang + Định Tâm/Hồ Lô + Đồng Thuẫn/Huyễn Mục/Hộ Tâm/Giày Né' },
        },
      ],
      heroes: {
        en: 'Gao Shun = Zhang Fei (must bring; Gao Shun can buff another DPS squad too).',
        vi: 'Cao Thuận = Trương Phi (bắt buộc có tướng; Cao Thuận còn buff công cho đội khác).',
      },
      tactics: {
        en: 'Double Parry > Charge DMG +20% > Gao Shun Exclusive > Zhang Fei Exclusive.',
        vi: 'Song Đỡ Đòn > Sát thương Xung Phong +20% > Riêng Cao Thuận > Riêng Trương Phi.',
      },
      policies: { en: 'Shield Mastery / Might Makes Right (optional).', vi: 'Chuyên Tinh Thuẫn / Kẻ Mạnh Làm Vua (tùy chọn).' },
      synergy: {
        bestPartners: { en: 'Twin Spearman, Leap-Slash Cavalry, Modao (dive together)', vi: 'Song Thương, Kiếm Kỵ, Mạch Đao (cùng lao vào đánh)' },
        secondaryPartners: { en: 'Lancer, Longspearman (offensive maps)', vi: 'Trường Mâu, Trường Thương (khi đi công)' },
        notRecommended: { en: 'Bowmen (leaves them exposed), Defense tiles (easily gatekept)', vi: 'Cung Binh (lao lên bỏ mặc cung), Ô thủ (dễ bị kẹp cửa)' },
        functionality: { en: 'Anti-archer diving bruiser.', vi: 'Thuẫn công chuyên lao cắt tuyến sau khắc chế cung.' },
      },
    },
  },
  {
    id: 'unit-axe-shield-soldier',
    name: { en: 'Axe & Shield Soldier', vi: 'Phủ Thuẫn Binh', zh: '斧盾兵' },
    category: 'shield',
    attackType: 'melee',
    imagePath: './assets/units/axe-shield-soldier.png',
    exclusiveWeaponId: 'ex-axe-shield',
    description: {
      en: 'Buffed bounce +1 & strong Meng Huo tactics; best as a brawling off-tank, not solo MT.',
      vi: 'Phủ Thuẫn được tăng số lần nảy rìu +1; hợp làm phụ thuẫn gây sát thương hỗn chiến, không nên đứng tank chính.',
    },
    guide: {
      positioning: {
        en: 'Off-tank damage dealer utilizing ricochet axes and Hook Swords proc.',
        vi: 'Phụ thuẫn gây sát thương lan nhờ nảy rìu kết hợp Song Câu.',
      },
      requiredAffixIds: ['norm-rattan-shield', 'norm-lethal-umbrella', 'norm-helmet-of-calmness', 'norm-wine-gourd', 'norm-hook-swords'],
      recommendedAffixIds: ['norm-dual-axe', 'norm-darksteel-staff', 'norm-mace', 'norm-dodge-boots', 'norm-radiant-plate-armor', 'norm-lamellar-cuirass', 'norm-copper-shield', 'norm-battle-axe', 'norm-billhook'],
      requiredAffixesText: [
        { en: 'Rattan Shield / Lethal Umbrella', vi: 'Đằng Thuẫn / Thiên Cơ Tán' },
        { en: 'Helmet of Calmness / Wine Gourd', vi: 'Định Tâm Khôi / Tửu Hồ Lô' },
        { en: 'Hook Swords', vi: 'Song Câu' },
      ],
      recommendedAffixesText: [
        { en: 'Dual Axe, Darksteel Staff, Mace, Dodge Boots, Radiant Plate, Lamellar, Copper Shield, Battle Axe, Billhook', vi: 'Song Phủ, Huyền Thiết, Lang Nha, Giày Né, Minh Quang, Kim Ty, Đồng Thuẫn, Chiến Phủ, Câu Liêm' },
      ],
      exampleBuilds: [
        {
          name: { en: 'Off-Tank DPS (Recommended)', vi: 'Phụ Thuẫn Sát Thương' },
          setup: { en: 'Rattan/Umbrella + Helmet/Gourd + Hook Swords + Dual Axe/Darksteel/Mace/Dodge', vi: 'Đằng Thuẫn/Thiên Cơ + Định Tâm/Hồ Lô + Song Câu + Song Phủ/Huyền Thiết/Lang Nha/Giày Né' },
        },
        {
          name: { en: 'Midline +1 Range', vi: 'Trung Tuyến +1 Tầm' },
          setup: { en: 'Range+1 + Helmet + Hook Swords + Dual Axe', vi: '+1 Tầm + Định Tâm + Song Câu + Song Phủ' },
        },
      ],
      heroes: { en: 'Meng Huo (or borrow Shield-class Rage heroes).', vi: 'Mạnh Hoạch (hoặc mượn tướng hệ Thuẫn lấy Nộ).' },
      tactics: { en: 'Bounce +1 > Attack Range +1 >= Rage > Meng Huo Exclusive.', vi: 'Số lần nảy +1 > Tầm đánh +1 >= Nộ > Riêng Mạnh Hoạch.' },
      policies: { en: 'Might Makes Right > Shield Mastery (Relies on Hook Swords DMG).', vi: 'Kẻ Mạnh Làm Vua > Chuyên Tinh Thuẫn (cần tăng sát thương Song Câu).' },
      synergy: {
        bestPartners: { en: 'Heavy Cavalry, Twin Spearman, Long Swordsman', vi: 'Trọng Kỵ, Song Thương, Trường Kiếm' },
        notRecommended: { en: 'Solo main tank or fragile ranged comps', vi: 'Đứng tank đơn độc hoặc đi với cung mỏng máu' },
        functionality: { en: 'Ricochet brawling off-tank.', vi: 'Phụ thuẫn nảy rìu hỗ trợ sát thương hỗn chiến.' },
      },
    },
  },

  // --- Spear Units (6) ---
  {
    id: 'unit-longspearman',
    name: { en: 'Longspearman', vi: 'Trường Thương Binh', zh: '長槍兵' },
    category: 'spear',
    attackType: 'melee',
    imagePath: './assets/units/longspearman.png',
    exclusiveWeaponId: 'ex-spear',
    description: {
      en: 'Zhao Yun hero carry—deadly in skirmishes, vulnerable to hard counters in big wars.',
      vi: 'Quân chủ lực của Triệu Vân: đánh nhỏ lẻ cực mạnh nhưng đại chiến dễ bị khắc chế.',
    },
    guide: {
      positioning: {
        en: 'Hero-centric dodge carry (Zhao Yun). Wait for enemy to fill 5 slots before committing.',
        vi: 'Thương né tránh theo tướng (Triệu Vân). Nên đợi địch lấp đủ 5 đội rồi mới thả vào tránh bị khắc chế.',
      },
      weaknessOrStrategy: {
        en: 'Countered by Range+1 high-ATK Bows, Diaochan, Toxibowmen, Dagger-axe, Hammer & Shield.',
        vi: 'Sợ Cung +1 tầm công cao, Điêu Thuyền, Độc Cung, Trường Qua, Chùy Thuẫn.',
      },
      requiredAffixIds: ['norm-rattan-shield', 'norm-leech-sword', 'norm-dodge-boots'],
      recommendedAffixIds: ['norm-lethal-umbrella', 'norm-time-flag', 'norm-thousand-tempered-blade', 'norm-mirror-armor', 'norm-dual-axe', 'norm-lamellar-cuirass', 'norm-battle-axe', 'norm-darksteel-staff'],
      requiredAffixesText: [
        { en: 'Rattan Shield', vi: 'Đằng Thuẫn' },
        { en: 'Leech Sword (Lifesteal)', vi: 'Hút Máu Kiếm' },
        { en: 'Dodge Boots', vi: 'Thiểm Tỵ Hài' },
      ],
      recommendedAffixesText: [
        { en: 'Lethal Umbrella, Time Flag (HP), Thousand Tempered Blade, Mirror Armor, Dual Axe, Lamellar', vi: 'Thiên Cơ Tán, Thời Quang Kỳ (Máu), Bách Tích Đao, Hộ Tâm, Song Phủ, Kim Ty' },
      ],
      exampleBuilds: [
        {
          name: { en: 'Dodge Tank Spec', vi: 'Chuyên Né Tránh' },
          setup: { en: 'Rattan Shield + Dodge Boots + Time Flag (HP) + Helmet/Gourd', vi: 'Đằng Thuẫn + Giày Né + Thời Quang Kỳ (Máu) + Định Tâm/Hồ Lô' },
        },
      ],
      heroes: { en: 'Zhao Yun > Miaozhen = Chen Dao (Zhao Yun Dodge-Rage + 2% Dodge Heal is core).', vi: 'Triệu Vân > Diệu Trinh = Trần Đáo (Triệu Vân Né tăng Nộ + Né hồi 2% máu là cốt lõi).' },
      policies: { en: 'Guardian Aura (Defense), Spear Mastery (if no Lifesteal), Might Makes Right.', vi: 'Hào Quang Thủ Vệ, Chuyên Tinh Thương Binh (nếu thiếu Hút Máu), Kẻ Mạnh Làm Vua.' },
      synergy: {
        bestPartners: { en: 'Tank Long Swordsman, Longspearman (shreds Cavalry)', vi: 'Trường Kiếm thủ, Trường Thương (trị Kỵ cực mạnh)' },
        notRecommended: { en: 'Fragile Shield frontlines', vi: 'Dàn thuẫn mỏng (Trường Thương khá giấy nếu không đủ né)' },
        functionality: { en: 'Hero dodge duelist.', vi: 'Đơn binh né tránh đánh lẻ cực mạnh.' },
      },
    },
  },
  {
    id: 'unit-lancer',
    name: { en: 'Lancer', vi: 'Trường Mâu Binh', zh: '長矛兵' },
    category: 'spear',
    attackType: 'melee',
    imagePath: './assets/units/lancer.png',
    exclusiveWeaponId: 'ex-lance',
    description: {
      en: 'High potential vs Cavalry & Bow, but requires 3 rare rolls (+1 Range, Rage, Darts).',
      vi: 'Sức mạnh cao khắc Kỵ & Cung, nhưng khó ghép đủ 3 dòng (+1 Tầm, Nộ, Phi Tiêu).',
    },
    guide: {
      positioning: {
        en: 'Backline-piercing javelin spear; heavily dependent on hitting Range+1, Dual Axe, and Darts together.',
        vi: 'Thương phóng lao sát thương lớn nhưng rất kén đồ (cần đồng thời +1 tầm, Nộ và Phi Tiêu).',
      },
      requiredAffixIds: ['norm-meteor-hammer', 'norm-dual-axe', 'norm-darts'],
      recommendedAffixIds: ['norm-darksteel-staff', 'norm-leech-sword', 'norm-hourglass', 'norm-mace', 'norm-helmet-of-calmness'],
      requiredAffixesText: [
        { en: 'Range +1 (Meteor Hammer)', vi: 'Tầm +1 (Lưu Tinh Chùy)' },
        { en: 'Rage (Dual Axe)', vi: 'Tăng Nộ (Song Phủ)' },
        { en: 'Darts (True DMG)', vi: 'Phi Tiêu (Chuyển ST Chuẩn)' },
      ],
      recommendedAffixesText: [
        { en: 'Darksteel Staff > Leech Sword = Hourglass = Mace = Helmet of Calmness', vi: 'Huyền Thiết Trượng > Hút Máu Kiếm = Sa Lậu = Lang Nha = Định Tâm' },
      ],
      heroes: { en: 'Zhang He = Qin Liangyu (Grade-2 is sufficient); Rage tactics compress skill cycle.', vi: 'Trương Cáp = Tần Lương Ngọc; thao lược Nộ giúp ra chiêu liên tục.' },
      policies: { en: 'Spear Mastery (essential without Lifesteal), Might Makes Right.', vi: 'Chuyên Tinh Thương (rất quan trọng nếu thiếu Hút Máu), Kẻ Mạnh Làm Vua.' },
      synergy: {
        bestPartners: { en: 'Hammer & Shield, Saber & Shield, any Shield (except Spear & Shield)', vi: 'Chùy Thuẫn, Đao Thuẫn, mọi Thuẫn (trừ Thương Thuẫn)' },
        secondaryPartners: { en: 'Dagger-axe Soldier (6 Lancers + 3 Dagger-axe)', vi: 'Trường Qua (6 Mâu + 3 Qua)' },
        functionality: { en: 'Counters Cavalry & Archers; weak into Hammer & Shield.', vi: 'Khắc chế Kỵ & Cung; ngại Chùy Thuẫn.' },
      },
    },
  },
  {
    id: 'unit-dagger-axe-soldier',
    name: { en: 'Dagger-axe Soldier', vi: 'Trường Qua Binh', zh: '長戈兵' },
    category: 'spear',
    attackType: 'melee',
    imagePath: './assets/units/dagger-axe-soldier.png',
    exclusiveWeaponId: 'ex-dagger-axe',
    description: {
      en: 'Top-tier tactical support spearman; pairs flexibly with Shields, Spears, or Cavalry.',
      vi: 'Thương hỗ trợ hạng ưu: kẹp 1 đội vào đội hình Thuẫn/Thương/Kỵ đều cực kỳ lợi hại.',
    },
    guide: {
      positioning: {
        en: 'Premier debuff/support spearman (Disarm & ATK down); thrives on Zhou Yu Qiankun build or 8-Shield + 1 Dagger-axe.',
        vi: 'Binh chủng hỗ trợ số 1 (giảm công, tăng sát thương cho đồng đội); kẹp rất hợp kiểu 8 Thuẫn + 1 Trường Qua.',
      },
      requiredAffixIds: ['norm-dual-axe', 'norm-meteor-hammer'],
      recommendedAffixIds: ['norm-darksteel-staff', 'norm-mace', 'norm-hook-swords', 'norm-time-flag', 'norm-qiankun-saber', 'norm-flying-guillotine', 'norm-helmet-of-calmness', 'norm-copper-shield'],
      avoidAffixIds: ['norm-billhook'],
      requiredAffixesText: [
        { en: 'Rage (Dual Axe)', vi: 'Nộ khí (Song Phủ)' },
        { en: 'Range +1 (Meteor Hammer)', vi: 'Tầm +1 (Lưu Tinh Chùy)' },
      ],
      recommendedAffixesText: [
        { en: 'Darksteel Staff, Mace + Hook Swords, Time Flag + Qiankun Saber, Flying Guillotine, Helmet, Copper Shield', vi: 'Huyền Thiết, Lang Nha + Song Câu, Thời Quang + Càn Khôn, Huyết Tích Tử, Định Tâm, Đồng Thuẫn' },
      ],
      usableOrAvoidAffixes: { en: 'Avoid: Billhook.', vi: 'Không khuyên dùng: Câu Liêm.' },
      heroes: { en: 'Zhou Yu > Bai Qi > Li Mu (Zhou Yu Mini-Qiankun is core for Qiankun build).', vi: 'Chu Du > Bạch Khởi > Lý Mục (Tiểu Càn Khôn của Chu Du là linh hồn lối đánh Càn Khôn).' },
      policies: { en: 'Spear Mastery; take Weapon Mastery in Qiankun setups.', vi: 'Chuyên Tinh Thương Binh.' },
      synergy: {
        bestPartners: { en: 'Universal melee (Spear / Shield / Cavalry)', vi: 'Đa dụng mọi đội cận chiến (Thương / Thuẫn / Kỵ)' },
        secondaryPartners: { en: 'Shield Mix (8 Shields + 1 Dagger-axe)', vi: 'Kẹp Thuẫn (8 Thuẫn + 1 Trường Qua)' },
        functionality: { en: 'Team amp, enemy ATK debuff, Qiankun core.', vi: 'Buff sát thương đội, giảm công địch, hạt nhân lối Càn Khôn.' },
      },
    },
  },
  {
    id: 'unit-modao-soldier',
    name: { en: 'Modao Soldier', vi: 'Mạch Đao Binh', zh: '陌刀兵' },
    category: 'spear',
    attackType: 'melee',
    imagePath: './assets/units/modao-soldier.png',
    exclusiveWeaponId: 'ex-modao-saber',
    description: {
      en: 'Most consistent melee DPS & Cavalry shredder—highly recommended for beginners.',
      vi: 'Sát thương cận chiến ổn định nhất hệ Thương, chuyên chém Kỵ Binh, cực hợp cho tân thủ.',
    },
    guide: {
      positioning: {
        en: 'Reliable frontline/midline melee shredder; guaranteed max damage rolls melt Cavalry.',
        vi: 'Nguồn sát thương cận chiến ổn định bậc nhất, chém Kỵ như chém chuối.',
      },
      requiredAffixIds: ['norm-meteor-hammer', 'norm-leech-sword', 'norm-thousand-tempered-blade'],
      recommendedAffixIds: ['norm-time-flag', 'norm-qiankun-saber', 'norm-darksteel-staff', 'norm-crit-blade', 'norm-longyan-sword', 'norm-darts', 'norm-mace', 'norm-hourglass', 'norm-silver-serpent-whip', 'norm-helmet-of-calmness', 'norm-lethal-umbrella', 'norm-flying-guillotine'],
      requiredAffixesText: [
        { en: 'Range +1 (Meteor Hammer)', vi: 'Tầm +1 (Lưu Tinh Chùy)' },
        { en: 'Lifesteal (Leech Sword or Thousand Tempered Blade)', vi: 'Hút Máu (Hút Máu Kiếm hoặc Bách Tích Đao)' },
      ],
      recommendedAffixesText: [
        { en: 'Time Flag + Qiankun Saber, Darksteel Staff, Crit Blade, Longyan Sword, Darts, Mace, Hourglass', vi: 'Thời Quang + Càn Khôn, Huyền Thiết, Bạo Kích, Long Uyên, Phi Tiêu, Lang Nha, Sa Lậu' },
      ],
      heroes: { en: 'Yu Jin, Li Siye (Yu Jin "Ignore 30% DR" + "+1 Range" is core).', vi: 'Vu Cấm, Lý Tự Nghiệp (Vu Cấm "Bỏ qua 30% Giảm Thương" + "+1 Tầm" là cốt lõi).' },
      policies: { en: 'Spear Mastery (if no Lifesteal), Might Makes Right.', vi: 'Chuyên Tinh Thương (nếu thiếu Hút Máu), Kẻ Mạnh Làm Vua.' },
      synergy: {
        bestPartners: { en: 'Any Shield unit (Beginner friendly)', vi: 'Bất kỳ Thuẫn Binh nào (rất thân thiện tân thủ)' },
        functionality: { en: 'Consistent DPS & Cavalry counter.', vi: 'Gây sát thương ổn định, khắc tinh Kỵ Binh.' },
      },
    },
  },
  {
    id: 'unit-long-swordsman',
    name: { en: 'Long Swordsman', vi: 'Trường Kiếm Binh', zh: '長劍兵' },
    category: 'spear',
    attackType: 'melee',
    imagePath: './assets/units/long-swordsman.png',
    exclusiveWeaponId: 'ex-two-handed-sword',
    description: {
      en: 'Tankiest Spear unit—versatile brawler in chaotic sieges with many build paths.',
      vi: 'Binh chủng trâu nhất hệ Thương, cực mạnh trong công thành và hỗn chiến với nhiều kiểu lên đồ.',
    },
    guide: {
      positioning: {
        en: 'Durable brawling Spear; sustains via Whirlwind Bleed healing and handles mixed city fights.',
        vi: 'Thương cận chiến cứng cáp nhất, hồi máu từ Chảy Máu và rất đa năng khi đánh thành.',
      },
      requiredAffixIds: ['norm-rattan-shield', 'norm-leech-sword'],
      recommendedAffixIds: ['norm-time-flag', 'norm-lethal-umbrella', 'norm-radiant-plate-armor', 'norm-helmet-of-calmness', 'norm-thousand-tempered-blade', 'norm-longyan-sword', 'norm-iron-shield', 'norm-mirror-armor', 'norm-crit-blade', 'norm-dual-axe', 'norm-copper-shield', 'norm-lamellar-cuirass', 'norm-hook-swords', 'norm-mace', 'norm-circle-blade', 'norm-battle-axe', 'norm-dodge-boots', 'norm-darksteel-staff', 'norm-hourglass'],
      requiredAffixesText: [
        { en: 'Rattan Shield', vi: 'Đằng Thuẫn' },
        { en: 'Lifesteal (Leech Sword)', vi: 'Hút Máu (Hút Máu Kiếm)' },
      ],
      recommendedAffixesText: [
        { en: 'Time Flag, Lethal Umbrella, Radiant Plate, Helmet, Longyan, Mirror, Crit, Dual Axe', vi: 'Thời Quang Kỳ, Thiên Cơ Tán, Minh Quang Khải, Định Tâm, Long Uyên, Hộ Tâm, Bạo Kích, Song Phủ' },
      ],
      exampleBuilds: [
        { name: { en: 'Standard Tank', vi: 'Thuần Chống Chịu' }, setup: { en: 'Rattan + Leech + Lethal Umbrella + Helmet', vi: 'Đằng Thuẫn + Hút Máu + Thiên Cơ + Định Tâm' } },
        { name: { en: 'Bruiser', vi: 'Công Thủ' }, setup: { en: 'Rattan + Leech + Lethal Umbrella + Time Flag (ATK)', vi: 'Đằng Thuẫn + Hút Máu + Thiên Cơ + Thời Quang (Công)' } },
        { name: { en: 'Full DPS', vi: 'Toàn Công' }, setup: { en: 'Lethal Umbrella + Leech + Time Flag (ATK) + Battle Axe', vi: 'Thiên Cơ + Hút Máu + Thời Quang (Công) + Chiến Phủ' } },
        { name: { en: 'Reflect Spec', vi: 'Phản Thương Dị' }, setup: { en: 'Time Flag (HP) + Helmet + Radiant/Rattan + DMG Reflection', vi: 'Thời Quang (Máu) + Định Tâm + Minh Quang/Đằng Thuẫn + Giáp Phản Thương' } },
      ],
      heroes: { en: 'Xin Qiji > Jiang Wei > Lü Meng (Xin Qiji + Lü Meng +40% DMG; Bleed amp).', vi: 'Tân Khí Tật > Khương Duy > Lữ Mông (cặp Tân Khí Tật + Lữ Mông tăng 40% ST).' },
      policies: { en: 'Spear Mastery / Might Makes Right.', vi: 'Chuyên Tinh Thương Binh / Kẻ Mạnh Làm Vua.' },
      synergy: {
        bestPartners: { en: 'Range+1 Axe & Shield, Range+1 Sword & Shield, Heavy Cavalry', vi: 'Phủ Thuẫn +1, Kiếm Thuẫn +1, Trọng Kỵ (hỗn chiến)' },
        secondaryPartners: { en: 'Crossbowman, Fire Bowman (with tank build)', vi: 'Liên Nỏ, Hỏa Cung (khi lên đồ thủ)' },
        notRecommended: { en: 'Defensive gatekeep tiles', vi: 'Ô phòng thủ dễ bị kẹp cửa' },
        functionality: { en: 'Toughest frontline Spearman & siege brawler.', vi: 'Thương trâu nhất, chuyên đánh thành và hỗn chiến.' },
      },
    },
  },
  {
    id: 'unit-twin-spearman',
    name: { en: 'Twin Spearman', vi: 'Song Thương Binh', zh: '雙槍兵' },
    category: 'spear',
    attackType: 'melee',
    imagePath: './assets/units/twin-spearman.png',
    exclusiveWeaponId: 'ex-double-halberds',
    description: {
      en: 'Hero-carry assassin (Wen Yang / Dian Wei)—dives enemy archers & punishes backlines.',
      vi: 'Sát thủ phụ thuộc tướng (Văn Ương / Điển Vi): lao cắt hậu tuyến cực mạnh, khắc tinh Cung Thủ.',
    },
    guide: {
      positioning: {
        en: 'Diving parry duelist; thrives with Wen Yang & Dian Wei to shred backlines.',
        vi: 'Thương đột kích đánh áp sát tuyến sau, cực mạnh khi đi cùng Văn Ương / Điển Vi.',
      },
      requiredAffixIds: ['norm-leech-sword', 'norm-dual-axe', 'norm-rattan-shield'],
      recommendedAffixIds: ['norm-lethal-umbrella', 'norm-thousand-tempered-blade', 'norm-crit-blade', 'norm-time-flag', 'norm-battle-axe', 'norm-darksteel-staff', 'norm-lamellar-cuirass', 'norm-mirror-armor', 'norm-longyan-sword', 'norm-circle-blade', 'norm-iron-shield', 'norm-radiant-plate-armor', 'norm-dodge-boots'],
      requiredAffixesText: [
        { en: 'Lifesteal (Leech Sword)', vi: 'Hút Máu (Hút Máu Kiếm)' },
        { en: 'Rage (Dual Axe)', vi: 'Nộ khí (Song Phủ)' },
        { en: 'Rattan Shield + 1 Damage Affix', vi: 'Đằng Thuẫn + tối thiểu 1 dòng Tăng Sát Thương' },
      ],
      recommendedAffixesText: [
        { en: 'Lethal Umbrella, Thousand Tempered Blade, Crit Blade, Time Flag, Battle Axe, Darksteel, Lamellar', vi: 'Thiên Cơ Tán, Bách Tích Đao, Bạo Kích, Thời Quang, Chiến Phủ, Huyền Thiết, Kim Ty' },
      ],
      heroes: { en: 'Wen Yang = Dian Wei > Qin Shubao (Wen Yang Parry-Rage & Dian Wei +1 Flurry hit are huge).', vi: 'Văn Ương = Điển Vi > Tần Thúc Bảo (Văn Ương Đỡ Đòn tăng Nộ; Điển Vi tăng số nhịp Loạn Vũ).' },
      policies: { en: 'Might Makes Right, Spear Mastery.', vi: 'Kẻ Mạnh Làm Vua, Chuyên Tinh Thương Binh.' },
      synergy: {
        bestPartners: { en: 'Spearman & Shield (dive together), Saber & Shield (Xu Sheng immunity)', vi: 'Thương Thuẫn (cùng lao), Đao Thuẫn (Miễn Dịch Từ Thịnh)' },
        notRecommended: { en: 'Bowmen (too fragile without heavy dive shields)', vi: 'Cung Binh (khá giấy, không hợp đi chung)' },
        functionality: { en: 'Backline-diving hero assassin.', vi: 'Thương sát thủ lao thẳng phá dàn cung thủ.' },
      },
    },
  },
];
