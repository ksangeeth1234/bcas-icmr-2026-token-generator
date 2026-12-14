export type SessionType = 'morning' | 'lunch';
export type RoleType = 'staff' | 'author';
export type RoleFilter = 'both' | RoleType;
export type MealType = 'chicken' | 'fish' | 'vegetable';
export type MealFilter = 'all' | MealType;
export type LunchNumberingMode = 'per-meal' | 'sequential';
export type PrintTheme = 'color' | 'monochrome';
export type CutGuideMode = 'dashed' | 'crop-marks';

export interface MealCounts {
  chicken: number;
  fish: number;
  vegetable: number;
}

export interface TokenConfig {
  eventTitle: string;
  eventDate: string;
  session: SessionType;
  roleFilter: RoleFilter;
  mealFilter: MealFilter;
  morningCounts: {
    staff: number;
    author: number;
  };
  lunchCounts: {
    staff: MealCounts;
    author: MealCounts;
  };
  lunchNumbering: LunchNumberingMode;
  printTheme: PrintTheme;
  cutGuide: CutGuideMode;
  zeroPad: boolean;
  showSheetHeader: boolean;
}

export interface GeneratedToken {
  id: string;
  role: RoleType;
  session: SessionType;
  meal?: MealType;
  displayNumber: string;
  rawIndex: number;
  eventTitle: string;
  eventDate: string;
  centerSubtitle: string;
}

export interface A4SheetPage {
  pageNumber: number;
  totalPagesInGroup: number;
  role: RoleType;
  session: SessionType;
  tokens: GeneratedToken[];
  rangeLabel: string;
}
