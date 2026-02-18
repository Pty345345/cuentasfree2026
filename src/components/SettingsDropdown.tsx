import { useState, useEffect } from "react";
import { Settings, Moon, Sun, Globe } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
} from "@/components/ui/dropdown-menu";
import { Switch } from "@/components/ui/switch";
import { useLanguage, type Language } from "@/contexts/LanguageContext";
import TelegramIcon from "@/components/icons/TelegramIcon";

interface SettingsDropdownProps {
  showFloatingButton: boolean;
  setShowFloatingButton: (show: boolean) => void;
}

const LANG_LABEL: Record<Language, string> = {
  es: "ES",
  en: "EN",
};

const SettingsDropdown = ({ showFloatingButton, setShowFloatingButton }: SettingsDropdownProps) => {
  const { language, setLanguage, t } = useLanguage();
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    const savedTheme = localStorage.getItem("theme");
    const shouldBeDark = savedTheme === "dark";
    setIsDark(shouldBeDark);
    document.documentElement.classList.toggle("dark", shouldBeDark);
  }, []);

  const toggleTheme = () => {
    const newIsDark = !isDark;
    setIsDark(newIsDark);
    document.documentElement.classList.toggle("dark", newIsDark);
    localStorage.setItem("theme", newIsDark ? "dark" : "light");
  };

  const handleFloatingButtonToggle = (checked: boolean) => {
    setShowFloatingButton(checked);
    localStorage.setItem("showFloatingButton", checked ? "true" : "false");
  };

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          variant="ghost"
          size="icon"
          className="relative rounded-full border-2 border-border bg-card hover:bg-accent"
        >
          <Settings className="h-4 w-4" />
          <span className="sr-only">{t("settings")}</span>
        </Button>
      </DropdownMenuTrigger>

      <DropdownMenuContent
        align="end"
        sideOffset={10}
        className="w-64 rounded-2xl border-2 border-border bg-popover shadow-lg backdrop-blur-sm"
      >
        <DropdownMenuLabel className="flex items-center gap-2 px-4 py-3 text-base font-semibold border-b border-border">
          <Settings className="h-4 w-4 text-primary" />
          <span>{t("settings")}</span>
        </DropdownMenuLabel>

        {/* Dark Mode Toggle */}
        <DropdownMenuItem
          className="flex items-center justify-between cursor-pointer px-4 py-3 mx-2 my-2 rounded-lg focus:bg-accent border border-transparent hover:border-border"
          onSelect={(e) => e.preventDefault()}
        >
          <div className="flex items-center gap-2.5">
            {isDark ? <Moon className="h-4 w-4" /> : <Sun className="h-4 w-4" />}
            <span>{t("darkMode")}</span>
          </div>
          <Switch checked={isDark} onCheckedChange={toggleTheme} />
        </DropdownMenuItem>
        {/* Language */}
        <div className="px-2 py-2 border-t border-border">
          <DropdownMenuLabel className="flex items-center justify-between px-2 py-2">
            <span className="inline-flex items-center gap-2.5">
              <Globe className="h-4 w-4" />
              {t("language")}
            </span>
            <span className="text-xs font-semibold text-muted-foreground">{LANG_LABEL[language]}</span>
          </DropdownMenuLabel>
          <DropdownMenuRadioGroup value={language} onValueChange={(v) => setLanguage(v as Language)}>
            <DropdownMenuRadioItem className="pl-8 pr-4 py-2.5 mx-1 rounded-lg focus:bg-accent" value="es">
              {t("spanish")}
            </DropdownMenuRadioItem>
            <DropdownMenuRadioItem className="pl-8 pr-4 py-2.5 mx-1 rounded-lg focus:bg-accent" value="en">
              {t("english")}
            </DropdownMenuRadioItem>
          </DropdownMenuRadioGroup>
        </div>

        {/* Telegram Floating Button Toggle */}
        <div className="border-t border-border pt-2 pb-2">
          <DropdownMenuItem
            className="flex items-center justify-between cursor-pointer px-4 py-3 mx-2 rounded-lg hover:bg-accent/50 border border-transparent hover:border-border"
            onSelect={(e) => e.preventDefault()}
          >
            <div className="flex items-center gap-2.5">
              <TelegramIcon className="h-4 w-4 text-primary flex-shrink-0" />
              <span>{t("showFloatingButton")}</span>
            </div>
            <Switch checked={showFloatingButton} onCheckedChange={handleFloatingButtonToggle} />
          </DropdownMenuItem>
        </div>
      </DropdownMenuContent>
    </DropdownMenu>
  );
};

export default SettingsDropdown;

