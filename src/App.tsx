import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { PORTFOLIO_ASSETS } from "./data/portfolioData";
import AnimatedGalaxyBg from "./components/AnimatedGalaxyBg";
import StarfieldCursor from "./components/StarfieldCursor";
import IntroScreen from "./components/IntroScreen";
import HomePage from "./components/HomePage";
import SolarSystemPage from "./components/SolarSystemPage";
import LessonDetailPage from "./components/LessonDetailPage";
import SummaryPage from "./components/SummaryPage";

type PageRoute = "home" | "projects" | "lesson" | "summary";

interface ViewState {
  page: PageRoute;
  lessonId: number;
}

export default function App() {
  const [showIntro, setShowIntro] = useState(true);
  const [warpActive, setWarpActive] = useState(false);
  const [view, setView] = useState<ViewState>({ page: "home", lessonId: 1 });
  const [selectedPlanetIdx, setSelectedPlanetIdx] = useState<number | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navigateTo = (page: PageRoute, lessonId = 1) => {
    setView({ page, lessonId });
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileMenuOpen(false);
    };
    window.addEventListener("keydown", handleEsc);
    return () => window.removeEventListener("keydown", handleEsc);
  }, []);

  const navItems: { id: PageRoute; label: string }[] = [
    { id: "home", label: "1. Khám phá Tinh Hà" },
    { id: "projects", label: "2. Thái Dương hệ" },
    { id: "summary", label: "3. Trạm không gian" },
  ];

  const isActiveNav = (id: PageRoute) =>
    view.page === id || (view.page === "lesson" && id === "projects");

  return (
    <div className="min-h-screen flex flex-col relative bg-transparent text-slate-100">
      <StarfieldCursor />
      <AnimatedGalaxyBg warpActive={warpActive} />

      {showIntro ? (
        <IntroScreen
          onWarpStart={() => setWarpActive(true)}
          onComplete={() => {
            setShowIntro(false);
            setWarpActive(false);
            window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
          }}
        />
      ) : (
        <>
          {/* Sticky Header */}
          <header className="sticky top-0 z-40 glass-card border-b border-indigo-400/15">
            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-14 sm:h-16 flex items-center justify-between gap-4">
              <button
                type="button"
                onClick={() => navigateTo("home")}
                className="flex items-center gap-2.5 text-left group cursor-pointer shrink-0"
              >
                <span className="w-8 h-8 sm:w-9 sm:h-9 rounded-full overflow-hidden ring-2 ring-cyan-400/50 group-hover:ring-fuchsia-400 transition bg-slate-900">
                  <img
                    src={PORTFOLIO_ASSETS.logo}
                    alt="Logo Cosmoslio"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                </span>
                <div>
                  <span className="font-display block text-sm sm:text-base tracking-wide bg-gradient-to-r from-cyan-300 via-indigo-200 to-fuchsia-300 bg-clip-text text-transparent">
                    COSMOSLIO
                  </span>
                  <span className="hidden sm:block text-[10px] text-slate-400">The Portfolio</span>
                </div>
              </button>

              {/* Desktop Navigation */}
              <nav aria-label="Điều hướng chính" className="hidden md:flex items-center gap-2">
                {navItems.map((item) => {
                  const active = isActiveNav(item.id);
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => navigateTo(item.id)}
                      className={`px-3.5 py-1.5 rounded-full text-[13px] font-medium transition cursor-pointer whitespace-nowrap ${
                        active
                          ? "bg-indigo-500/25 text-cyan-300 ring-1 ring-cyan-400/40"
                          : "text-slate-200 hover:text-white hover:bg-white/10"
                      }`}
                    >
                      {item.label}
                    </button>
                  );
                })}
              </nav>

              {/* Mobile Menu Toggle */}
              <button
                type="button"
                onClick={() => setMobileMenuOpen((v) => !v)}
                aria-label={mobileMenuOpen ? "Đóng menu điều hướng" : "Mở menu điều hướng"}
                aria-expanded={mobileMenuOpen}
                className="md:hidden p-2 rounded-lg text-slate-200 hover:bg-white/10 transition cursor-pointer"
              >
                {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>

            {/* Mobile Dropdown Menu */}
            {mobileMenuOpen && (
              <div className="md:hidden px-4 pb-4 pt-2 border-t border-indigo-400/15 bg-[#090d26]/95 space-y-1">
                {navItems.map((item) => {
                  const active = isActiveNav(item.id);
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => navigateTo(item.id)}
                      className={`block w-full text-left px-4 py-2.5 rounded-xl text-[13px] font-medium transition cursor-pointer ${
                        active
                          ? "bg-indigo-500/25 text-cyan-300 ring-1 ring-cyan-400/40"
                          : "text-slate-200 hover:bg-white/10"
                      }`}
                    >
                      {item.label}
                    </button>
                  );
                })}
              </div>
            )}
          </header>

          {/* Main Content */}
          <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-10">
            {view.page === "home" && (
              <HomePage onNavigate={(page) => navigateTo(page)} />
            )}

            {view.page === "projects" && (
              <SolarSystemPage
                selectedPlanetIdx={selectedPlanetIdx}
                onSelectPlanet={setSelectedPlanetIdx}
                onOpenLesson={(lessonId) => {
                  setSelectedPlanetIdx(lessonId - 1);
                  navigateTo("lesson", lessonId);
                }}
                onBackHome={() => navigateTo("home")}
              />
            )}

            {view.page === "lesson" && (
              <LessonDetailPage
                lessonId={view.lessonId}
                onBackToSolar={() => navigateTo("projects")}
                onOpenLesson={(id) => {
                  setSelectedPlanetIdx(id - 1);
                  navigateTo("lesson", id);
                }}
                onGoSummary={() => navigateTo("summary")}
              />
            )}

            {view.page === "summary" && (
              <SummaryPage onBackToSolar={() => navigateTo("projects")} />
            )}
          </main>

          {/* Footer Ticker */}
          <footer className="glass-card border-t border-indigo-400/15 mt-10">
            <div className="ticker py-3.5 text-xs sm:text-sm text-violet-200 italic">
              <div className="ticker-track">
                <span>
                  “The cosmos is within us. We are made of star-stuff.” — Carl Sagan &nbsp;✦&nbsp;
                  “Vũ trụ nằm trong chúng ta. Ta sinh ra từ bụi sao lấp lánh.” — Carl Sagan
                  &nbsp;✦&nbsp;
                </span>
                <span>
                  “The cosmos is within us. We are made of star-stuff.” — Carl Sagan &nbsp;✦&nbsp;
                  “Vũ trụ nằm trong chúng ta. Ta sinh ra từ bụi sao lấp lánh.” — Carl Sagan
                  &nbsp;✦&nbsp;
                </span>
              </div>
            </div>
          </footer>
        </>
      )}
    </div>
  );
}
