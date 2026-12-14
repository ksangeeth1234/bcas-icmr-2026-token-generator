import { A4SheetPage, CutGuideMode, PrintTheme } from '../types/tokens';
import { TokenCard } from './TokenCard';

interface A4SheetProps {
  sheet: A4SheetPage;
  printTheme: PrintTheme;
  cutGuide: CutGuideMode;
  showSheetHeader: boolean;
}

export function A4Sheet({
  sheet,
  printTheme,
  cutGuide,
  showSheetHeader,
}: A4SheetProps) {
  const roleLabel = sheet.role === 'staff' ? 'Staff' : 'Author';
  const sessionLabel =
    sheet.session === 'morning' ? 'Morning Refreshment' : 'Lunch';

  return (
    <section
      className="a4-sheet shadow-sm border border-slate-200 mx-auto"
      aria-label={`${roleLabel} ${sessionLabel} Sheet ${sheet.pageNumber}`}
    >
      {/* Subtle sheet header in top margin outside the 9.2cm x 3.2cm cut zone */}
      {showSheetHeader ? (
        <div className="flex items-center justify-between text-[7.5pt] text-slate-500 pb-[0.35cm] mb-[0.25cm] border-b border-slate-200 px-[0.2cm]">
          <span className="font-semibold text-slate-700">
            {roleLabel} · {sessionLabel}
          </span>
          <span className="font-mono-num">
            {sheet.rangeLabel} · {sheet.tokens.length} tokens · Sheet{' '}
            {sheet.pageNumber}/{sheet.totalPagesInGroup}
          </span>
        </div>
      ) : (
        <div className="h-[0.6cm]" aria-hidden="true" />
      )}

      {/* 2 columns x 5 rows = 10 tokens per A4 sheet */}
      <div className="token-grid">
        {sheet.tokens.map((token) => (
          <TokenCard
            key={token.id}
            token={token}
            printTheme={printTheme}
            cutGuide={cutGuide}
          />
        ))}
      </div>

      {/* Subtle footer ruler note */}
      <div className="absolute bottom-[0.65cm] left-[1.3cm] right-[1.3cm] flex items-center justify-between text-[6.5pt] text-slate-400">
        <span>Token size: 9.2 cm × 3.2 cm (print at 100% / Actual Size)</span>
        <span className="font-mono-num">A4 · 10 per sheet</span>
      </div>
    </section>
  );
}
