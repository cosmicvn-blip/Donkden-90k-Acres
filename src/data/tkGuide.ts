import { LocalizedText } from '../types/i18n';

export interface TimelineItem {
  day: LocalizedText;
  targets: LocalizedText[];
  notes: LocalizedText;
}

export interface ResourceTileStrategy {
  tileType: LocalizedText;
  level: LocalizedText;
  drops: LocalizedText;
  yieldComparison: LocalizedText;
  composition: LocalizedText;
  tactic: LocalizedText;
  notes: LocalizedText;
}

export interface ResourceDifficultyInfo {
  tierName: LocalizedText;
  variants: LocalizedText[];
  description: LocalizedText;
}

export interface ResourceYieldItem {
  tileLevel: LocalizedText;
  tileName: LocalizedText;
  difficultyVariant: LocalizedText;
  food: string;
  wood: string;
  stone: string;
  isMeasured: boolean;
  notes: LocalizedText;
}

export interface CounterDeckingItem {
  marchSeconds: number;
  towerHp: number;
}

export const RESOURCE_DIFFICULTY_MATRIX: ResourceDifficultyInfo[] = [
  {
    tierName: { en: 'Easy Tier', vi: 'Bậc Dễ (Easy)' },
    variants: [
      { en: 'Easy 1', vi: 'Dễ 1' },
      { en: 'Easy 2', vi: 'Dễ 2' },
      { en: 'Easy 3', vi: 'Dễ 3' },
    ],
    description: {
      en: 'Starter beginner plots with very weak defenders; easily cleared with 1–2 Catapults.',
      vi: 'Ô đất khởi đầu cho tân thủ, quân thủ cực yếu, dùng 1–2 Đại Nỏ Xa là dọn sạch.',
    },
  },
  {
    tierName: { en: 'Entry Tier', vi: 'Bậc Nhập Môn (Entry)' },
    variants: [
      { en: 'Entry 1', vi: 'Nhập môn 1' },
      { en: 'Entry 2', vi: 'Nhập môn 2' },
      { en: 'Entry 3', vi: 'Nhập môn 3' },
    ],
    description: {
      en: 'Early-growth tiles with low troop requirements to ramp up Food, Wood, and Stone income.',
      vi: 'Ô phát triển sơ cấp, yêu cầu quân số thấp để tăng nhanh sản lượng Lương, Gỗ, Đá.',
    },
  },
  {
    tierName: { en: 'Advanced Tier', vi: 'Bậc Nâng Cao (Advanced)' },
    variants: [
      { en: 'Adv. 1', vi: 'Nâng cao 1' },
      { en: 'Adv. 2', vi: 'Nâng cao 2' },
      { en: 'Adv. 3', vi: 'Nâng cao 3' },
    ],
    description: {
      en: 'Mid-game core farming plots (e.g., Lv.3 Grass Adv.3). High efficiency for EXP Books & Iron.',
      vi: 'Ô farm nòng cốt giữa trận (vd: Cỏ Cấp 3 Nâng Cao 3), rơi nhiều Sách Kinh Nghiệm & Sắt, cực lời.',
    },
  },
  {
    tierName: { en: 'Hard Tier', vi: 'Bậc Khó (Hard)' },
    variants: [
      { en: 'Hard 1', vi: 'Khó 1' },
      { en: 'Hard 2', vi: 'Khó 2' },
      { en: 'Hard 3', vi: 'Khó 3' },
    ],
    description: {
      en: 'High-tier tiles (e.g., Lv.4 Stone Hard 3). Slightly higher yield than Lv.3 Adv., much tougher enemies.',
      vi: 'Ô tài nguyên cao cấp (vd: Đá Cấp 4 Khó 3). Sản lượng nhỉnh hơn chút nhưng quân thủ mạnh hơn hẳn.',
    },
  },
  {
    tierName: { en: 'Hell Tier', vi: 'Bậc Địa Ngục (Hell)' },
    variants: [
      { en: 'Hell 1', vi: 'Địa Ngục 1 (H1)' },
      { en: 'Hell 2', vi: 'Địa Ngục 2 (H2)' },
    ],
    description: {
      en: 'Top-tier farming plots: guaranteed Nails & Scrolls plus top EXP Books. Core of Day 1–2 rushing.',
      vi: 'Ô tài nguyên đỉnh cao: chắc chắn rơi Đinh/Cuộn (Nails & Scrolls) và Sách EXP xịn. Trọng tâm đua top Ngày 1–2.',
    },
  },
];

