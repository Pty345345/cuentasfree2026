import { Gift, RefreshCw, Users, Shield, Zap, Send, Sparkles, Star, MessageCircle, TrendingUp } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/contexts/LanguageContext";
import { siteConfig } from "@/config/site";
import logo from "@/assets/logo.png";

const Community = () => {
  const { t } = useLanguage();

  const channels = [
    {
      titleKey: "mainChannel",
      descKey: "offersAndBins",
      url: siteConfig.telegram.private,
      members: "1.1K",
    },
    {
      titleKey: "freeAccounts",
      descKey: "freeContent",
      url: "https://t.me/Freenew1",
      members: "1.6K",
    },
  ];

  const features = [
    { icon: Zap, text: t('communityFeatureDailyOffers') },
    { icon: Shield, text: t('communityFeatureVerified') },
    { icon: Users, text: t('communityFeatureCustomers') },
    { icon: Star, text: t('communityFeatureExclusive') },
  ];

  const benefits = [
    { icon: Gift, title: t('benefitExclusiveOffers'), desc: t('benefitExclusiveOffersDesc') },
    { icon: Zap, title: t('benefitUpdates'), desc: t('benefitUpdatesDesc') },
    { icon: Sparkles, title: t('benefitPremiumContent'), desc: t('benefitPremiumContentDesc') },
    { icon: MessageCircle, title: t('benefitDirectSupport'), desc: t('benefitDirectSupportDesc') },
  ];

  return (
    <div className="container mx-auto px-4 py-6">
      <div className="mx-auto w-full max-w-6xl relative rounded-3xl bg-background overflow-hidden border border-foreground/40 shadow-[0_18px_60px_-48px_hsl(var(--foreground)/0.55)] before:pointer-events-none before:absolute before:inset-0 before:rounded-3xl before:border before:border-foreground/15 after:pointer-events-none after:absolute after:inset-0 after:rounded-3xl after:shadow-[0_0_0_1px_hsl(var(--primary)/0.08),0_26px_90px_-70px_hsl(var(--primary)/0.6)]">
        {/* Hero Section */}
        <section className="relative py-12 md:py-16 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/5" />
          
          <div className="container mx-auto px-4 relative z-10">
            <div className="text-center max-w-2xl mx-auto">
              {/* Badge */}
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/10 border border-primary/20 mb-4">
                <Send className="w-4 h-4 text-primary" />
                <span className="text-sm font-medium text-primary">Telegram</span>
              </div>

              <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 text-foreground">
                {t("communityTitle")}
              </h1>

              <p className="text-muted-foreground mb-6 text-sm md:text-base">{t("communitySubtitle")}</p>

              {/* Links Updated Notice */}
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-card border border-border/70 shadow-[0_12px_34px_-28px_hsl(var(--foreground)/0.45)] mb-8">
                <RefreshCw className="h-4 w-4 text-primary animate-spin" />
                <span className="text-xs md:text-sm font-medium">{t("linksUpdated")}</span>
              </div>

              {/* Features */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4">
                {features.map((feature, index) => (
                  <div
                    key={index}
                    className="flex flex-col items-center gap-1.5 p-3 rounded-xl bg-card/50 border border-border/60 shadow-[0_10px_30px_-24px_hsl(var(--foreground)/0.35)] hover:bg-accent/30 hover:border-primary/30 hover:shadow-[0_16px_44px_-26px_hsl(var(--foreground)/0.55)] transition-all duration-200"
                  >
                    <feature.icon className="w-5 h-5 text-primary" />
                    <span className="text-xs md:text-sm text-muted-foreground">{feature.text}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

      {/* Channels Section */}
      <section className="py-10 md:py-14">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-6 max-w-2xl mx-auto">
            {channels.map((channel) => (
              <Card
                key={channel.titleKey}
                className="overflow-hidden border border-border/70 bg-card shadow-[0_14px_44px_-34px_hsl(var(--foreground)/0.5)] hover:shadow-[0_22px_70px_-44px_hsl(var(--foreground)/0.65)] hover:border-primary/30 transition-all duration-300"
              >
                <div className="p-5 sm:p-6">
                  <div className="flex flex-col gap-4">
                    {/* Top row */}
                    <div className="flex items-start gap-4">
                      <div className="w-14 h-14 rounded-2xl bg-primary/10 border border-border flex items-center justify-center overflow-hidden shrink-0">
                        <img
                          src={logo}
                          alt="Cuentas Free"
                          className="w-10 h-10 rounded-full"
                          loading="lazy"
                          decoding="async"
                        />
                      </div>

                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <h2 className="text-base sm:text-lg font-bold text-foreground leading-tight">
                            {t(channel.titleKey)}
                          </h2>
                          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary bg-primary/10 border border-primary/20 px-2.5 py-1 rounded-full">
                            <TrendingUp className="h-3.5 w-3.5 text-emerald-500" aria-hidden="true" />
                            <span className="sr-only">Subiendo</span>
                            {channel.members}
                          </span>
                        </div>

                        <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
                          {t(channel.descKey)}
                        </p>
                      </div>
                    </div>

                    {/* Bottom row */}
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                      <div className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground">
                        <span className="h-2 w-2 rounded-full bg-emerald-500" aria-hidden="true" />
                        <span>{t("linkAvailable")}</span>
                      </div>

                      <Button size="default" className="font-semibold w-full sm:w-auto" asChild>
                        <a
                          href={channel.url}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <Send className="w-4 h-4 mr-2" />
                          {t("join")}
                        </a>
                      </Button>
                    </div>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-10 md:py-14 bg-muted/30 dark:bg-muted/20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-8">
            <h2 className="text-xl md:text-2xl font-bold mb-2">{t('communityBenefitsHeading')}</h2>
            <p className="text-muted-foreground text-sm">{t('communityBenefitsSub')}</p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4 max-w-3xl mx-auto">
            {benefits.map((benefit, index) => (
              <div 
                key={index}
                className="p-4 rounded-xl bg-card border border-border/60 text-center shadow-[0_10px_30px_-24px_hsl(var(--foreground)/0.35)] hover:border-primary/30 hover:shadow-[0_16px_44px_-26px_hsl(var(--foreground)/0.55)] transition-all duration-200"
              >
                <div className="w-10 h-10 md:w-12 md:h-12 mx-auto mb-2 rounded-xl bg-primary/10 border border-border/60 flex items-center justify-center">
                  <benefit.icon className="w-5 h-5 md:w-6 md:h-6 text-primary" />
                </div>
                <h3 className="font-semibold text-sm mb-1">{benefit.title}</h3>
                <p className="text-xs text-muted-foreground">{benefit.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      </div>
    </div>
  );
};

export default Community;