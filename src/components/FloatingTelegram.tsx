import { useEffect, useMemo, useState } from "react";
import { AlertTriangle, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/config/site";
import { useLanguage } from "@/contexts/LanguageContext";
import TelegramIcon from "@/components/icons/TelegramIcon";

const ANNOUNCEMENT_KEY = "cf_announcement_dismissed_v1";

export const AnnouncementBanner = () => {
  const { language } = useLanguage();

  const announcementMessage = language === "es" ? siteConfig.announcement?.message : siteConfig.announcement?.messageEn;
  const shouldShowFromConfig = siteConfig.announcement?.show ?? false;

  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    setDismissed(localStorage.getItem(ANNOUNCEMENT_KEY) === "true");
  }, []);

  const showBanner = shouldShowFromConfig && !dismissed;
  if (!showBanner) return null;

  return (
    <div className="bg-primary text-primary-foreground py-2 px-2 sm:px-4">
      <div className="container mx-auto flex items-center justify-between gap-2 sm:gap-4">
        <div className="flex items-center justify-center gap-2 flex-1 min-w-0">
          <AlertTriangle className="h-4 w-4 shrink-0" aria-hidden="true" />
          <p className="text-[11px] sm:text-sm font-medium text-center leading-tight min-w-0">
            <span className="hidden xs:inline">{announcementMessage}</span>
            <span className="xs:hidden">{language === "es" ? "Nuevo chat de Telegram" : "New Telegram chat"}</span>
          </p>
          <a
            href={siteConfig.telegram.chat}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-primary-foreground/10 px-3 py-1.5 text-[11px] sm:text-sm font-semibold border border-primary-foreground/25 shadow-[0_0_0_1px_hsl(var(--primary-foreground)/0.55),0_0_0_4px_hsl(var(--primary-foreground)/0.16),0_14px_30px_-22px_hsl(var(--foreground)/0.65)] hover:bg-primary-foreground/15 hover:border-primary-foreground/35 hover:shadow-[0_0_0_1px_hsl(var(--primary-foreground)/0.7),0_0_0_6px_hsl(var(--primary-foreground)/0.18),0_18px_38px_-22px_hsl(var(--foreground)/0.7)] focus:outline-none focus:ring-2 focus:ring-primary-foreground/40 transition-all"
            aria-label={language === "es" ? "Unirse al chat de Telegram" : "Join the Telegram chat"}
          >
            <TelegramIcon className="h-4 w-4" />
            <span>{language === "es" ? "Unirse" : "Join"}</span>
          </a>
        </div>

        <Button
          variant="ghost"
          size="icon"
          className="h-5 w-5 sm:h-6 sm:w-6 text-primary-foreground hover:bg-primary-foreground/20 shrink-0"
          onClick={() => {
            localStorage.setItem(ANNOUNCEMENT_KEY, "true");
            setDismissed(true);
          }}
          aria-label={language === "es" ? "Cerrar aviso" : "Close announcement"}
        >
          <X className="h-3 w-3 sm:h-4 sm:w-4" />
        </Button>
      </div>
    </div>
  );
};

/**
 * Rebuilt from scratch: stable, lightweight, no auto-activation.
 * Just a clean CTA that opens Telegram in a new tab.
 */
const FloatingTelegram = () => {
  const { language } = useLanguage();

  const label = useMemo(
    () => (language === "es" ? "Abrir Telegram" : "Open Telegram"),
    [language],
  );

  return (
    <a
      href={siteConfig.telegram.chat}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className="fixed bottom-5 right-5 z-50 grid h-14 w-14 place-items-center rounded-full bg-primary text-primary-foreground shadow-xl shadow-foreground/15 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-2xl hover:shadow-foreground/20 active:translate-y-0 active:scale-[0.98]"
    >
      <TelegramIcon className="h-7 w-7" />
    </a>
  );
};

export default FloatingTelegram;