export const DEVELOPMENT_TIMELINE: TimelineItem[] = [
  {
    day: { en: 'Day 1 (Spring I)', vi: 'Ngày 1 (Xuân 1)' },
    targets: [
      { en: 'Capital Lv.15', vi: 'Thành Chính Cấp 15' },
      { en: 'Blacksmith Lv.14', vi: 'Thợ Rèn Cấp 14' },
      { en: 'Barracks Lv.10', vi: 'Doanh Trại Cấp 10' },
      { en: 'Embassy Lv.8 (by 18:00)', vi: 'Đại Sứ Quán Cấp 8 (trước 18:00)' },
      { en: 'Market Lv.2', vi: 'Chợ Cấp 2' },
      { en: 'Territory Floor Lv.5', vi: 'Cấp Đất (Floor) 5' },
    ],
    notes: {
      en: 'Keep 20–30 Stamina for tiles; send 2,000 Wood & Stone to alliance diggers ("moles") before 17:00. Hell 1 & Hell 2 guarantee Nails/Scrolls; Lv.3 Adv.3 beats Lv.4 for Books & Iron.',
      vi: 'Giữ 20–30 Thể Lực đánh đất; trước 17:00 bơm 2.000 Gỗ & Đá cho người chuyên đào đất ("chuột"). Địa Ngục 1 & 2 chắc chắn rơi Đinh/Cuộn; Đất Cấp 3 (Nâng Cao 3) lời Sách & Sắt hơn Đất Cấp 4.',
    },
  },
  {
    day: { en: 'Day 2 (Spring II)', vi: 'Ngày 2 (Xuân 2)' },
    targets: [
      { en: 'Capital Lv.18', vi: 'Thành Chính Cấp 18' },
      { en: 'Blacksmith Lv.18', vi: 'Thợ Rèn Cấp 18' },
      { en: 'Barracks Lv.10 (Hold)', vi: 'Doanh Trại Cấp 10 (Giữ cấp)' },
      { en: 'Embassy Lv.13 (3rd Policy by 18:00)', vi: 'Đại Sứ Quán Cấp 13 (Mở Chính Sách 3 trước 18:00)' },
      { en: 'Territory Floor Lv.10', vi: 'Cấp Đất 10' },
    ],
    notes: {
      en: 'Prioritize Hell 2 and select Lv.4 tiles. Hold Barracks at Lv.10 to avoid expensive high-tier troop casualties while rushing Capital + Blacksmith Lv.20.',
      vi: 'Ưu tiên ăn Địa Ngục 2 và một ít Đất Cấp 4. Giữ Doanh Trại ở Cấp 10 để tránh hao tốn lính cấp cao khi đua song cấp 20 (Thành Chính + Thợ Rèn).',
    },
  },
  {
    day: { en: 'Day 3 (Spring III)', vi: 'Ngày 3 (Xuân 3)' },
    targets: [
      { en: 'Capital Lv.20', vi: 'Thành Chính Cấp 20' },
      { en: 'Blacksmith Lv.20', vi: 'Thợ Rèn Cấp 20' },
      { en: 'Barracks Lv.15', vi: 'Doanh Trại Cấp 15' },
      { en: 'Territory Floor Lv.13–15', vi: 'Cấp Đất 13–15' },
    ],
    notes: {
      en: 'Complete Dual-20 (Capital + Blacksmith) and push Barracks to Lv.15 to unlock full combat troop production.',
      vi: 'Hoàn thành Thành Chính + Thợ Rèn Cấp 20, nâng Doanh Trại lên Cấp 15 để bắt đầu bung quân chủ lực.',
    },
  },
];

