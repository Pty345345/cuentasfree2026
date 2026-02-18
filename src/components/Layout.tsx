import { useMemo, useState, useEffect, ReactNode, useCallback } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, Home, Instagram, Lock, Unlock, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/contexts/LanguageContext";
import { NavLink } from "@/components/NavLink";
import logo from "@/assets/logo.png";
import FloatingTelegram, { AnnouncementBanner } from "@/components/FloatingTelegram";
import BackToTopButton from "@/components/BackToTopButton";
import SettingsDropdown from "@/components/SettingsDropdown";
import { SectionPanel } from "@/components/SectionPanel";
import {
  Dialog,
  DialogContent,
  DialogTrigger,
} from "@/components/ui/dialog";

interface LayoutProps {
  children: ReactNode;
}

const Layout = ({ children }: LayoutProps) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [showFloatingButton, setShowFloatingButton] = useState(true);
  const { t } = useLanguage();
  const location = useLocation();

  useEffect(() => {
    const savedPref = localStorage.getItem('showFloatingButton');
    if (savedPref !== null) {
      setShowFloatingButton(savedPref === 'true');
    }
  }, []);

  const navItems = useMemo(
    () => [
      { key: 'home', path: '/', icon: Home },
      { key: 'services', path: '/servicios', icon: Instagram },
      { key: 'giveaways', path: '/regalos', icon: Lock },
      { key: 'community', path: '/comunidad', icon: Users },
    ],
    [],
  );

  const isActive = useCallback((path: string) => location.pathname === path, [location.pathname]);

  const AnimatedGiveawaysIcon = ({ className }: { className?: string }) => {
    return (
      <span className="relative grid place-items-center">
        {/* Closed */}
        <Lock
          className={
            (className ?? "") +
            " transition-all duration-200 group-hover:opacity-0 group-hover:scale-90 group-hover:-rotate-6"
          }
        />
        {/* Open */}
        <Unlock
          className={
            "absolute " +
            (className ?? "") +
            " opacity-0 scale-90 rotate-6 transition-all duration-200 group-hover:opacity-100 group-hover:scale-100 group-hover:rotate-0"
          }
        />
      </span>
    );
  };

  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground">
      {/* Announcement Banner */}
      <AnnouncementBanner />

      {/* Header */}
      <header className="sticky top-0 z-50 bg-background/90 backdrop-blur-md border-b border-border">
        <div className="container mx-auto px-4">
          {/* Mobile Header */}
          <div className="flex md:hidden h-16 items-center justify-between">
            <Link
              to="/"
              className="flex items-center gap-2"
              aria-label="Ir al inicio"
            >
              <img src={logo} alt="Logo" className="h-9 w-9 rounded-full" />
              <span className="font-bold text-base">Cuentas Free</span>
            </Link>

            <div className="flex items-center gap-2">
              <SettingsDropdown 
                showFloatingButton={showFloatingButton}
                setShowFloatingButton={setShowFloatingButton}
              />

              <Dialog open={isMenuOpen} onOpenChange={setIsMenuOpen}>
                <DialogTrigger asChild>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="rounded-full border border-border/70 bg-card/60 hover:bg-accent"
                    aria-label="Abrir menú"
                  >
                    <Menu className="h-5 w-5" />
                  </Button>
                </DialogTrigger>
                <DialogContent className="w-[90%] max-w-[340px] rounded-2xl p-0 gap-0">
                  <div className="flex items-center justify-between p-4 border-b">
                    <div className="flex items-center gap-2">
                      <img src={logo} alt="Logo" className="h-8 w-8 rounded-full" />
                      <span className="font-bold">Cuentas Free</span>
                    </div>
                  </div>
                  <nav className="p-3">
                    <div className="flex flex-col gap-1">
                      {navItems.map((item) => {
                        const Icon = item.icon;
                        const isGiveaways = item.key === "giveaways";
                        const active = isActive(item.path);

                        return (
                          <Button
                            key={item.key}
                            asChild
                            variant="ghost"
                            className={`justify-start gap-3 h-12 text-base ${
                              active ? "bg-primary text-primary-foreground hover:bg-primary hover:text-primary-foreground" : ""
                            }`}
                            onClick={() => setIsMenuOpen(false)}
                          >
                            <NavLink to={item.path} end className="flex items-center gap-3">
                              {isGiveaways ? (
                                active ? (
                                  <Unlock className="h-5 w-5" />
                                ) : (
                                  <Lock className="h-5 w-5" />
                                )
                              ) : (
                                <Icon className="h-5 w-5" />
                              )}
                              <span>{t(item.key)}</span>
                            </NavLink>
                          </Button>
                        );
                      })}
                    </div>
                  </nav>
                </DialogContent>
              </Dialog>
            </div>
          </div>

          {/* Desktop Header */}
          <div className="hidden md:flex h-16 items-center justify-between gap-8">
            {/* Left: Logo */}
            <Link
              to="/"
              className="flex items-center gap-3 flex-shrink-0"
              aria-label="Ir al inicio"
            >
              <img src={logo} alt="Logo" className="h-10 w-10 rounded-full" />
              <span className="font-bold text-lg">Cuentas Free</span>
            </Link>

            {/* Center: Desktop Nav */}
            <nav className="flex items-center gap-2 flex-1 justify-center">
              {navItems.map((item) => {
                const Icon = item.icon;
                const isGiveaways = item.key === "giveaways";
                const active = isActive(item.path);

                return (
                  <NavLink
                    key={item.key}
                    to={item.path}
                    end
                    className="group h-10 rounded-full px-4 gap-2 text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-accent transition-colors duration-200 inline-flex items-center whitespace-nowrap"
                    activeClassName="bg-accent text-accent-foreground hover:bg-accent"
                  >
                    {isGiveaways ? (
                      active ? (
                        <Unlock className="h-4 w-4" />
                      ) : (
                        <AnimatedGiveawaysIcon className="h-4 w-4" />
                      )
                    ) : (
                      <Icon className="h-4 w-4" />
                    )}
                    <span>{t(item.key)}</span>
                  </NavLink>
                );
              })}
            </nav>

            {/* Right: Controls */}
            <div className="flex items-center flex-shrink-0">
              <SettingsDropdown 
                showFloatingButton={showFloatingButton}
                setShowFloatingButton={setShowFloatingButton}
              />
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1">{children}</main>

      {/* Floating Buttons */}
      {showFloatingButton && <FloatingTelegram />}
      <BackToTopButton bottomOffsetClassName={showFloatingButton ? "bottom-24" : "bottom-4 sm:bottom-5"} />

      {/* Footer */}
      <footer className="relative bg-card/95 backdrop-blur border-t border-border shadow-[0_-16px_40px_-28px_hsl(var(--foreground)/0.35)]">
        <div className="container mx-auto px-4 py-10">
          <SectionPanel className="mx-auto w-full max-w-6xl" contentClassName="p-8 sm:p-10">
            <div className="flex flex-col items-center text-center gap-6">
              {/* Clickable Logo - Opens Large */}
              <Dialog>
                <DialogTrigger asChild>
                  <button className="group cursor-pointer transition-transform duration-300 hover:scale-110 focus:outline-none">
                    <img 
                      src={logo} 
                      alt="Logo" 
                      className="h-16 w-16 rounded-2xl border-2 border-border shadow-lg group-hover:shadow-xl group-hover:border-primary/50 transition-all duration-300" 
                    />
                  </button>
                </DialogTrigger>
                <DialogContent className="sm:max-w-md flex items-center justify-center bg-background/95 backdrop-blur-sm border-border">
                  <img 
                    src={logo} 
                    alt="Cuentas Free Logo" 
                    className="w-64 h-64 rounded-3xl border-2 border-border shadow-2xl" 
                  />
                </DialogContent>
              </Dialog>

              {/* Brand Name */}
              <h3 className="font-bold text-xl text-foreground">Cuentas Free</h3>

              {/* Navigation Links - Styled Buttons */}
              <nav className="flex flex-wrap items-center justify-center gap-3">
                {navItems.map((item) => {
                  const Icon = item.icon;
                  const isGiveaways = item.key === "giveaways";
                  const active = isActive(item.path);

                  return (
                    <Link
                      key={item.key}
                      to={item.path}
                      className="group flex items-center gap-2 px-4 py-2 rounded-full bg-muted/50 hover:bg-primary/10 border border-border hover:border-primary/30 text-sm text-muted-foreground hover:text-primary transition-all duration-300"
                    >
                      {isGiveaways ? (
                        active ? (
                          <Unlock className="w-4 h-4" />
                        ) : (
                          <AnimatedGiveawaysIcon className="w-4 h-4" />
                        )
                      ) : (
                        <Icon className="w-4 h-4" />
                      )}
                      <span>{t(item.key)}</span>
                    </Link>
                  );
                })}
              </nav>

              {/* Divider */}
              <div className="w-full max-w-sm h-px bg-gradient-to-r from-transparent via-border to-transparent" />

                {/* Copyright */}
                <div className="text-center">
                  <div className="flex flex-col items-center justify-center gap-2 sm:flex-row sm:gap-3 text-[11px] sm:text-xs text-muted-foreground font-semibold tracking-wide">
                    <span className="text-foreground/80">© 2023-2026 Cuentas Free</span>
                    <span className="hidden sm:inline text-border" aria-hidden="true">•</span>
                    <Link
                      to="/derechos"
                      className="max-w-full text-center rounded-full px-3 py-1 border border-primary/25 bg-primary/5 text-primary hover:bg-primary/10 hover:border-primary/35 transition-colors"
                      aria-label={t("allRights")}
                    >
                      {t("allRights")}
                    </Link>
                  </div>
                </div>
            </div>
          </SectionPanel>
        </div>
      </footer>
    </div>
  );
};

export default Layout;
