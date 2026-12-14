import {
  A4SheetPage,
  GeneratedToken,
  MealCounts,
  MealType,
  RoleType,
  TokenConfig,
} from '../types/tokens';

export const TOKENS_PER_A4_PAGE = 10;

export const DEFAULT_CONFIG: TokenConfig = {
  eventTitle: 'BCAS ICMR 2026',
  eventDate: '16/12/2026',
  session: 'morning',
  roleFilter: 'both',
  mealFilter: 'all',
  morningCounts: {
    staff: 73,
    author: 77,
  },
  lunchCounts: {
    staff: {
      chicken: 63,
      fish: 6,
      vegetable: 2,
    },
    author: {
      chicken: 65,
      fish: 4,
      vegetable: 8,
    },
  },
  lunchNumbering: 'per-meal',
  printTheme: 'color',
  cutGuide: 'dashed',
  zeroPad: true,
  showSheetHeader: true,
};

export const MEAL_META: Record<
  MealType,
  {
    label: string;
    shortCode: string;
    prefix: string;
    accentHex: string;
    tintBg: string;
    badgeBg: string;
    badgeText: string;
    borderColor: string;
  }
> = {
  chicken: {
    label: 'Chicken',
    shortCode: 'C',
    prefix: 'C-',
    accentHex: '#B45309',
    tintBg: '#FFFBEB',
    badgeBg: '#FEF3C7',
    badgeText: '#92400E',
    borderColor: '#D97706',
  },
  fish: {
    label: 'Fish',
    shortCode: 'F',
    prefix: 'F-',
    accentHex: '#0369A1',
    tintBg: '#F0F9FF',
    badgeBg: '#E0F2FE',
    badgeText: '#075985',
    borderColor: '#0284C7',
  },
  vegetable: {
    label: 'Vegetable',
    shortCode: 'V',
    prefix: 'V-',
    accentHex: '#15803D',
    tintBg: '#F0FDF4',
    badgeBg: '#DCFCE7',
    badgeText: '#166534',
    borderColor: '#16A34A',
  },
};

export function formatTokenNumber(num: number, zeroPad: boolean): string {
  if (!zeroPad) return String(num);
  return num < 10 ? `0${num}` : String(num);
}

export function getMealTotal(counts: MealCounts): number {
  return (
    Math.max(0, counts.chicken) +
    Math.max(0, counts.fish) +
    Math.max(0, counts.vegetable)
  );
}

function buildRoleTokens(role: RoleType, config: TokenConfig): GeneratedToken[] {
  const title = config.eventTitle.trim() || 'BCAS ICMR 2026';
  const date = config.eventDate.trim() || '16/12/2026';

  if (config.session === 'morning') {
    const count = Math.max(0, Math.min(500, config.morningCounts[role]));
    const tokens: GeneratedToken[] = [];

    for (let i = 1; i <= count; i++) {
      tokens.push({
        id: `morning-${role}-${i}`,
        role,
        session: 'morning',
        displayNumber: formatTokenNumber(i, config.zeroPad),
        rawIndex: i,
        eventTitle: title,
        eventDate: date,
        centerSubtitle: 'Morning Refreshment',
      });
    }
    return tokens;
  }

  // Lunch session
  const counts = config.lunchCounts[role];
  const mealOrder: MealType[] = ['chicken', 'fish', 'vegetable'];
  const activeMeals =
    config.mealFilter === 'all' ? mealOrder : [config.mealFilter];

  const tokens: GeneratedToken[] = [];
  let sequentialCounter = 1;

  for (const meal of mealOrder) {
    const mealQty = Math.max(0, Math.min(500, counts[meal]));
    const includeMeal = activeMeals.includes(meal);

    for (let i = 1; i <= mealQty; i++) {
      const numForSequential = sequentialCounter++;
      if (!includeMeal) continue;

      const displayNumber =
        config.lunchNumbering === 'per-meal'
          ? `${MEAL_META[meal].prefix}${formatTokenNumber(i, config.zeroPad)}`
          : formatTokenNumber(numForSequential, config.zeroPad);

      tokens.push({
        id: `lunch-${role}-${meal}-${i}`,
        role,
        session: 'lunch',
        meal,
        displayNumber,
        rawIndex: config.lunchNumbering === 'per-meal' ? i : numForSequential,
        eventTitle: title,
        eventDate: date,
        centerSubtitle: `Lunch - ${MEAL_META[meal].label}`,
      });
    }
  }

  return tokens;
}

export function generateA4Sheets(config: TokenConfig): A4SheetPage[] {
  const roles: RoleType[] =
    config.roleFilter === 'both' ? ['staff', 'author'] : [config.roleFilter];

  const pages: A4SheetPage[] = [];

  for (const role of roles) {
    const roleTokens = buildRoleTokens(role, config);
    if (roleTokens.length === 0) continue;

    const totalPagesInGroup = Math.ceil(roleTokens.length / TOKENS_PER_A4_PAGE);

    for (let pageIdx = 0; pageIdx < totalPagesInGroup; pageIdx++) {
      const start = pageIdx * TOKENS_PER_A4_PAGE;
      const chunk = roleTokens.slice(start, start + TOKENS_PER_A4_PAGE);
      const firstNum = chunk[0]?.displayNumber ?? '';
      const lastNum = chunk[chunk.length - 1]?.displayNumber ?? '';

      pages.push({
        pageNumber: pageIdx + 1,
        totalPagesInGroup,
        role,
        session: config.session,
        tokens: chunk,
        rangeLabel:
          chunk.length === 1 ? `#${firstNum}` : `#${firstNum} – #${lastNum}`,
      });
    }
  }

  return pages;
}

export function calculatePrintSummary(config: TokenConfig) {
  const staffMorning = Math.max(0, config.morningCounts.staff);
  const authorMorning = Math.max(0, config.morningCounts.author);
  const staffLunchTotal = getMealTotal(config.lunchCounts.staff);
  const authorLunchTotal = getMealTotal(config.lunchCounts.author);

  const morningSheets =
    Math.ceil(staffMorning / TOKENS_PER_A4_PAGE) +
    Math.ceil(authorMorning / TOKENS_PER_A4_PAGE);
  const lunchSheets =
    Math.ceil(staffLunchTotal / TOKENS_PER_A4_PAGE) +
    Math.ceil(authorLunchTotal / TOKENS_PER_A4_PAGE);

  return {
    staffMorning,
    authorMorning,
    totalMorning: staffMorning + authorMorning,
    staffLunchTotal,
    authorLunchTotal,
    totalLunch: staffLunchTotal + authorLunchTotal,
    morningSheets,
    lunchSheets,
    totalSheetsAllSessions: morningSheets + lunchSheets,
  };
}