export const RESOURCE_TILE_STRATEGIES: ResourceTileStrategy[] = [
  {
    tileType: { en: 'Hell 1 (H1)', vi: 'Địa Ngục 1 (H1)' },
    level: { en: 'Hell Tier · Lv.1', vi: 'Bậc Địa Ngục 1' },
    drops: { en: 'Guaranteed Nails & Scrolls', vi: 'Chắc chắn rơi Đinh (Reforge) & Cuộn (Scroll)' },
    yieldComparison: { en: 'High-value Spring I–II opener', vi: 'Ô khai hoang cực lời Xuân 1–2' },
    composition: { en: '1 Copper-Shield Tank + 4 Catapults', vi: '1 Thuẫn (Đồng Thuẫn) + 4 Đại Nỏ Xa' },
    tactic: { en: 'Test gatekeeping vs non-gatekeeping depending on Exclusive rolls.', vi: 'Thử nghiệm kẹp cửa (gatekeep) hoặc đánh thẳng tùy đồ rèn.' },
    notes: { en: 'Core early source of Nails & Scrolls.', vi: 'Nguồn kiếm Đinh & Cuộn thiết yếu đầu trận.' },
  },
  {
    tileType: { en: 'Hell 2 (H2)', vi: 'Địa Ngục 2 (H2)' },
    level: { en: 'Hell Tier · Lv.2 Top Tile', vi: 'Bậc Địa Ngục 2 (Đỉnh cao)' },
    drops: { en: 'Guaranteed Nails/Scrolls + Abundant Books + Iron', vi: 'Chắc chắn Đinh/Cuộn + Nhiều Sách EXP + Sắt' },
    yieldComparison: { en: 'Best ROI tile for Spring I–II', vi: 'Ô đất có hiệu suất cao nhất Xuân 1–2' },
    composition: { en: '1 Copper-Shield Tank (Speed 46) + 4 Catapults', vi: '1 Thuẫn Đồng Thuẫn (Tốc 46) + 4 Đại Nỏ Xa' },
    tactic: { en: 'Tank enters first (March Speed 46), enter left/right—DO NOT gatekeep.', vi: 'Thuẫn vào đầu tiên (chỉnh tốc hành quân 46), vào trái/phải, KHÔNG kẹp cửa.' },
    notes: { en: 'Expect only 3–4 Shield losses per clear. Swap to Lamellar Cuirass against Spiked/Leech mobs.', vi: 'Bình thường chỉ chết 3–4 lính thuẫn. Gặp quái phản/hút máu hãy dùng Kim Ty Nhuyễn Giáp thay Đồng Thuẫn.' },
  },
  {
    tileType: { en: 'Lv.3 Wood (Gorilla)', vi: 'Rừng Cấp 3 (Khỉ Đột)' },
    level: { en: 'Lv.3 Tile (Advanced)', vi: 'Đất Cấp 3 (Nâng Cao)' },
    drops: { en: 'Wood + EXP Books', vi: 'Gỗ + Sách Kinh Nghiệm' },
    yieldComparison: { en: 'More practical than Lv.4', vi: 'Hiệu quả thực chiến cao hơn Đất Cấp 4' },
    composition: { en: '1 Copper-Shield Tank + 4 Catapults', vi: '1 Thuẫn (Đồng Thuẫn) + 4 Đại Nỏ Xa' },
    tactic: { en: 'Tank enters first; do not gatekeep.', vi: 'Thuẫn vào trước, không kẹp cửa.' },
    notes: { en: 'Reliable Wood & EXP Book income.', vi: 'Nguồn bổ sung Gỗ và Sách ổn định.' },
  },
  {
    tileType: { en: 'Lv.3 Stone (Goat)', vi: 'Đá Cấp 3 (Dê Núi)' },
    level: { en: 'Lv.3 Tile (Advanced)', vi: 'Đất Cấp 3 (Nâng Cao)' },
    drops: { en: 'Stone + Iron', vi: 'Đá + Sắt' },
    yieldComparison: { en: 'More practical than Lv.4', vi: 'Hiệu quả thực chiến cao hơn Đất Cấp 4' },
    composition: { en: '4 Catapults (min 2–3 squads)', vi: '4 Đại Nỏ Xa (tối thiểu 2–3 đội)' },
    tactic: { en: 'Pure Catapults ONLY—NEVER send Shield units!', vi: 'Thuần Đại Nỏ Xa bắn chay, TUYỆT ĐỐI KHÔNG cho Thuẫn Binh vào!' },
    notes: { en: 'Goats counter Shield units; pure Catapults clear with zero losses.', vi: 'Quái Dê khắc Thuẫn; thuần Đại Nỏ Xa ăn không tốn 1 giọt máu (nhớ hồi máu về pháo đài).' },
  },
  {
    tileType: { en: 'Lv.3 Food (Hamster)', vi: 'Ruộng Cấp 3 (Chuột Hamster)' },
    level: { en: 'Lv.3 Tile (Advanced)', vi: 'Đất Cấp 3 (Nâng Cao)' },
    drops: { en: 'Food + EXP Books', vi: 'Lương Thực + Sách Kinh Nghiệm' },
    yieldComparison: { en: 'More practical than Lv.4', vi: 'Hiệu quả thực chiến cao hơn Đất Cấp 4' },
    composition: { en: '1 Copper-Shield Hammer & Shield + 4 Catapults', vi: '1 Chùy Thuẫn (Đồng Thuẫn) + 4 Đại Nỏ Xa' },
    tactic: { en: 'Enter using gatekeeping timing.', vi: 'Vào trận theo nhịp kẹp cửa.' },
    notes: { en: 'Steady Food & EXP Book supply.', vi: 'Bổ sung Lương Thực & Sách ổn định.' },
  },
  {
    tileType: { en: 'Lv.4 Resource Tile', vi: 'Đất Tài Nguyên Cấp 4' },
    level: { en: 'Lv.4 Tile (Hard)', vi: 'Đất Cấp 4 (Bậc Khó)' },
    drops: { en: 'Moderate EXP Books & Iron', vi: 'Ít Sách EXP & Sắt' },
    yieldComparison: { en: 'Only +9.1% yield over Hell 2', vi: 'Sản lượng chỉ hơn Địa Ngục 2 khoảng 9.1%' },
    composition: { en: '1 Copper-Shield Tank + 4 Catapults', vi: '1 Thuẫn (Đồng Thuẫn) + 4 Đại Nỏ Xa' },
    tactic: { en: 'Gatekeep depending on forged Exclusives.', vi: 'Tùy đồ rèn để căn nhịp kẹp cửa.' },
    notes: { en: 'Awkward ROI—much higher difficulty for only +9.1% gain; avoid over-farming early.', vi: 'Hiệu suất thấp: khó hơn nhiều nhưng sản lượng chỉ nhỉnh hơn 9.1%, không nên cày cố sớm.' },
  },
  {
    tileType: { en: 'Zero-Loss Mole Digging', vi: 'Chiến Thuật Đào Đất Không Tổn Thất' },
    level: { en: 'All-Tier Expansion Strat', vi: 'Chiến Thuật Mở Đất Toàn Diện' },
    drops: { en: 'Full Resource Packs (800–3,200 tiles)', vi: 'Bùng nổ tài nguyên (800–3.200 ô)' },
    yieldComparison: { en: 'Maximizes alliance economy', vi: 'Tối đa hóa kinh tế toàn liên minh' },
    composition: { en: '3× Lv.3 Copper-Shield Tanks + 15–24 Catapults', vi: '3 đội Thuẫn Đồng Thuẫn Cấp 3 + 15–24 Đại Nỏ Xa' },
    tactic: { en: 'Pair Armor Mastery + Monster Bane; dodge Hedgehog tiles.', vi: 'Kết hợp Chuyên Tinh Giáp + Khắc Tinh Quái Dã; né quái Nhím.' },
    notes: { en: '1 player can clear ~800 tiles in Spring I (up to 3,200 with alts).', vi: 'Xuân 1 một người có thể đào 800 ô, tối đa hóa tốc độ phát triển liên minh.' },
  },
];

