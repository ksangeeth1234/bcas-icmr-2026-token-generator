import { Printer } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { A4Sheet } from './components/A4Sheet';
import { CateringGuide } from './components/CateringGuide';
import { ConfigSidebar } from './components/ConfigSidebar';
import { SessionType, TokenConfig } from './types/tokens';
import { DEFAULT_CONFIG, generateA4Sheets } from './utils/tokenGenerator';

const STORAGE_KEY = 'bcas_icmr_2026_token_config_v1';

type ActiveView = 'studio' | 'guide';
type PreviewZoom = 60 | 75 | 90 | 100;

function loadInitialConfig(): TokenConfig {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_CONFIG;
    const parsed = JSON.parse(raw) as Partial<TokenConfig>;
    return {
      ...DEFAULT_CONFIG,
      ...parsed,
      morningCounts: {
        ...DEFAULT_CONFIG.morningCounts,
        ...(parsed.morningCounts ?? {}),
      },
      lunchCounts: {
        staff: {
          ...DEFAULT_CONFIG.lunchCounts.staff,
          ...(parsed.lunchCounts?.staff ?? {}),
        },
        author: {
          ...DEFAULT_CONFIG.lunchCounts.author,
          ...(parsed.lunchCounts?.author ?? {}),
        },
      },
    };
  } catch {
    return DEFAULT_CONFIG;
  }
}

