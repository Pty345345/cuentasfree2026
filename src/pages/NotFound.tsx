import { useLocation, Link } from "react-router-dom";
import { useEffect } from "react";
import { useLanguage } from "@/contexts/LanguageContext";
import { SectionPanel } from "@/components/SectionPanel";
import { Button } from "@/components/ui/button";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error("404 Error: User attempted to access non-existent route:", location.pathname);
  }, [location.pathname]);

  const { t } = useLanguage();

  return (
    <main className="min-h-[70vh] bg-background">
      <div className="container mx-auto px-4 py-10">
        <SectionPanel className="mx-auto w-full max-w-6xl">
          <div className="text-center py-10">
            <p className="text-xs font-semibold tracking-widest text-muted-foreground">ERROR</p>
            <h1 className="mt-2 text-5xl font-black tracking-tight">404</h1>
            <p className="mt-3 text-base text-muted-foreground">{t("notFoundSubtitle")}</p>
            <Button asChild variant="outline" className="mt-6 rounded-full">
              <Link to="/">{t("returnHome")}</Link>
            </Button>
          </div>
        </SectionPanel>
      </div>
    </main>
  );
};

export default NotFound;
