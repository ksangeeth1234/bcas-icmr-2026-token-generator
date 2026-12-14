import { RotateCcw } from 'lucide-react';
import {
  CutGuideMode,
  LunchNumberingMode,
  MealFilter,
  MealType,
  PrintTheme,
  RoleFilter,
  SessionType,
  TokenConfig,
} from '../types/tokens';
import { getMealTotal } from '../utils/tokenGenerator';

interface ConfigSidebarProps {
  config: TokenConfig;
  onChange: (next: TokenConfig) => void;
  onReset: () => void;
}

export function ConfigSidebar({
  config,
  onChange,
  onReset,
}: ConfigSidebarProps) {
  const staffLunchTotal = getMealTotal(config.lunchCounts.staff);
  const authorLunchTotal = getMealTotal(config.lunchCounts.author);
  const staffGap = config.morningCounts.staff - staffLunchTotal;

  const updateMorningCount = (role: 'staff' | 'author', value: string) => {
    const parsed = Math.max(0, Math.min(500, parseInt(value || '0', 10) || 0));
    onChange({
      ...config,
      morningCounts: {
        ...config.morningCounts,
        [role]: parsed,
      },
    });
  };

  const updateLunchCount = (
    role: 'staff' | 'author',
    meal: MealType,
    value: string
  ) => {
    const parsed = Math.max(0, Math.min(500, parseInt(value || '0', 10) || 0));
    onChange({
      ...config,
      lunchCounts: {
        ...config.lunchCounts,
        [role]: {
          ...config.lunchCounts[role],
          [meal]: parsed,
        },
      },
    });
  };

  return (
    <aside className="no-print w-full lg:w-[340px] shrink-0 bg-white border-b lg:border-b-0 lg:border-r border-slate-200 flex flex-col">
      <div className="p-5 space-y-6">
        {/* Session & Recipient Selection */}
        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-sm font-bold text-slate-900">
              Session & Recipients
            </h2>
            <button
              type="button"
              onClick={onReset}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500 hover:text-slate-900 transition-colors cursor-pointer whitespace-nowrap shrink-0"
              title="Restore default counts"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset</span>
            </button>
          </div>

          {/* Session Switch */}
          <div>
            <label className="block text-xs font-medium text-slate-600 mb-1.5">
              Token Session
            </label>
            <div className="grid grid-cols-2 gap-1 p-1 bg-slate-100 rounded-lg">
              {(
                [
                  { id: 'morning', label: 'Morning' },
                  { id: 'lunch', label: 'Lunch' },
                ] as { id: SessionType; label: string }[]
              ).map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onChange({ ...config, session: item.id })}
                  className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                    config.session === item.id
                      ? 'bg-white text-slate-900 shadow-sm'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>

          {/* Recipient Filter */}
          <div>
            <label className="block text-xs font-medium text-slate-600 mb-1.5">
              Recipient Group
            </label>
            <div className="grid grid-cols-3 gap-1 p-1 bg-slate-100 rounded-lg">
              {(
                [
                  { id: 'both', label: 'Both' },
                  { id: 'staff', label: 'Staff' },
                  { id: 'author', label: 'Author' },
                ] as { id: RoleFilter; label: string }[]
              ).map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onChange({ ...config, roleFilter: item.id })}
                  className={`px-2.5 py-1.5 text-xs font-semibold rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                    config.roleFilter === item.id
                      ? 'bg-white text-slate-900 shadow-sm'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>

          {/* Meal Filter when Lunch is selected */}
          {config.session === 'lunch' && (
            <div>
              <label className="block text-xs font-medium text-slate-600 mb-1.5">
                Meal Filter
              </label>
              <div className="grid grid-cols-4 gap-1 p-1 bg-slate-100 rounded-lg">
                {(
                  [
                    { id: 'all', label: 'All' },
                    { id: 'chicken', label: 'Chicken' },
                    { id: 'fish', label: 'Fish' },
                    { id: 'vegetable', label: 'Veg' },
                  ] as { id: MealFilter; label: string }[]
                ).map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => onChange({ ...config, mealFilter: item.id })}
                    className={`px-2 py-1.5 text-xs font-semibold rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                      config.mealFilter === item.id
                        ? 'bg-white text-slate-900 shadow-sm'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>
          )}
        </section>

        <div className="border-t border-slate-200" />

        {/* Quantities */}
        <section className="space-y-4">
          <div className="flex items-baseline justify-between">
            <h2 className="font-display text-sm font-bold text-slate-900">
              Token Quantities
            </h2>
            <span className="text-xs text-slate-500 font-mono-num">
              {config.session === 'morning'
                ? `${config.morningCounts.staff + config.morningCounts.author} total`
                : `${staffLunchTotal + authorLunchTotal} total`}
            </span>
          </div>

          {config.session === 'morning' ? (
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label
                  htmlFor="morning-staff"
                  className="block text-xs font-medium text-slate-600 mb-1"
                >
                  Staff (1–{config.morningCounts.staff})
                </label>
                <input
                  id="morning-staff"
                  type="number"
                  min={0}
                  max={500}
                  value={config.morningCounts.staff}
                  onChange={(e) => updateMorningCount('staff', e.target.value)}
                  className="w-full px-3 py-2 text-sm font-mono-num font-semibold text-slate-900 bg-white border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-900/20 focus:border-blue-900"
                />
              </div>
              <div>
                <label
                  htmlFor="morning-author"
                  className="block text-xs font-medium text-slate-600 mb-1"
                >
                  Author (1–{config.morningCounts.author})
                </label>
                <input
                  id="morning-author"
                  type="number"
                  min={0}
                  max={500}
                  value={config.morningCounts.author}
                  onChange={(e) => updateMorningCount('author', e.target.value)}
                  className="w-full px-3 py-2 text-sm font-mono-num font-semibold text-slate-900 bg-white border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-900/20 focus:border-blue-900"
                />
              </div>
            </div>
          ) : (
            <div className="space-y-4">
              {/* Staff Lunch */}
              <div className="space-y-2">
                <div className="flex items-baseline justify-between">
                  <span className="text-xs font-semibold text-slate-800">
                    Staff Lunch
                  </span>
                  <span className="text-xs text-slate-500 font-mono-num">
                    {staffLunchTotal} / {config.morningCounts.staff}
                  </span>
                </div>
                <div className="grid grid-cols-3 gap-2">
                  {(
                    [
                      { key: 'chicken', label: 'Chicken' },
                      { key: 'fish', label: 'Fish' },
                      { key: 'vegetable', label: 'Veg' },
                    ] as { key: MealType; label: string }[]
                  ).map((m) => (
                    <div key={m.key}>
                      <label
                        htmlFor={`staff-${m.key}`}
                        className="block text-[11px] font-medium text-slate-500 mb-1"
                      >
                        {m.label}
                      </label>
                      <input
                        id={`staff-${m.key}`}
                        type="number"
                        min={0}
                        max={500}
                        value={config.lunchCounts.staff[m.key]}
                        onChange={(e) =>
                          updateLunchCount('staff', m.key, e.target.value)
                        }
                        className="w-full px-2.5 py-1.5 text-sm font-mono-num font-semibold text-slate-900 bg-white border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-900/20 focus:border-blue-900"
                      />
                    </div>
                  ))}
                </div>
                {staffGap !== 0 && (
                  <p className="text-[11px] text-amber-700 leading-snug">
                    {staffGap > 0
                      ? `${staffGap} of ${config.morningCounts.staff} staff unassigned in lunch totals (63+6+2 = 71). Adjust above if needed.`
                      : `Lunch count exceeds ${config.morningCounts.staff} staff by ${Math.abs(staffGap)}.`}
                  </p>
                )}
              </div>

              {/* Author Lunch */}
              <div className="space-y-2 pt-2 border-t border-slate-100">
                <div className="flex items-baseline justify-between">
                  <span className="text-xs font-semibold text-slate-800">
                    Author Lunch
                  </span>
                  <span className="text-xs text-slate-500 font-mono-num">
                    {authorLunchTotal} / {config.morningCounts.author}
                  </span>
                </div>
                <div className="grid grid-cols-3 gap-2">
                  {(
                    [
                      { key: 'chicken', label: 'Chicken' },
                      { key: 'fish', label: 'Fish' },
                      { key: 'vegetable', label: 'Veg' },
                    ] as { key: MealType; label: string }[]
                  ).map((m) => (
                    <div key={m.key}>
                      <label
                        htmlFor={`author-${m.key}`}
                        className="block text-[11px] font-medium text-slate-500 mb-1"
                      >
                        {m.label}
                      </label>
                      <input
                        id={`author-${m.key}`}
                        type="number"
                        min={0}
                        max={500}
                        value={config.lunchCounts.author[m.key]}
                        onChange={(e) =>
                          updateLunchCount('author', m.key, e.target.value)
                        }
                        className="w-full px-2.5 py-1.5 text-sm font-mono-num font-semibold text-slate-900 bg-white border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-900/20 focus:border-blue-900"
                      />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </section>

        <div className="border-t border-slate-200" />

        {/* Formatting & Print Settings */}
        <section className="space-y-4">
          <h2 className="font-display text-sm font-bold text-slate-900">
            Print & Meal Formatting
          </h2>

          {config.session === 'lunch' && (
            <div>
              <label className="block text-xs font-medium text-slate-600 mb-1.5">
                Lunch Numbering (Recommended: Per Meal)
              </label>
              <div className="grid grid-cols-2 gap-1 p-1 bg-slate-100 rounded-lg">
                {(
                  [
                    { id: 'per-meal', label: 'C-01, F-01, V-01' },
                    { id: 'sequential', label: '01 – Total' },
                  ] as { id: LunchNumberingMode; label: string }[]
                ).map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() =>
                      onChange({ ...config, lunchNumbering: item.id })
                    }
                    className={`px-2 py-1.5 text-xs font-semibold rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                      config.lunchNumbering === item.id
                        ? 'bg-white text-slate-900 shadow-sm'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>
          )}

          <div>
            <label className="block text-xs font-medium text-slate-600 mb-1.5">
              Print Palette
            </label>
            <div className="grid grid-cols-2 gap-1 p-1 bg-slate-100 rounded-lg">
              {(
                [
                  { id: 'color', label: 'Color-Coded' },
                  { id: 'monochrome', label: 'B&W Ink-Saver' },
                ] as { id: PrintTheme; label: string }[]
              ).map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onChange({ ...config, printTheme: item.id })}
                  className={`px-2.5 py-1.5 text-xs font-semibold rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                    config.printTheme === item.id
                      ? 'bg-white text-slate-900 shadow-sm'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-600 mb-1.5">
              Cut Guides (9.2 × 3.2 cm)
            </label>
            <div className="grid grid-cols-2 gap-1 p-1 bg-slate-100 rounded-lg">
              {(
                [
                  { id: 'dashed', label: 'Dashed Lines' },
                  { id: 'crop-marks', label: 'Crop Marks' },
                ] as { id: CutGuideMode; label: string }[]
              ).map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onChange({ ...config, cutGuide: item.id })}
                  className={`px-2.5 py-1.5 text-xs font-semibold rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                    config.cutGuide === item.id
                      ? 'bg-white text-slate-900 shadow-sm'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-2 pt-1">
            <label className="flex items-center gap-2.5 text-xs text-slate-700 cursor-pointer">
              <input
                type="checkbox"
                checked={config.zeroPad}
                onChange={(e) =>
                  onChange({ ...config, zeroPad: e.target.checked })
                }
                className="w-4 h-4 rounded border-slate-300 text-blue-900 focus:ring-blue-900"
              />
              <span>Zero-pad numbers (01, 02…)</span>
            </label>
            <label className="flex items-center gap-2.5 text-xs text-slate-700 cursor-pointer">
              <input
                type="checkbox"
                checked={config.showSheetHeader}
                onChange={(e) =>
                  onChange({ ...config, showSheetHeader: e.target.checked })
                }
                className="w-4 h-4 rounded border-slate-300 text-blue-900 focus:ring-blue-900"
              />
              <span>Show sheet label in top margin</span>
            </label>
          </div>
        </section>

        <div className="border-t border-slate-200" />

        {/* Event Title & Date */}
        <section className="space-y-3">
          <h2 className="font-display text-sm font-bold text-slate-900">
            Token Text
          </h2>
          <div>
            <label
              htmlFor="event-title"
              className="block text-xs font-medium text-slate-600 mb-1"
            >
              Event Heading
            </label>
            <input
              id="event-title"
              type="text"
              value={config.eventTitle}
              onChange={(e) =>
                onChange({ ...config, eventTitle: e.target.value })
              }
              className="w-full px-3 py-1.5 text-sm text-slate-900 bg-white border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-900/20 focus:border-blue-900"
            />
          </div>
          <div>
            <label
              htmlFor="event-date"
              className="block text-xs font-medium text-slate-600 mb-1"
            >
              Date Line
            </label>
            <input
              id="event-date"
              type="text"
              value={config.eventDate}
              onChange={(e) =>
                onChange({ ...config, eventDate: e.target.value })
              }
              className="w-full px-3 py-1.5 text-sm font-mono-num text-slate-900 bg-white border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-900/20 focus:border-blue-900"
            />
          </div>
        </section>
      </div>
    </aside>
  );
}