export default function App() {
  const [config, setConfig] = useState<TokenConfig>(loadInitialConfig);
  const [activeView, setActiveView] = useState<ActiveView>('studio');
  const [previewZoom, setPreviewZoom] = useState<PreviewZoom>(75);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(config));
    } catch {
      // Ignore storage quota errors
    }
  }, [config]);

  const sheets = useMemo(() => generateA4Sheets(config), [config]);

  const totalTokens = useMemo(
    () => sheets.reduce((sum, s) => sum + s.tokens.length, 0),
    [sheets]
  );

  const staffSheetsCount = useMemo(
    () => sheets.filter((s) => s.role === 'staff').length,
    [sheets]
  );
  const authorSheetsCount = useMemo(
    () => sheets.filter((s) => s.role === 'author').length,
    [sheets]
  );

  const handleSelectSession = (session: SessionType) => {
    setConfig((prev) => ({ ...prev, session }));
    setActiveView('studio');
  };

  const handleReset = () => {
    setConfig((prev) => ({
      ...DEFAULT_CONFIG,
      session: prev.session,
    }));
  };

  const handlePrint = () => {
    if (activeView !== 'studio') {
      setActiveView('studio');
      setTimeout(() => {
        window.print();
      }, 120);
      return;
    }
    window.print();
  };

  const scrollToRole = (role: 'staff' | 'author') => {
    const el = document.getElementById(`first-sheet-${role}`);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  let seenStaff = false;
  let seenAuthor = false;

  return (
    <div className="min-h-screen flex flex-col bg-slate-100 text-slate-900">
      {/* Top Bar: 3 zones separated by gap-8 */}
      <header className="no-print sticky top-0 z-30 bg-white border-b border-slate-200 px-6 h-14 flex items-center justify-between gap-8">
        <button
          type="button"
          onClick={() => setActiveView('studio')}
          className="font-display text-base font-extrabold tracking-tight text-slate-900 whitespace-nowrap shrink-0 cursor-pointer"
        >
          BCAS ICMR 2026
        </button>

        <nav className="hidden md:flex items-center gap-6 text-sm font-medium">
          <button
            type="button"
            onClick={() => handleSelectSession('morning')}
            className={`py-1 whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
              activeView === 'studio' && config.session === 'morning'
                ? 'text-blue-950 font-semibold border-b-2 border-blue-950'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Morning Refreshment
          </button>
          <button
            type="button"
            onClick={() => handleSelectSession('lunch')}
            className={`py-1 whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
              activeView === 'studio' && config.session === 'lunch'
                ? 'text-blue-950 font-semibold border-b-2 border-blue-950'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Lunch Tokens
          </button>
          <button
            type="button"
            onClick={() => setActiveView('guide')}
            className={`py-1 whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
              activeView === 'guide'
                ? 'text-blue-950 font-semibold border-b-2 border-blue-950'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Catering & Print Guide
          </button>
        </nav>

        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={handlePrint}
            disabled={totalTokens === 0}
            className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-white bg-blue-950 rounded-md hover:bg-blue-900 disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            <Printer className="w-3.5 h-3.5" />
            <span>Print A4 Sheets</span>
          </button>
        </div>
      </header>

      {/* Mobile navigation strip */}
      <div className="no-print md:hidden bg-white border-b border-slate-200 px-4 py-2 flex items-center gap-4 overflow-x-auto text-xs font-medium">
        <button
          type="button"
          onClick={() => handleSelectSession('morning')}
          className={`whitespace-nowrap shrink-0 py-1 ${
            activeView === 'studio' && config.session === 'morning'
              ? 'text-blue-950 font-bold underline underline-offset-4'
              : 'text-slate-600'
          }`}
        >
          Morning Refreshment
        </button>
        <button
          type="button"
          onClick={() => handleSelectSession('lunch')}
          className={`whitespace-nowrap shrink-0 py-1 ${
            activeView === 'studio' && config.session === 'lunch'
              ? 'text-blue-950 font-bold underline underline-offset-4'
              : 'text-slate-600'
          }`}
        >
          Lunch Tokens
        </button>
        <button
          type="button"
          onClick={() => setActiveView('guide')}
          className={`whitespace-nowrap shrink-0 py-1 ${
            activeView === 'guide'
              ? 'text-blue-950 font-bold underline underline-offset-4'
              : 'text-slate-600'
          }`}
        >
          Catering & Print Guide
        </button>
      </div>

      {activeView === 'guide' ? (
        <main className="no-print flex-1 bg-slate-50">
          <CateringGuide
            config={config}
            onJumpToSession={handleSelectSession}
            onPrint={handlePrint}
          />
        </main>
      ) : (
        <div className="flex-1 flex flex-col lg:flex-row">
          <ConfigSidebar
            config={config}
            onChange={setConfig}
            onReset={handleReset}
          />

          <main className="print-workspace flex-1 min-w-0 flex flex-col">
            {/* Preview Toolbar */}
            <div className="no-print bg-white border-b border-slate-200 px-6 py-3 flex flex-wrap items-center justify-between gap-4">
              <div className="flex flex-wrap items-center gap-2 text-xs text-slate-600">
                <span className="font-semibold text-slate-900">
                  {config.session === 'morning'
                    ? 'Morning Refreshment'
                    : 'Lunch'}
                </span>
                <span aria-hidden="true">·</span>
                <span className="font-mono-num">9.2 cm × 3.2 cm</span>
                <span aria-hidden="true">·</span>
                <span className="font-mono-num">10 tokens / A4</span>
                <span aria-hidden="true">·</span>
                <span className="font-mono-num font-semibold text-slate-900">
                  {totalTokens} tokens ({sheets.length} sheets)
                </span>
              </div>

              <div className="flex items-center gap-4">
                {config.roleFilter === 'both' &&
                  staffSheetsCount > 0 &&
                  authorSheetsCount > 0 && (
                    <div className="hidden sm:flex items-center gap-3 text-xs">
                      <button
                        type="button"
                        onClick={() => scrollToRole('staff')}
                        className="font-medium text-slate-600 hover:text-slate-900 underline underline-offset-4 cursor-pointer whitespace-nowrap"
                      >
                        Staff ({staffSheetsCount}p)
                      </button>
                      <button
                        type="button"
                        onClick={() => scrollToRole('author')}
                        className="font-medium text-slate-600 hover:text-slate-900 underline underline-offset-4 cursor-pointer whitespace-nowrap"
                      >
                        Author ({authorSheetsCount}p)
                      </button>
                    </div>
                  )}

                <div className="flex items-center gap-1 p-0.5 bg-slate-100 rounded-md">
                  {([60, 75, 90, 100] as PreviewZoom[]).map((z) => (
                    <button
                      key={z}
                      type="button"
                      onClick={() => setPreviewZoom(z)}
                      className={`px-2 py-1 text-[11px] font-mono-num font-semibold rounded transition-colors cursor-pointer whitespace-nowrap ${
                        previewZoom === z
                          ? 'bg-white text-slate-900 shadow-sm'
                          : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      {z}%
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* A4 Sheets Canvas */}
            <div className="flex-1 overflow-auto p-6 sm:p-8">
              {sheets.length === 0 ? (
                <div className="no-print max-w-md mx-auto my-16 bg-white border border-slate-200 rounded-lg p-8 text-center space-y-3">
                  <h2 className="font-display text-base font-bold text-slate-900">
                    No tokens selected
                  </h2>
                  <p className="text-sm text-slate-600">
                    All token quantities for this selection are currently set to
                    zero. Enter counts in the sidebar or restore the conference
                    defaults.
                  </p>
                  <button
                    type="button"
                    onClick={handleReset}
                    className="inline-flex items-center justify-center px-4 py-2 text-xs font-semibold text-white bg-blue-950 rounded-md hover:bg-blue-900 transition-colors cursor-pointer"
                  >
                    Restore BCAS ICMR 2026 Defaults
                  </button>
                </div>
              ) : (
                <div
                  className={`print-zoom-wrapper preview-zoom-${previewZoom} flex flex-col items-center gap-8`}
                >
                  {sheets.map((sheet) => {
                    let anchorId: string | undefined;
                    if (sheet.role === 'staff' && !seenStaff) {
                      seenStaff = true;
                      anchorId = 'first-sheet-staff';
                    } else if (sheet.role === 'author' && !seenAuthor) {
                      seenAuthor = true;
                      anchorId = 'first-sheet-author';
                    }

                    return (
                      <div
                        key={`${sheet.session}-${sheet.role}-${sheet.pageNumber}`}
                        id={anchorId}
                      >
                        <A4Sheet
                          sheet={sheet}
                          printTheme={config.printTheme}
                          cutGuide={config.cutGuide}
                          showSheetHeader={config.showSheetHeader}
                        />
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </main>
        </div>
      )}
    </div>
  );
}