export const RESOURCE_YIELD_DATABASE: ResourceYieldItem[] = [
  {
    tileLevel: { en: 'Lv.3 Tile', vi: 'Đất Cấp 3' },
    tileName: { en: 'Lv.3 Grass (Hamster)', vi: 'Cỏ Cấp 3 (Ruộng/Hamster)' },
    difficultyVariant: { en: 'Advanced 3', vi: 'Nâng Cao 3' },
    food: '527',
    wood: '700',
    stone: '691',
    isMeasured: true,
    notes: { en: '[Measured] Lv.3 Advanced 3 yield: 527 Food, 700 Wood, 691 Stone.', vi: '[Thực đo] Đất Cấp 3 Nâng Cao 3: Lương 527, Gỗ 700, Đá 691.' },
  },
  {
    tileLevel: { en: 'Lv.4 Tile', vi: 'Đất Cấp 4' },
    tileName: { en: 'Lv.4 Stone (Sample 1)', vi: 'Đá Cấp 4 (Mẫu 1)' },
    difficultyVariant: { en: 'Hard 3 (Sample 1)', vi: 'Khó 3 (Mẫu 1)' },
    food: '1,200',
    wood: '1,955',
    stone: '1,972',
    isMeasured: true,
    notes: { en: '[Measured] Lv.4 Hard 3 Sample 1: 1,200 Food, 1,955 Wood, 1,972 Stone.', vi: '[Thực đo] Đất Cấp 4 Khó 3 Mẫu 1: Lương 1.200, Gỗ 1.955, Đá 1.972.' },
  },
  {
    tileLevel: { en: 'Lv.4 Tile', vi: 'Đất Cấp 4' },
    tileName: { en: 'Lv.4 Stone (Sample 2)', vi: 'Đá Cấp 4 (Mẫu 2)' },
    difficultyVariant: { en: 'Hard 3 (Sample 2)', vi: 'Khó 3 (Mẫu 2)' },
    food: '1,597',
    wood: '1,814',
    stone: '2,220',
    isMeasured: true,
    notes: { en: '[Measured] Lv.4 Hard 3 Sample 2: 1,597 Food, 1,814 Wood, 2,220 Stone.', vi: '[Thực đo] Đất Cấp 4 Khó 3 Mẫu 2: Lương 1.597, Gỗ 1.814, Đá 2.220.' },
  },
  {
    tileLevel: { en: 'Lv.1 Tile', vi: 'Đất Cấp 1' },
    tileName: { en: 'Lv.1 Basic Plot', vi: 'Đất Cơ Bản Cấp 1' },
    difficultyVariant: { en: 'Easy 1–3', vi: 'Dễ 1–3' },
    food: '~150',
    wood: '~150',
    stone: '~150',
    isMeasured: false,
    notes: { en: '[Estimated] Baseline Lv.1 Easy Tier yield.', vi: '[Ước tính] Sản lượng cơ bản Đất Cấp 1 bậc Dễ.' },
  },
  {
    tileLevel: { en: 'Lv.2 Tile', vi: 'Đất Cấp 2' },
    tileName: { en: 'Lv.2 Expansion Plot', vi: 'Đất Mở Rộng Cấp 2' },
    difficultyVariant: { en: 'Entry 1–3', vi: 'Nhập Môn 1–3' },
    food: '~350',
    wood: '~400',
    stone: '~400',
    isMeasured: false,
    notes: { en: '[Estimated] Baseline Lv.2 Entry Tier yield.', vi: '[Ước tính] Sản lượng cơ bản Đất Cấp 2 bậc Nhập Môn.' },
  },
  {
    tileLevel: { en: 'Lv.3 Tile', vi: 'Đất Cấp 3' },
    tileName: { en: 'Lv.3 Wood (Gorilla)', vi: 'Rừng Cấp 3 (Khỉ Đột)' },
    difficultyVariant: { en: 'Adv. 1–3', vi: 'Nâng Cao 1–3' },
    food: '~500',
    wood: '~750',
    stone: '~650',
    isMeasured: false,
    notes: { en: '[Estimated] Lv.3 Wood Advanced Tier estimate.', vi: '[Ước tính] Rừng Cấp 3 bậc Nâng Cao.' },
  },
  {
    tileLevel: { en: 'Lv.3 Tile', vi: 'Đất Cấp 3' },
    tileName: { en: 'Lv.3 Stone (Goat)', vi: 'Đá Cấp 3 (Dê Núi)' },
    difficultyVariant: { en: 'Adv. 1–3', vi: 'Nâng Cao 1–3' },
    food: '~450',
    wood: '~600',
    stone: '~800',
    isMeasured: false,
    notes: { en: '[Estimated] Lv.3 Stone Advanced Tier estimate.', vi: '[Ước tính] Đá Cấp 3 bậc Nâng Cao.' },
  },
  {
    tileLevel: { en: 'Lv.5 Tile', vi: 'Đất Cấp 5' },
    tileName: { en: 'Lv.5 High-Tier Plot', vi: 'Đất Cao Cấp 5' },
    difficultyVariant: { en: 'Hard 1–3', vi: 'Khó 1–3' },
    food: '~1,800',
    wood: '~2,200',
    stone: '~2,500',
    isMeasured: false,
    notes: { en: '[Estimated] Lv.5 Hard Tier estimate.', vi: '[Ước tính] Đất Cấp 5 bậc Khó.' },
  },
  {
    tileLevel: { en: 'Hell Tier', vi: 'Bậc Địa Ngục' },
    tileName: { en: 'Hell 1 (H1)', vi: 'Địa Ngục 1 (H1)' },
    difficultyVariant: { en: 'Hell 1', vi: 'Địa Ngục 1' },
    food: '~2,000',
    wood: '~2,500',
    stone: '~2,800',
    isMeasured: false,
    notes: { en: '[Estimated] Hell 1 estimate. Guaranteed Nails & Scrolls.', vi: '[Ước tính] Địa Ngục 1. Chắc chắn rơi Đinh & Cuộn.' },
  },
  {
    tileLevel: { en: 'Hell Tier', vi: 'Bậc Địa Ngục' },
    tileName: { en: 'Hell 2 (H2)', vi: 'Địa Ngục 2 (H2)' },
    difficultyVariant: { en: 'Hell 2', vi: 'Địa Ngục 2' },
    food: '~3,000',
    wood: '~3,500',
    stone: '~4,000',
    isMeasured: false,
    notes: { en: '[Estimated] Hell 2 estimate. Guaranteed Nails, Scrolls & top EXP Books.', vi: '[Ước tính] Địa Ngục 2. Chắc chắn Đinh, Cuộn & Sách EXP đỉnh.' },
  },
];

