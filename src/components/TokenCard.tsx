import { Drumstick, Fish, Leaf } from 'lucide-react';
import {
  CutGuideMode,
  GeneratedToken,
  MealType,
  PrintTheme,
} from '../types/tokens';

interface TokenCardProps {
  token: GeneratedToken;
  printTheme: PrintTheme;
  cutGuide: CutGuideMode;
}

const MEAL_CLASSES: Record<
  MealType,
  {
    colorBanner: string;
    colorStub: string;
    monoBanner: string;
    shortTag: string;
  }
> = {
  chicken: {
    colorBanner: 'bg-amber-50 border border-amber-500 text-amber-950',
    colorStub: 'bg-amber-50/50',
    monoBanner: 'bg-slate-900 border border-slate-900 text-white',
    shortTag: 'C',
  },
  fish: {
    colorBanner: 'bg-sky-50 border border-sky-600 text-sky-950',
    colorStub: 'bg-sky-50/50',
    monoBanner: 'bg-white border-2 border-slate-900 text-slate-900',
    shortTag: 'F',
  },
  vegetable: {
    colorBanner: 'bg-emerald-50 border border-emerald-600 text-emerald-950',
    colorStub: 'bg-emerald-50/50',
    monoBanner: 'bg-slate-100 border border-dashed border-slate-900 text-slate-900',
    shortTag: 'V',
  },
};

function MealIcon({ meal }: { meal: MealType }) {
  if (meal === 'chicken') {
    return <Drumstick className="w-3 h-3 shrink-0" strokeWidth={2.2} />;
  }
  if (meal === 'fish') {
    return <Fish className="w-3 h-3 shrink-0" strokeWidth={2.2} />;
  }
  return <Leaf className="w-3 h-3 shrink-0" strokeWidth={2.2} />;
}

export function TokenCard({ token, printTheme, cutGuide }: TokenCardProps) {
  const isMono = printTheme === 'monochrome';
  const isStaff = token.role === 'staff';
  const mealStyle = token.meal ? MEAL_CLASSES[token.meal] : null;
  const isLongNumber = token.displayNumber.length >= 4;

  const rightStripClasses = isMono
    ? isStaff
      ? 'bg-slate-900 text-white border-l border-slate-900'
      : 'bg-white text-slate-900 border-l-2 border-slate-900'
    : isStaff
      ? 'bg-blue-950 text-white border-l border-blue-950'
      : 'bg-rose-900 text-white border-l border-rose-900';

  const stubBgClass =
    !isMono && mealStyle ? mealStyle.colorStub : 'bg-slate-50/70';

  return (
    <div
      className={`token-card bg-white select-none overflow-visible ${
        cutGuide === 'dashed' ? 'border border-dashed border-slate-400' : ''
      }`}
    >
      {/* Corner crop marks when crop-marks mode is active */}
      {cutGuide === 'crop-marks' && (
        <>
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -top-1.5 -left-1.5 w-2.5 h-2.5 border-t border-l border-slate-700"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -top-1.5 -right-1.5 w-2.5 h-2.5 border-t border-r border-slate-700"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-1.5 -left-1.5 w-2.5 h-2.5 border-b border-l border-slate-700"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-1.5 -right-1.5 w-2.5 h-2.5 border-b border-r border-slate-700"
          />
        </>
      )}

      {/* Inner framed ticket body with safe inset inside 9.2cm x 3.2cm cut boundary */}
      <div className="w-full h-full p-[1.5mm]">
        <div className="w-full h-full border border-slate-800 flex items-stretch overflow-hidden bg-white">
          {/* Left Stub: Large Token Number */}
          <div
            className={`w-[2.05cm] shrink-0 border-r border-dashed border-slate-400 flex flex-col items-center justify-center px-1 ${stubBgClass}`}
          >
            <span className="text-[6.5pt] font-semibold uppercase tracking-[0.14em] text-slate-500 leading-none mb-1">
              Token No
            </span>
            <span
              className={`font-mono-num font-extrabold text-slate-950 leading-none tracking-tight ${
                isLongNumber ? 'text-[14pt]' : 'text-[18pt]'
              }`}
            >
              {token.displayNumber}
            </span>
            {token.meal && mealStyle && (
              <span className="mt-1 text-[6.5pt] font-mono-num font-bold tracking-wider text-slate-600 leading-none">
                [{mealStyle.shortTag}]
              </span>
            )}
          </div>

          {/* Center Body: Event Title, Session / Meal Type, Date */}
          <div className="flex-1 min-w-0 flex flex-col items-center justify-center text-center px-2 py-1">
            <div className="font-display font-extrabold text-[10.5pt] tracking-tight text-slate-950 leading-tight whitespace-nowrap">
              {token.eventTitle}
            </div>

            {token.session === 'morning' ? (
              <div
                className={`mt-1 px-2 py-0.5 rounded-[2px] text-[9pt] font-bold tracking-tight whitespace-nowrap ${
                  isMono
                    ? 'border border-slate-800 text-slate-950 bg-slate-50'
                    : 'bg-blue-50 border border-blue-200 text-blue-950'
                }`}
              >
                {token.centerSubtitle}
              </div>
            ) : (
              <div
                className={`mt-1 px-2 py-0.5 rounded-[2px] inline-flex items-center gap-1 text-[8.75pt] font-bold tracking-tight whitespace-nowrap ${
                  mealStyle
                    ? isMono
                      ? mealStyle.monoBanner
                      : mealStyle.colorBanner
                    : ''
                }`}
              >
                {token.meal && <MealIcon meal={token.meal} />}
                <span>{token.centerSubtitle}</span>
              </div>
            )}

            <div className="mt-1 font-mono-num text-[8pt] font-semibold text-slate-700 tracking-wide leading-none">
              {token.eventDate}
            </div>
          </div>

          {/* Right Corner Top-to-Bottom Role Strip: STAFF or AUTHOR */}
          <div
            className={`w-[0.78cm] shrink-0 flex items-center justify-center ${rightStripClasses}`}
          >
            <span className="vertical-role-text font-display font-extrabold text-[8.5pt] tracking-[0.2em] uppercase leading-none">
              {isStaff ? 'STAFF' : 'AUTHOR'}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
