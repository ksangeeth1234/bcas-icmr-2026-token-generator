import { Printer } from 'lucide-react';
import { TokenConfig } from '../types/tokens';
import {
  TOKENS_PER_A4_PAGE,
  calculatePrintSummary,
} from '../utils/tokenGenerator';

interface CateringGuideProps {
  config: TokenConfig;
  onJumpToSession: (session: 'morning' | 'lunch') => void;
  onPrint: () => void;
}

export function CateringGuide({
  config,
  onJumpToSession,
  onPrint,
}: CateringGuideProps) {
  const summary = calculatePrintSummary(config);
  const staffLunchGap = config.morningCounts.staff - summary.staffLunchTotal;

  return (
    <div className="max-w-5xl mx-auto px-6 py-8 space-y-10">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-slate-200 pb-6">
        <div>
          <h1 className="font-display text-2xl font-bold text-slate-900 tracking-tight">
            Catering Breakdown & Print Guide
          </h1>
          <p className="mt-1.5 text-sm text-slate-600 max-w-2xl">
            Complete allocation for {config.eventTitle} ({config.eventDate}) at
            exact 9.2 cm × 3.2 cm ticket dimensions, 10 tokens per A4 page.
          </p>
        </div>
        <button
          type="button"
          onClick={onPrint}
          className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-white bg-blue-950 rounded-md hover:bg-blue-900 transition-colors cursor-pointer whitespace-nowrap shrink-0"
        >
          <Printer className="w-3.5 h-3.5" />
          <span>Print Active Session</span>
        </button>
      </div>

      {/* Allocation Table */}
      <section className="space-y-3">
        <div className="flex items-baseline justify-between">
          <h2 className="font-display text-base font-bold text-slate-900">
            Session & Meal Distribution Matrix
          </h2>
          <span className="text-xs text-slate-500 font-mono-num">
            {summary.totalMorning + summary.totalLunch} tokens ·{' '}
            {summary.totalSheetsAllSessions} A4 sheets total
          </span>
        </div>

        <div className="bg-white border border-slate-200 rounded-lg overflow-hidden">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50 text-xs font-semibold text-slate-600">
                <th className="py-3 px-4">Batch</th>
                <th className="py-3 px-4">Recipient</th>
                <th className="py-3 px-4">Breakdown</th>
                <th className="py-3 px-4 text-right">Tokens</th>
                <th className="py-3 px-4 text-right">A4 Sheets</th>
                <th className="py-3 px-4 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 text-sm">
              <tr className="hover:bg-slate-50/70">
                <td className="py-3 px-4 font-semibold text-slate-900">
                  Morning Refreshment
                </td>
                <td className="py-3 px-4 text-slate-700">Staff</td>
                <td className="py-3 px-4 text-slate-600 font-mono-num text-xs">
                  01 – {summary.staffMorning}
                </td>
                <td className="py-3 px-4 text-right font-mono-num font-semibold text-slate-900">
                  {summary.staffMorning}
                </td>
                <td className="py-3 px-4 text-right font-mono-num text-slate-700">
                  {Math.ceil(summary.staffMorning / TOKENS_PER_A4_PAGE)}
                </td>
                <td className="py-3 px-4 text-right">
                  <button
                    type="button"
                    onClick={() => onJumpToSession('morning')}
                    className="text-xs font-semibold text-blue-900 hover:underline cursor-pointer whitespace-nowrap"
                  >
                    Open Morning
                  </button>
                </td>
              </tr>
              <tr className="hover:bg-slate-50/70">
                <td className="py-3 px-4 font-semibold text-slate-900">
                  Morning Refreshment
                </td>
                <td className="py-3 px-4 text-slate-700">Author</td>
                <td className="py-3 px-4 text-slate-600 font-mono-num text-xs">
                  01 – {summary.authorMorning}
                </td>
                <td className="py-3 px-4 text-right font-mono-num font-semibold text-slate-900">
                  {summary.authorMorning}
                </td>
                <td className="py-3 px-4 text-right font-mono-num text-slate-700">
                  {Math.ceil(summary.authorMorning / TOKENS_PER_A4_PAGE)}
                </td>
                <td className="py-3 px-4 text-right">
                  <button
                    type="button"
                    onClick={() => onJumpToSession('morning')}
                    className="text-xs font-semibold text-blue-900 hover:underline cursor-pointer whitespace-nowrap"
                  >
                    Open Morning
                  </button>
                </td>
              </tr>
              <tr className="hover:bg-slate-50/70">
                <td className="py-3 px-4 font-semibold text-slate-900">
                  Lunch
                </td>
                <td className="py-3 px-4 text-slate-700">Staff</td>
                <td className="py-3 px-4 text-slate-600 font-mono-num text-xs">
                  Chicken {config.lunchCounts.staff.chicken} · Fish{' '}
                  {config.lunchCounts.staff.fish} · Veg{' '}
                  {config.lunchCounts.staff.vegetable}
                  {staffLunchGap > 0 && (
                    <span className="text-amber-700 ml-2">
                      ({staffLunchGap} unassigned)
                    </span>
                  )}
                </td>
                <td className="py-3 px-4 text-right font-mono-num font-semibold text-slate-900">
                  {summary.staffLunchTotal}
                </td>
                <td className="py-3 px-4 text-right font-mono-num text-slate-700">
                  {Math.ceil(summary.staffLunchTotal / TOKENS_PER_A4_PAGE)}
                </td>
                <td className="py-3 px-4 text-right">
                  <button
                    type="button"
                    onClick={() => onJumpToSession('lunch')}
                    className="text-xs font-semibold text-blue-900 hover:underline cursor-pointer whitespace-nowrap"
                  >
                    Open Lunch
                  </button>
                </td>
              </tr>
              <tr className="hover:bg-slate-50/70">
                <td className="py-3 px-4 font-semibold text-slate-900">
                  Lunch
                </td>
                <td className="py-3 px-4 text-slate-700">Author</td>
                <td className="py-3 px-4 text-slate-600 font-mono-num text-xs">
                  Chicken {config.lunchCounts.author.chicken} · Fish{' '}
                  {config.lunchCounts.author.fish} · Veg{' '}
                  {config.lunchCounts.author.vegetable}
                </td>
                <td className="py-3 px-4 text-right font-mono-num font-semibold text-slate-900">
                  {summary.authorLunchTotal}
                </td>
                <td className="py-3 px-4 text-right font-mono-num text-slate-700">
                  {Math.ceil(summary.authorLunchTotal / TOKENS_PER_A4_PAGE)}
                </td>
                <td className="py-3 px-4 text-right">
                  <button
                    type="button"
                    onClick={() => onJumpToSession('lunch')}
                    className="text-xs font-semibold text-blue-900 hover:underline cursor-pointer whitespace-nowrap"
                  >
                    Open Lunch
                  </button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* Best Practice Recommendation for Lunch Tokens */}
      <section className="grid md:grid-cols-2 gap-8 pt-2">
        <div className="space-y-3">
          <h2 className="font-display text-base font-bold text-slate-900">
            Recommended Lunch Token Design
          </h2>
          <p className="text-sm text-slate-600 leading-relaxed">
            For fast distribution at a 150-guest conference counter, plain text
            alone slows down servers. This generator applies three complementary
            cues simultaneously:
          </p>
          <ul className="space-y-2.5 text-sm text-slate-700 pt-1">
            <li>
              <span className="font-semibold text-slate-900">
                01. Meal Prefix Numbering (C-01, F-01, V-01):
              </span>{' '}
              Resets count per meal type so catering teams can tally exact
              portions (63 Chicken, 6 Fish, 2 Veg for Staff) without sorting
              mixed stacks.
            </li>
            <li>
              <span className="font-semibold text-slate-900">
                02. Color + Icon + Letter Code [C] [F] [V]:
              </span>{' '}
              Amber for Chicken, Sky Blue for Fish, and Green for Vegetable —
              paired with crisp icons and letter codes so black-and-white prints
              remain unmistakable.
            </li>
            <li>
              <span className="font-semibold text-slate-900">
                03. Dedicated A4 Sheets per Role:
              </span>{' '}
              Staff and Author batches never share an A4 page, allowing you to
              print Staff on one paper color and Authors on another if desired.
            </li>
          </ul>
        </div>

        <div className="space-y-3">
          <h2 className="font-display text-base font-bold text-slate-900">
            Exact 9.2 cm × 3.2 cm Print Checklist
          </h2>
          <p className="text-sm text-slate-600 leading-relaxed">
            To guarantee each physical ticket measures exactly 9.2 cm × 3.2 cm
            after cutting, verify these settings in your print dialog:
          </p>
          <ul className="space-y-2.5 text-sm text-slate-700 pt-1">
            <li>
              <span className="font-semibold text-slate-900">Paper Size:</span>{' '}
              A4 (210 mm × 297 mm), Portrait orientation.
            </li>
            <li>
              <span className="font-semibold text-slate-900">
                Scale (Critical):
              </span>{' '}
              Set to <span className="font-mono-num font-semibold">100%</span>{' '}
              or <span className="font-semibold">Actual Size</span>. Never
              select &ldquo;Fit to Page&rdquo;, which shrinks dimensions by
              4–6%.
            </li>
            <li>
              <span className="font-semibold text-slate-900">Margins:</span>{' '}
              Set to <span className="font-semibold">None</span> (safe margins
              are already built into each A4 sheet).
            </li>
            <li>
              <span className="font-semibold text-slate-900">
                Background Graphics:
              </span>{' '}
              Enable <span className="font-semibold">Background graphics</span>{' '}
              so the right-edge STAFF / AUTHOR vertical strips and meal accents
              print cleanly.
            </li>
          </ul>
        </div>
      </section>
    </div>
  );
}
