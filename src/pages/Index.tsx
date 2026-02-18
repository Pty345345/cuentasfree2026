import { Link } from "react-router-dom";
import { Zap, Users, Heart, Eye, Star, CheckCircle, ShoppingCart, ChevronDown, Sparkles } from "lucide-react";
import TelegramIcon from "@/components/icons/TelegramIcon";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { useLanguage } from "@/contexts/LanguageContext";
import { useState, useEffect } from "react";
import { siteConfig } from "@/config/site";
import { ScrollReveal } from "@/hooks/useScrollReveal";
import { SectionPanel } from "@/components/SectionPanel";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";


// Animated counter hook
const useCounter = (end: number, duration: number = 2000) => {
  const [count, setCount] = useState(0);
  
  useEffect(() => {
    let startTime: number;
    let animationFrame: number;
    
    const animate = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      setCount(Math.floor(progress * end));
      
      if (progress < 1) {
        animationFrame = requestAnimationFrame(animate);
      }
    };
    
    animationFrame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animationFrame);
  }, [end, duration]);
  
  return count;
};

const Index = () => {
  const { t, language } = useLanguage();

  const stats = [
    { value: 500, suffix: '+', label: t('statsCustomers'), icon: Users },
    { value: 10, suffix: 'K+', label: t('statsOrders'), icon: ShoppingCart },
    { value: 100, suffix: '%', label: t('statsSatisfaction'), icon: Star },
    { value: 24, suffix: '/7', label: t('statsSupport'), icon: Zap },
  ];

  const services = [
    { name: t('followers'), price: '$1', icon: Users },
    { name: t('likes'), price: '$1', icon: Heart },
    { name: t('filterViews'), price: '$1', icon: Eye },
  ];

  const features = [t('featureDeliveryMinutes'), t('featureSupport247'), t('featureBinancePayment')];

  return (
    <div className="relative">
      {/* Page background to avoid full-white gaps between sections */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-background via-muted/25 to-background" />

      <div className="relative z-10">
        <div className="bg-gradient-to-r from-primary/5 via-accent/5 to-primary/5 border-b border-border">
          <div className="container mx-auto px-4 py-3 sm:py-4">
            <div className="flex items-center justify-center">
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <button
                    type="button"
                    className="group inline-flex items-center gap-3 px-4 py-2 rounded-full bg-background/70 backdrop-blur-sm border border-foreground/40 shadow-sm hover:shadow-md transition-all"
                    aria-label={t("recentChanges")}
                  >
                    <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
                    <span className="text-xs sm:text-sm text-muted-foreground font-medium">
                      {t("updatedLabel")}
                    </span>
                    <span className="text-xs sm:text-sm font-semibold text-foreground">{siteConfig.lastUpdate}</span>
                    <ChevronDown className="h-4 w-4 text-foreground/70 transition-transform group-data-[state=open]:rotate-180" />
                  </button>
                </DropdownMenuTrigger>

                <DropdownMenuContent
                  align="center"
                  className="w-[min(92vw,420px)] z-50 bg-popover text-popover-foreground border border-foreground/30 shadow-xl"
                >
                  <DropdownMenuLabel className="flex items-center gap-2">
                    <Sparkles className="h-4 w-4 text-primary" />
                    {t("recentChanges")}
                  </DropdownMenuLabel>
                  <DropdownMenuSeparator />

                  <div className="px-3 py-2 space-y-2">
                    <div className="rounded-xl border border-foreground/25 bg-gradient-to-r from-primary/10 via-background/60 to-background/40 px-3 py-2">
                      <div className="flex items-center justify-between gap-3">
                        <div className="flex items-center gap-2">
                          <span className="inline-flex h-2.5 w-2.5 rounded-full bg-primary ring-4 ring-primary/15" />
                          <p className="text-sm font-semibold text-foreground">{t("webImprovements")}</p>
                        </div>
                        <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full border border-primary/30 bg-primary/10 text-foreground">
                          {t("novelty")}
                        </span>
                      </div>
                    </div>

                    <div className="rounded-xl border border-foreground/25 bg-gradient-to-r from-secondary/10 via-background/60 to-background/40 px-3 py-2">
                      <div className="flex items-center justify-between gap-3">
                        <div className="flex items-center gap-2">
                          <span className="inline-flex h-2.5 w-2.5 rounded-full bg-secondary ring-4 ring-secondary/15" />
                          <p className="text-sm font-semibold text-foreground">{t("newPrivateContent")}</p>
                        </div>
                        <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full border border-secondary/30 bg-secondary/10 text-foreground">
                          {t("novelty")}
                        </span>
                      </div>
                    </div>
                  </div>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </div>
        </div>

        {/* Hero Section */}
        <section className="relative py-16 sm:py-20 md:py-28 overflow-hidden">
          {/* Background layers */}
          <div className="absolute inset-0 bg-gradient-to-br from-primary/8 via-transparent to-secondary/8" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-primary/5 via-transparent to-transparent" />

          <div className="container mx-auto px-4 relative z-10">
            <SectionPanel className="mx-auto max-w-5xl">
              <div className="max-w-4xl mx-auto text-center">
                <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-3 animate-fade-in leading-tight text-foreground">
                  Cuentas Free
                </h1>
                <p className="text-xl sm:text-2xl md:text-3xl font-semibold text-foreground/90 mb-4 sm:mb-6 leading-tight break-words">
                  {t("heroTitle")}
                </p>

                {/* Subtitle */}
                <p className="text-muted-foreground text-base sm:text-lg md:text-xl max-w-2xl mx-auto mb-8 sm:mb-10 px-2">
                  {t("heroSubtitle")}
                </p>

                {/* CTA Buttons */}
                <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center mb-10 sm:mb-14 px-4">
                  <Button
                    asChild
                    size="lg"
                    variant="outline"
                    className="w-full sm:w-auto h-12 px-8 rounded-full bg-background/60 backdrop-blur supports-[backdrop-filter]:bg-background/50 shadow-lg hover:shadow-xl transition-all hover:-translate-y-0.5 border-foreground/40 hover:border-foreground/60"
                  >
                    <Link to="/servicios">{t("viewServices")}</Link>
                  </Button>

                  <Button
                    asChild
                    size="lg"
                    variant="outline"
                    className="w-full sm:w-auto h-12 px-8 rounded-full bg-background/60 backdrop-blur supports-[backdrop-filter]:bg-background/50 shadow-lg hover:shadow-xl transition-all hover:-translate-y-0.5 border-foreground/40 hover:border-foreground/60"
                  >
                    <Link to="/comunidad">{t("joinCommunity")}</Link>
                  </Button>
                </div>

                {/* Features List */}
                <div className="flex flex-wrap justify-center gap-4 sm:gap-6 md:gap-8 px-2">
                  {features.map((feature, i) => (
                    <div key={i} className="flex items-center gap-2 text-sm sm:text-base text-muted-foreground">
                      <div className="w-5 h-5 rounded-full bg-primary/10 flex items-center justify-center">
                        <CheckCircle className="h-3 w-3 text-primary" />
                      </div>
                      <span>{feature}</span>
                    </div>
                  ))}
                </div>
              </div>
            </SectionPanel>
          </div>
        </section>


      {/* Stats Section */}
      <section className="relative py-16 sm:py-20 md:py-24">
        {/* Background with subtle pattern */}
        <div className="absolute inset-0 bg-muted/50 dark:bg-muted/30" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-transparent via-background/50 to-transparent" />

        <div className="container mx-auto px-4 relative z-10">
          <SectionPanel className="mx-auto max-w-6xl">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 md:gap-8 max-w-5xl mx-auto">
              {stats.map((stat, index) => (
                <ScrollReveal key={index} delay={index * 100}>
                  <StatCard {...stat} />
                </ScrollReveal>
              ))}
            </div>
          </SectionPanel>
        </div>
      </section>


      {/* Quick Services Preview */}
      <section className="relative py-16 sm:py-20 md:py-24 overflow-hidden">
        {/* Decorative background */}
        <div className="absolute inset-0 bg-gradient-to-b from-background via-primary/3 to-background" />
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-border to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-border to-transparent" />

        <div className="container mx-auto px-4 relative z-10">
          <SectionPanel className="mx-auto max-w-6xl">
            <ScrollReveal className="text-center mb-10 sm:mb-12">
              <div className="inline-flex items-center justify-center mb-3">
                <span className="rounded-full border border-border bg-card/60 px-4 py-1.5 text-xs font-semibold text-foreground shadow-sm">
                  {t('bestSellers')}
                </span>
              </div>

              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-3 text-foreground">
                {t('popularServicesHeading')}
              </h2>

              <p className="text-foreground/80 text-sm sm:text-base max-w-xl mx-auto">
                {t('popularServicesSub')}
              </p>
            </ScrollReveal>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4 md:gap-6 max-w-2xl mx-auto mb-10 sm:mb-12">
              {services.map((service, i) => (
                <ScrollReveal key={i} delay={i * 150}>
                  <Card className="group relative overflow-hidden text-center border-2 border-foreground/25 bg-card shadow-xl shadow-foreground/5 transition-all duration-300 hover:-translate-y-1 hover:border-foreground/40 hover:shadow-2xl hover:shadow-foreground/10">
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-primary/10 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

                    <CardContent className="relative p-4 sm:p-6">
                      <div className="w-12 h-12 sm:w-14 sm:h-14 mx-auto rounded-2xl bg-primary/10 flex items-center justify-center mb-3 sm:mb-4 transition-transform duration-300 group-hover:scale-105">
                        <service.icon className="w-5 h-5 sm:w-6 sm:h-6 text-primary" />
                      </div>
                      <p className="font-semibold text-sm sm:text-base mb-1 text-foreground">{service.name}</p>
                      <p className="text-xs sm:text-sm text-primary font-bold">{service.price}</p>
                    </CardContent>
                  </Card>
                </ScrollReveal>
              ))}
            </div>

            <ScrollReveal delay={300} className="text-center">
              <Button
                asChild
                size="lg"
                variant="outline"
                className="h-12 px-10 rounded-full bg-background/60 backdrop-blur supports-[backdrop-filter]:bg-background/50 shadow-lg hover:shadow-xl transition-all hover:-translate-y-0.5 border-foreground/40 hover:border-foreground/60"
              >
                <Link to="/servicios">{t('viewAllServices')}</Link>
              </Button>

              <p className="mt-3 text-xs sm:text-sm text-foreground/70">
                {t('trustLine')}
              </p>
            </ScrollReveal>
          </SectionPanel>
        </div>
      </section>


      {/* Partners */}
      <section className="relative py-14 sm:py-16 md:py-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-background via-muted/25 to-background" />
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-border to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-border to-transparent" />

        <div className="container mx-auto px-4 relative z-10">
          <SectionPanel className="mx-auto max-w-6xl">
            <div className="text-center mb-8 sm:mb-10">
              <p className="text-xs sm:text-sm text-foreground/70 uppercase tracking-widest font-semibold">
                {t('partnersHeading')}
              </p>
              <p className="mt-2 text-sm sm:text-base text-foreground/80">
                {t('partnersSub')}
              </p>
            </div>

            <div className="mx-auto grid max-w-3xl grid-cols-1 gap-3 sm:grid-cols-3 sm:gap-4 md:gap-6">
              <Card className="h-full border-2 border-foreground/25 bg-card shadow-lg shadow-foreground/5">
                <CardContent className="p-5 sm:p-6 flex flex-col items-center justify-center gap-3">
                  <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl border-2 border-foreground/20 bg-background/60">
                    <svg className="h-7 w-7 text-foreground" viewBox="0 0 126.61 126.61" fill="currentColor" aria-hidden="true">
                      <path d="M38.73 53.2l24.59-24.58 24.6 24.6 14.3-14.31L63.32 0l-38.9 38.9zM0 63.31L14.3 49l14.31 14.31-14.31 14.3zM38.73 73.41l24.59 24.59 24.6-24.6 14.31 14.29-38.9 38.91-38.91-38.88zM98 63.31L112.3 49l14.31 14.3-14.31 14.32zM77.83 63.3L63.32 48.78 52.59 59.51l-1.24 1.23-2.54 2.54 14.51 14.5 14.51-14.47z" />
                    </svg>
                  </span>
                  <span className="font-bold text-sm sm:text-base text-foreground">Binance</span>
                </CardContent>
              </Card>

              <Card className="h-full border-2 border-foreground/25 bg-card shadow-lg shadow-foreground/5">
                <CardContent className="p-5 sm:p-6 flex flex-col items-center justify-center gap-3">
                  <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl border-2 border-foreground/20 bg-background/60">
                    <TelegramIcon className="h-7 w-7" />
                  </span>
                  <span className="font-bold text-sm sm:text-base text-foreground">Telegram</span>
                </CardContent>
              </Card>

              <Card className="h-full border-2 border-foreground/25 bg-card shadow-lg shadow-foreground/5">
                <CardContent className="p-5 sm:p-6 flex flex-col items-center justify-center gap-3">
                  <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl border-2 border-foreground/20 bg-background/60">
                    <svg className="h-7 w-7 text-foreground" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
                    </svg>
                  </span>
                  <span className="font-bold text-sm sm:text-base text-foreground">Instagram</span>
                </CardContent>
              </Card>
            </div>
          </SectionPanel>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative py-16 sm:py-20 md:py-24 overflow-hidden">
        {/* Premium subtle background (less color) */}
        <div className="absolute inset-0 bg-gradient-to-b from-background via-muted/25 to-background" />
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-border to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-border to-transparent" />

        <div className="container mx-auto px-4 text-center relative z-10">
          <SectionPanel className="mx-auto max-w-5xl" contentClassName="text-center">
            <ScrollReveal>
              <div className="inline-flex items-center justify-center mb-3">
                <span className="rounded-full border border-border bg-card/60 px-4 py-1.5 text-xs font-semibold text-foreground shadow-sm">
                  {t('ctaBadgeCommunity')}
                </span>
              </div>

              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4 text-foreground">
                {t('ctaHeading')}
              </h2>
              <p className="text-foreground/80 text-base sm:text-lg mb-8 sm:mb-10 max-w-lg mx-auto">
                {t('ctaSub')}
              </p>
            </ScrollReveal>

            <ScrollReveal delay={200}>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="h-14 px-10 rounded-full bg-background/60 backdrop-blur supports-[backdrop-filter]:bg-background/50 shadow-lg hover:shadow-xl transition-all hover:-translate-y-0.5 border-foreground/40 hover:border-foreground/60"
              >
                <a href="https://t.me/chatfree2026" target="_blank" rel="noopener noreferrer" className="gap-3">
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-foreground/30 bg-card shadow-sm">
                    <TelegramIcon className="h-6 w-6" />
                  </span>
                  {t('contactTelegram')}
                </a>
              </Button>

              <p className="mt-3 text-xs sm:text-sm text-foreground/70">
                {t('ctaBenefits')}
              </p>
            </ScrollReveal>
          </SectionPanel>
        </div>
      </section>

      </div>
    </div>
  );
};

// Stat Card Component with animation
const StatCard = ({ value, suffix, label, icon: Icon }: { 
  value: number; 
  suffix: string; 
  label: string; 
  icon: typeof Users;
}) => {
  const count = useCounter(value);
  
  return (
    <div className="text-center p-5 sm:p-6 md:p-8 rounded-2xl bg-card border-2 border-foreground/25 shadow-xl shadow-foreground/5 hover:shadow-2xl hover:shadow-foreground/10 transition-all duration-300 hover:-translate-y-2 hover:border-foreground/40">
      <div className="w-12 h-12 sm:w-14 sm:h-14 mx-auto rounded-2xl bg-primary/10 flex items-center justify-center mb-4">
        <Icon className="w-5 h-5 sm:w-6 sm:h-6 text-primary" />
      </div>
      <div className="text-2xl sm:text-3xl md:text-4xl font-bold text-primary mb-2">
        {count}{suffix}
      </div>
      <p className="text-xs sm:text-sm md:text-base text-muted-foreground font-medium">{label}</p>
    </div>
  );
};

export default Index;