export const BATTLE_RULES: LocalizedText[] = [
  {
    en: 'Fill defensive tiles with disposable (unforged) troops; save elite forged squads for offense (except Qiankun defense or emergency drops).',
    vi: 'Ô phòng thủ ưu tiên nhét lính thường/lính thí, hạn chế bỏ lính chủ lực trừ khi đánh bài Càn Khôn hoặc cứu hỏa khẩn cấp.',
  },
  {
    en: 'Watch tower HP closely when pushing with elites—immediately advance or retreat once capped to avoid getting counter-gatekept.',
    vi: 'Khi đẩy quân chủ lực hãy canh sát máu chòi/tháp: đánh xong lập tức tiến tiếp hoặc rút quân, tránh bị địch căn giây kẹp ngược.',
  },
  {
    en: 'Follow city-siege commands strictly—never clog city entries with random disposable squads unless harvesting a dead city.',
    vi: 'Công thành phải tuân thủ tuyệt đối điều phối của chỉ huy, cấm tự ý nhét lính rác làm chật slot vào thành.',
  },
  {
    en: 'Cap normal battle tiles at 4 squads max, leaving 1 slot open for emergency reinforcement or tactical swaps.',
    vi: 'Mỗi ô giao tranh chỉ vào tối đa 4 đội, luôn chừa trống 1 slot cho đội hỗ trợ hoặc bọc lót đột xuất.',
  },
  {
    en: 'Commit elite squads to the main frontline push; assign disposable squads to flank lines and defensive tiles.',
    vi: 'Trục đẩy chính dồn toàn bộ quân tinh nhuệ; lính rác/lính phụ giữ các ô phòng thủ hoặc đánh quấy rối cánh.',
  },
  {
    en: 'When advancing with elite Shields, keep elite Spears or Ranged squads within 1–2 tiles behind—never overextend alone.',
    vi: 'Khi Khiên chủ lực đẩy lên, phía sau 1–2 ô bắt buộc phải có Thương hoặc Cung hỗ trợ, tuyệt đối không đi lẻ.',
  },
  {
    en: 'Always pull elite squads back inside truce/safe zones before going AFK—never idle on exposed field tiles.',
    vi: 'Trước khi tạm treo máy (AFK) phải rút toàn bộ lính tinh nhuệ về vùng miễn chiến hoặc hậu phương an toàn.',
  },
  {
    en: 'Keep war chat & map pings active—call out enemy and allied elite coordinates in real time.',
    vi: 'Luôn bật thông báo/chat chiến khu để báo tọa độ quân chủ lực địch và ta kịp thời.',
  },
  {
    en: 'Clear outer truce shields ahead of major ops: march out before 16:00 and complete battle lineups before 19:00.',
    vi: 'Trước giờ đánh lớn phải đốt sạch miễn chiến vòng ngoài: xuất quân trước 16:00 và xếp trận xong trước 19:00.',
  },
  {
    en: 'Before Autumn arrives (end of Summer III), burn remaining truce buffers and max out Capital, Fortresses, and Territory Floor.',
    vi: 'Trước khi vào Thu (Hạ 3) phải đốt hết miễn chiến và nâng tối đa Thành Chính, Pháo Đài, Cấp Đất.',
  },
  {
    en: 'Secure perimeter tiles after battles to block enemy truce grabs; let Plunder-policy teammates harvest fallen cities.',
    vi: 'Sau trận nhanh chóng khoanh đất chặn địch cắm miễn chiến; thành chết nhường cho người có chính sách Cưỡng Đoạt Hào Đoạt thu hoạch.',
  },
];

export const COUNTER_DECKING_TABLE: CounterDeckingItem[] = [
  { marchSeconds: 43, towerHp: 33 },
  { marchSeconds: 42, towerHp: 32 },
  { marchSeconds: 41, towerHp: 31 },
  { marchSeconds: 40, towerHp: 31 },
  { marchSeconds: 39, towerHp: 30 },
  { marchSeconds: 38, towerHp: 29 },
  { marchSeconds: 37, towerHp: 28 },
  { marchSeconds: 36, towerHp: 27 },
];
