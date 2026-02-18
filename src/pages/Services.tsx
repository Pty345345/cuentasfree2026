import { useEffect, useRef, useState } from "react";
import {
  AlertCircle,
  CheckCircle2,
  ChevronRight,
  Instagram,
  Link as LinkIcon,
  Quote,
  Send,
  Shield,
  Star,
  X,
  Zap,
} from "lucide-react";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  type CarouselApi,
} from "@/components/ui/carousel";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { ServiceGridSkeleton } from "@/components/ui/skeleton-card";
import { SectionPanel } from "@/components/SectionPanel";
import { useLanguage } from "@/contexts/LanguageContext";
import { ScrollReveal } from "@/hooks/useScrollReveal";
import { servicesData as servicesList } from "@/data/services";
import { testimonials as testimonialsList } from "@/data/testimonials";
import { toast } from "sonner";






const Services = () => {
  const { t, language } = useLanguage();
  const [selectedService, setSelectedService] = useState<typeof servicesList[0] | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [filterCategory, setFilterCategory] = useState<string>("all");

  const [prefersReducedMotion, setPrefersReducedMotion] = useState(() => {
    if (typeof window === "undefined") return false;
    return window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches ?? false;
  });

  // Testimonials carousel state (lightweight, non-invasive)
  const [testimonialsApi, setTestimonialsApi] = useState<CarouselApi | null>(null);
  const [testimonialIndex, setTestimonialIndex] = useState(0);
  const [testimonialSnaps, setTestimonialSnaps] = useState<number[]>([]);

  // New states for username modal
  const [showUsernameModal, setShowUsernameModal] = useState(false);
  const [instagramLink, setInstagramLink] = useState("");
  const [linkError, setLinkError] = useState("");
  const [selectedTier, setSelectedTier] = useState<{ serviceTitle: string; amount: number; price: number; linkType: string } | null>(null);

  // Parallax (optimized: no React re-renders on scroll)
  const bgLayer1Ref = useRef<HTMLDivElement | null>(null);
  const bgLayer2Ref = useRef<HTMLDivElement | null>(null);
  const bgLayer3Ref = useRef<HTMLDivElement | null>(null);
  const blob1Ref = useRef<HTMLDivElement | null>(null);
  const blob2Ref = useRef<HTMLDivElement | null>(null);

  // NOTE: services are static (imported), so skeleton should never hang on reload.
  // We keep a tiny paint delay for perceived performance, then switch to content.
  useEffect(() => {
    const id = window.setTimeout(() => setIsLoading(false), 120);
    return () => window.clearTimeout(id);
  }, []);

  useEffect(() => {
    const mq = window.matchMedia?.("(prefers-reduced-motion: reduce)");
    if (!mq) return;

    const onChange = (e: MediaQueryListEvent) => setPrefersReducedMotion(e.matches);
    setPrefersReducedMotion(mq.matches);

    mq.addEventListener?.("change", onChange);
    return () => mq.removeEventListener?.("change", onChange);
  }, []);

  useEffect(() => {
    if (prefersReducedMotion) return;

    let raf = 0;
    const onScroll = () => {
      if (raf) return;
      raf = window.requestAnimationFrame(() => {
        raf = 0;
        const y = window.scrollY;

        if (bgLayer1Ref.current) bgLayer1Ref.current.style.transform = `translateY(${y * 0.3}px)`;
        if (bgLayer2Ref.current) bgLayer2Ref.current.style.transform = `translateY(${y * 0.2}px)`;
        if (bgLayer3Ref.current) bgLayer3Ref.current.style.transform = `translateY(${y * 0.15}px)`;
        if (blob1Ref.current) blob1Ref.current.style.transform = `translateY(${y * 0.25}px) translateX(${y * 0.1}px)`;
        if (blob2Ref.current) blob2Ref.current.style.transform = `translateY(${y * -0.2}px) translateX(${y * -0.05}px)`;
      });
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (raf) window.cancelAnimationFrame(raf);
    };
  }, [prefersReducedMotion]);

  useEffect(() => {
    if (!testimonialsApi) return;

    const onSelect = () => {
      setTestimonialIndex(testimonialsApi.selectedScrollSnap());
    };

    setTestimonialSnaps(testimonialsApi.scrollSnapList());
    onSelect();

    testimonialsApi.on("select", onSelect);
    testimonialsApi.on("reInit", () => {
      setTestimonialSnaps(testimonialsApi.scrollSnapList());
      onSelect();
    });

    return () => {
      testimonialsApi.off("select", onSelect);
    };
  }, [testimonialsApi]);

  // Gentle autoplay (won't block interaction)
  useEffect(() => {
    if (!testimonialsApi) return;
    if (prefersReducedMotion) return;

    const interval = setInterval(() => {
      if (testimonialsApi.canScrollNext()) testimonialsApi.scrollNext();
      else testimonialsApi.scrollTo(0);
    }, 5500);

    return () => clearInterval(interval);
  }, [testimonialsApi, prefersReducedMotion]);

  // Link type configurations
  const getLinkConfig = (linkType: string) => {
    const configs: Record<string, {label: {es: string, en: string}, placeholder: string, examples: string[], pattern: RegExp}> = {
      profile: {
        label: { es: 'Usuario o enlace de perfil', en: 'Username or profile link' },
        placeholder: '@usuario o instagram.com/usuario',
        examples: ['@username', 'https://www.instagram.com/username/'],
        pattern: /^(@[\w.]+|https?:\/\/(www\.)?instagram\.com\/[\w.]+\/?(\?.*)?$)/i
      },
      post: {
        label: { es: 'Enlace de la publicación', en: 'Post link' },
        placeholder: 'instagram.com/p/...',
        examples: ['https://www.instagram.com/p/ABC123/', 'https://instagram.com/p/ABC123'],
        pattern: /^https?:\/\/(www\.)?instagram\.com\/p\/[\w-]+\/?(\?.*)?$/i
      },
      reel: {
        label: { es: 'Enlace del Reel', en: 'Reel link' },
        placeholder: 'instagram.com/reel/...',
        examples: ['https://www.instagram.com/reel/ABC123/', 'https://instagram.com/reels/ABC123/'],
        pattern: /^https?:\/\/(www\.)?instagram\.com\/(reel|reels)\/[\w-]+\/?(\?.*)?$/i
      },
      story: {
        label: { es: 'Enlace de la historia o perfil', en: 'Story link or profile' },
        placeholder: 'instagram.com/stories/usuario/...',
        examples: ['https://www.instagram.com/stories/username/123456/', '@username'],
        pattern: /^(@[\w.]+|https?:\/\/(www\.)?instagram\.com\/(stories\/[\w.]+\/\d+\/?|[\w.]+\/?))(\?.*)?$/i
      }
    };
    return configs[linkType] || configs.profile;
  };

  const validateLink = (value: string, linkType: string): boolean => {
    if (!value.trim()) return false;
    const config = getLinkConfig(linkType);
    return config.pattern.test(value.trim());
  };

  const handleSelectTier = (
    serviceTitle: string,
    amount: number,
    price: number,
    linkType: string,
  ) => {
    try {
      if (!serviceTitle || amount <= 0 || price <= 0) {
        toast.error(
          language === "es"
            ? "Error al seleccionar el servicio"
            : "Error selecting service",
        );
        return;
      }

      // Only select here (visual active state). The user will continue with the main CTA.
      setSelectedTier({ serviceTitle, amount, price, linkType });
    } catch (error) {
      console.error("Error selecting tier:", error);
      toast.error(
        language === "es"
          ? "Ocurrió un error. Intenta de nuevo."
          : "An error occurred. Try again.",
      );
    }
  };

  const handleOpenLinkModal = () => {
    if (!selectedTier) {
      toast.error(
        language === "es"
          ? "Selecciona un paquete primero"
          : "Select a package first",
      );
      return;
    }

    setShowUsernameModal(true);
    setLinkError("");
    setInstagramLink("");
  };

  const handleContinueToTelegram = () => {
    try {
      if (!selectedTier) {
        toast.error(language === 'es' ? 'No hay servicio seleccionado' : 'No service selected');
        return;
      }
      
      const trimmedLink = instagramLink.trim();
      
      if (!trimmedLink) {
        setLinkError(language === 'es' ? 'Por favor ingresa un enlace' : 'Please enter a link');
        return;
      }
      
      if (trimmedLink.length > 500) {
        setLinkError(language === 'es' ? 'El enlace es demasiado largo' : 'Link is too long');
        return;
      }
      
      if (!validateLink(trimmedLink, selectedTier.linkType)) {
        const config = getLinkConfig(selectedTier.linkType);
        setLinkError(language === 'es' 
          ? `Formato inválido. Ejemplo: ${config.examples[0]}` 
          : `Invalid format. Example: ${config.examples[0]}`);
        return;
      }
      
      const linkLabel = selectedTier.linkType === 'profile' 
        ? (language === 'es' ? 'Perfil de Instagram' : 'Instagram Profile')
        : selectedTier.linkType === 'post'
        ? (language === 'es' ? 'Link de la publicación' : 'Post link')
        : selectedTier.linkType === 'reel'
        ? (language === 'es' ? 'Link del Reel' : 'Reel link')
        : (language === 'es' ? 'Link de la historia' : 'Story link');
      
      const message = language === 'es' 
        ? `Hola! Quiero comprar ${selectedTier.amount} ${selectedTier.serviceTitle} por $${selectedTier.price} USDT (Binance).

${linkLabel}: ${trimmedLink}

Necesito tu ID/QR de pago de Binance, luego envío el comprobante.`
        : `Hi! I want to buy ${selectedTier.amount} ${selectedTier.serviceTitle} for $${selectedTier.price} USDT (Binance).

${linkLabel}: ${trimmedLink}

I need your Binance payment ID/QR, then I'll send the receipt.`;
      
      const telegramUrl = `https://t.me/Rosalia171876?text=${encodeURIComponent(message)}`;
      const newWindow = window.open(telegramUrl, "_blank");
      
      if (!newWindow) {
        toast.error(language === 'es' 
          ? 'No se pudo abrir Telegram. Revisa tu bloqueador de popups.' 
          : 'Could not open Telegram. Check your popup blocker.');
        return;
      }
      
      toast.success(language === 'es' ? '¡Redirigiendo a Telegram!' : 'Redirecting to Telegram!');
      setShowUsernameModal(false);
      setInstagramLink("");
      setSelectedTier(null);
      setLinkError("");
    } catch (error) {
      console.error('Error continuing to Telegram:', error);
      toast.error(language === 'es' ? 'Ocurrió un error. Intenta de nuevo.' : 'An error occurred. Try again.');
    }
  };

  const formatAmount = (amount: number) => {
    if (amount >= 1000) return `${(amount / 1000).toFixed(amount % 1000 === 0 ? 0 : 1)}K`;
    return amount.toString();
  };

  const features = [
    { icon: Zap, title: t('featureDeliveryMinutes'), desc: t('featureSupport247') },
    { icon: Shield, title: t('lifetimeGuarantee'), desc: t('benefitUpdatesDesc') },
    { icon: CheckCircle2, title: t('benefitDirectSupport'), desc: t('featureBinancePayment') },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section with Parallax */}
      <section className="relative py-16 md:py-24 overflow-hidden">
        {/* Parallax Background Layers */}
         <div 
           ref={bgLayer1Ref}
           className="absolute inset-0 bg-gradient-to-br from-primary/15 via-transparent to-accent/15"
         />
         <div 
           ref={bgLayer2Ref}
           className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,_var(--tw-gradient-stops))] from-primary/10 via-transparent to-transparent"
         />
         <div 
           ref={bgLayer3Ref}
           className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_right,_var(--tw-gradient-stops))] from-secondary/10 via-transparent to-transparent"
         />
         {/* Floating decorative elements */}
         <div 
           ref={blob1Ref}
           className="absolute top-20 left-10 w-72 h-72 bg-primary/5 rounded-full blur-3xl"
         />
         <div 
           ref={blob2Ref}
           className="absolute bottom-10 right-10 w-96 h-96 bg-secondary/5 rounded-full blur-3xl"
         />
        
        <div className="container mx-auto px-4 relative z-10">
          <SectionPanel className="mx-auto max-w-6xl">
            <ScrollReveal className="text-center max-w-3xl mx-auto mb-12">
              <span className="inline-block px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
                {t('bestPricesBadge')}
              </span>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6 text-foreground">
                {t('instagramServicesTitle')}
              </h1>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                {t("servicesSubtitle")}
              </p>
            </ScrollReveal>

             {/* Features Grid */}
             <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 md:gap-6 max-w-4xl mx-auto">
               {features.map((feature, index) => (
                 <ScrollReveal
                   key={index}
                   delay={index * 100}
                   className="flex flex-col items-center text-center p-4 md:p-6 rounded-2xl bg-card/50 backdrop-blur border border-border/50 shadow-lg shadow-primary/5 hover:shadow-xl hover:shadow-primary/10 transition-all duration-300"
                 >
                   <div className="w-12 h-12 md:w-14 md:h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-3">
                     <feature.icon className="w-6 h-6 md:w-7 md:h-7 text-primary" />
                   </div>
                   <h3 className="font-semibold text-sm md:text-base mb-1">{feature.title}</h3>
                   <p className="text-xs md:text-sm text-muted-foreground">{feature.desc}</p>
                 </ScrollReveal>
               ))}
             </div>
          </SectionPanel>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-12 md:py-16">
        <div className="container mx-auto px-4">
          <SectionPanel className="mx-auto max-w-6xl">
            <ScrollReveal>
              <h2 className="text-2xl md:text-3xl font-bold text-center mb-6">
                <span className="text-foreground">{t('chooseServiceTitle')}</span>
              </h2>
            </ScrollReveal>

          {/* Filter Pills */}
          <ScrollReveal delay={100}>
            <div className="flex flex-wrap items-center justify-center gap-2 mb-8 md:mb-10">
              {[
                { id: "all", label: t('filterAll') },
                { id: "followers", label: t('followers') },
                { id: "likes", label: t('likes') },
                { id: "views", label: t('filterViews') },
                { id: "comments", label: t('comments') },
              ].map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setFilterCategory(cat.id)}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary/20 ${
                    filterCategory === cat.id
                      ? "bg-primary text-primary-foreground shadow-md shadow-primary/20"
                      : "bg-muted text-muted-foreground hover:bg-accent hover:text-accent-foreground"
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>
          </ScrollReveal>
          
          {isLoading ? (
            <ServiceGridSkeleton count={10} />
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3 md:gap-4 max-w-6xl mx-auto">
              {servicesList
                .filter((service) => {
                  if (filterCategory === "all") return true;
                  if (filterCategory === "followers") return service.id === "followers";
                  if (filterCategory === "likes") return service.id === "likes" || service.id === "storyLikes";
                  if (filterCategory === "views")
                    return service.id === "storyViews" || service.id === "reelViews" || service.id === "liveViews";
                  if (filterCategory === "comments") return service.id === "comments";
                  return true;
                })
                .map((service, index) => {
                const Icon = service.icon;

                const badgeVariant =
                  service.badge === "bestSeller"
                    ? "default"
                    : service.badge === "premium"
                      ? "secondary"
                      : "outline";

                const badgeClassName =
                  service.badge === "popular"
                    ? "border-primary/20 text-primary"
                    : service.badge === "premium"
                      ? "border-border/60"
                      : "";

                return (
                  <Card
                    key={service.id}
                    className="group cursor-pointer overflow-hidden border border-border/60 bg-card shadow-sm hover:shadow-lg hover:shadow-primary/10 transition-all duration-300 hover:-translate-y-1 focus-within:ring-2 focus-within:ring-primary/20"
                    style={{ animationDelay: `${index * 35}ms` }}
                    onClick={() => setSelectedService(service)}
                  >
                    <CardContent className="p-0">
                      <div className="p-4 md:p-6 text-center relative">
                        {service.badge && (
                          <Badge
                            variant={badgeVariant as any}
                            className={`absolute top-3 right-3 text-[10px] md:text-xs font-semibold px-2 py-0.5 ${badgeClassName}`}
                          >
                            {t(service.badge)}
                          </Badge>
                        )}

                        <div className="mx-auto w-12 h-12 md:w-16 md:h-16 rounded-2xl bg-primary/10 flex items-center justify-center mb-3 md:mb-4 shadow-sm group-hover:shadow-md group-hover:bg-primary/15 transition-all duration-300">
                          <Icon className="w-6 h-6 md:w-8 md:h-8 text-primary" />
                        </div>

                        <h3 className="font-bold text-sm md:text-base mb-1 tracking-tight">
                          {t(service.titleKey)}
                        </h3>
                        <p className="text-[10px] md:text-xs text-muted-foreground mb-3 md:mb-4 line-clamp-2">
                          {t(service.descKey)}
                        </p>

                            <div className="flex items-center justify-center">
                              <Badge variant="outline" className="text-xs md:text-sm font-medium">
                                {t('fromPrice')} ${service.prices[0].price}
                              </Badge>
                            </div>
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
            )}
          </SectionPanel>
        </div>
      </section>

      {/* Premium Pricing Modal */}
      <Dialog
        open={!!selectedService}
        onOpenChange={(open) => {
          if (!open) {
            setSelectedService(null);
            setSelectedTier(null);
            setShowUsernameModal(false);
            setInstagramLink("");
            setLinkError("");
          }
        }}
      >
        <DialogContent className="w-[calc(100vw-2rem)] max-w-lg p-0 overflow-hidden border border-border/50 bg-card/95 backdrop-blur-xl">
          {selectedService && (
            <div className="flex max-h-[85vh] flex-col">
              {/* Header */}
              <div className="relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-primary to-primary/80" />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/40 to-transparent" />

                <div className="relative p-5 sm:p-6 text-primary-foreground">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-center gap-4 min-w-0">
                      <div className="h-12 w-12 sm:h-14 sm:w-14 rounded-2xl bg-primary-foreground/10 border border-primary-foreground/15 flex items-center justify-center shrink-0">
                        <selectedService.icon className="h-6 w-6 sm:h-7 sm:w-7" />
                      </div>
                      <div className="min-w-0">
                        <h2 className="text-xl sm:text-2xl font-bold tracking-tight leading-tight truncate">
                          {t(selectedService.titleKey)}
                        </h2>
                        <p className="text-xs sm:text-sm text-primary-foreground/80 mt-1 line-clamp-2">
                          {t(selectedService.descKey)}
                        </p>
                      </div>
                    </div>

                  </div>
                </div>
              </div>

              {/* Benefits */}
              <div className="px-5 sm:px-6 py-4 bg-muted/30 border-b border-border/50">
                <div className="grid grid-cols-3 gap-2 sm:gap-3 text-center">
                  {features.map((feature, idx) => (
                    <div key={idx} className="flex flex-col items-center gap-2">
                      <div className="w-9 h-9 rounded-xl bg-primary/10 flex items-center justify-center">
                        <feature.icon className="w-4 h-4 text-primary" />
                      </div>
                      <p className="text-[11px] sm:text-xs font-medium text-foreground leading-tight">
                        <span className="hidden sm:inline">{feature.title}</span>
                        <span className="sm:hidden">{feature.title.split(" ")[0]}</span>
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Pricing Options */}
              <div className="flex-1 overflow-y-auto bg-background/40">
                <div className="px-5 sm:px-6 pt-4 pb-20">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {selectedService.prices.map((tier) => {
                      const isSelected = selectedTier?.amount === tier.amount;

                      return (
                        <button
                          key={tier.amount}
                          type="button"
                          className={
                            "group relative w-full rounded-2xl border bg-card p-4 text-left transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-primary/30 " +
                            (isSelected
                              ? "border-primary/40 shadow-sm shadow-primary/10"
                              : "border-border/60 hover:border-primary/25 hover:shadow-sm")
                          }
                          onClick={() =>
                            handleSelectTier(
                              t(selectedService.titleKey),
                              tier.amount,
                              tier.price,
                              selectedService.linkType,
                            )
                          }
                          aria-pressed={isSelected}
                          aria-label={`${tier.amount} ${t(selectedService.titleKey)} por $${tier.price} USDT`}
                        >
                          <div className="flex items-start justify-between gap-3">
                            <div className="min-w-0">
                              <p className="text-sm font-semibold truncate">
                                {tier.amount.toLocaleString()} {t(selectedService.titleKey)}
                              </p>
                              <p className="mt-1 text-xs text-muted-foreground truncate">
                                {language === "es"
                                  ? "Pago por Binance (USDT)"
                                  : "Pay via Binance (USDT)"}
                              </p>
                            </div>

                            <div className="flex items-center gap-2">
                              <div className="text-right">
                                <p className="text-2xl font-black text-primary leading-none">
                                  ${tier.price}
                                </p>
                                <p className="mt-1 text-[11px] font-medium text-muted-foreground">
                                  USDT
                                </p>
                              </div>

                              <div
                                className={
                                  "mt-0.5 flex h-6 w-6 items-center justify-center rounded-full border transition-colors " +
                                  (isSelected
                                    ? "bg-primary text-primary-foreground border-primary"
                                    : "bg-background/60 text-muted-foreground border-border")
                                }
                              >
                                <CheckCircle2 className="h-4 w-4" />
                              </div>
                            </div>
                          </div>

                          <div className="mt-3 flex items-center justify-between">
                            <div className="flex items-center gap-2">
                              <div className="h-9 w-9 rounded-xl bg-muted flex items-center justify-center border border-border/60">
                                <span className="text-xs font-bold text-foreground">
                                  {formatAmount(tier.amount)}
                                </span>
                              </div>
                              <p className="text-xs text-muted-foreground">
                                {language === "es"
                                  ? "Entrega rápida"
                                  : "Fast delivery"}
                              </p>
                            </div>

                            {isSelected && (
                              <span className="text-xs font-semibold text-primary">
                                {language === "es" ? "Seleccionado" : "Selected"}
                              </span>
                            )}
                          </div>
                        </button>
                      );
                    })}
                  </div>

                  <p className="mt-5 text-xs text-muted-foreground text-center">
                    {language === "es"
                      ? "Elige un paquete y pulsa Continuar."
                      : "Choose a package and tap Continue."}
                  </p>
                </div>

                {/* Fixed main CTA */}
                <div className="sticky bottom-0 border-t border-border/50 bg-card/95 backdrop-blur supports-[backdrop-filter]:bg-card/80">
                  <div className="px-5 sm:px-6 py-4">
                    <Button
                      className="w-full h-12"
                      onClick={handleOpenLinkModal}
                      disabled={!selectedTier}
                    >
                      {language === "es" ? "Continuar" : "Continue"}
                      <ChevronRight className="ml-2 h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </div>

            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* Instagram Link Modal - Enhanced */}
      <Dialog open={showUsernameModal} onOpenChange={(open) => {
        if (!open) {
          setShowUsernameModal(false);
          setInstagramLink("");
          setLinkError("");
        }
      }}>
        <DialogContent className="sm:max-w-md border-border/50 bg-card/95 backdrop-blur-xl">
          <DialogHeader className="space-y-3">
            <div className="mx-auto w-14 h-14 rounded-2xl bg-gradient-to-br from-primary to-primary/70 flex items-center justify-center shadow-lg shadow-primary/20">
              <Instagram className="w-7 h-7 text-primary-foreground" />
            </div>
            <DialogTitle className="text-center text-xl font-bold">
              {language === 'es' ? 'Ingresa el enlace de Instagram' : 'Enter Instagram link'}
            </DialogTitle>
            {selectedTier && (
              <p className="text-center text-sm text-muted-foreground">
                {getLinkConfig(selectedTier.linkType).label[language]}
              </p>
            )}
          </DialogHeader>
          
          {selectedTier && (
            <div className="space-y-5 py-2">
              {/* Selected tier info - Enhanced */}
              <div className="bg-gradient-to-r from-primary/10 to-accent/10 border border-primary/20 rounded-xl p-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-primary/20 flex items-center justify-center">
                      <CheckCircle2 className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <p className="font-semibold text-sm">{selectedTier.serviceTitle}</p>
                      <p className="text-xs text-muted-foreground">{selectedTier.amount.toLocaleString()} unidades</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-2xl font-bold text-primary">${selectedTier.price}</p>
                    <p className="text-xs text-muted-foreground">USD</p>
                  </div>
                </div>
              </div>
              
              {/* Link input - Enhanced */}
              <div className="space-y-2">
                <label className="flex items-center gap-2 text-sm font-medium">
                  <LinkIcon className="w-4 h-4 text-muted-foreground" />
                  {getLinkConfig(selectedTier.linkType).label[language]}
                </label>
                <div className="relative">
                  <Input
                    placeholder={getLinkConfig(selectedTier.linkType).placeholder}
                    value={instagramLink}
                    onChange={(e) => {
                      const value = e.target.value.slice(0, 500); // Limit length
                      setInstagramLink(value);
                      setLinkError("");
                    }}
                    className={`text-base pr-10 ${linkError ? 'border-destructive focus-visible:ring-destructive' : 'focus-visible:ring-primary'}`}
                    maxLength={500}
                  />
                  {instagramLink && !linkError && validateLink(instagramLink, selectedTier.linkType) && (
                    <CheckCircle2 className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-emerald-500" />
                  )}
                  {linkError && (
                    <AlertCircle className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-destructive" />
                  )}
                </div>
                {linkError && (
                  <div className="flex items-start gap-2 p-3 rounded-lg bg-destructive/10 border border-destructive/20">
                    <AlertCircle className="w-4 h-4 text-destructive mt-0.5 flex-shrink-0" />
                    <p className="text-sm text-destructive">{linkError}</p>
                  </div>
                )}
              </div>
              
              {/* Examples - Enhanced */}
              <div className="bg-muted/50 rounded-xl p-4 border border-border/50">
                <p className="text-sm font-medium mb-3 flex items-center gap-2">
                  <span className="w-5 h-5 rounded-full bg-primary/20 flex items-center justify-center text-xs text-primary">?</span>
                  {language === 'es' ? 'Ejemplos válidos:' : 'Valid examples:'}
                </p>
                <ul className="text-sm text-muted-foreground space-y-2">
                  {getLinkConfig(selectedTier.linkType).examples.map((example, i) => (
                    <li key={i} className="flex items-center gap-2 font-mono text-xs bg-background/50 px-3 py-2 rounded-lg border border-border/50">
                      <CheckCircle2 className="w-3 h-3 text-emerald-500 flex-shrink-0" />
                      <span className="truncate">{example}</span>
                    </li>
                  ))}
                </ul>
              </div>
              
              {/* Buttons - Enhanced */}
              <div className="flex gap-3 pt-2">
                <Button 
                  variant="outline" 
                  className="flex-1 h-12"
                  onClick={() => {
                    setShowUsernameModal(false);
                    setInstagramLink("");
                    setSelectedTier(null);
                    setLinkError("");
                  }}
                >
                  {language === 'es' ? 'Volver' : 'Back'}
                </Button>
                <Button 
                  className="flex-1 h-12 bg-gradient-to-r from-primary to-primary/80 hover:from-primary/90 hover:to-primary/70 text-primary-foreground shadow-lg shadow-primary/20 hover:shadow-xl hover:shadow-primary/30 transition-all duration-300"
                  onClick={handleContinueToTelegram}
                  disabled={!instagramLink.trim()}
                >
                  <Send className="w-4 h-4 mr-2" />
                  {language === 'es' ? 'Continuar' : 'Continue'}
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
      {/* Testimonials Section */}
      <section className="py-16 md:py-24 bg-gradient-to-b from-muted/30 via-background to-muted/30 relative overflow-hidden">
        {/* Background decorations */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-primary/5 via-transparent to-transparent" />
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-border to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-border to-transparent" />

        <div className="container mx-auto px-4 relative z-10">
          <SectionPanel className="mx-auto max-w-6xl">
            <ScrollReveal className="text-center mb-12 md:mb-16">
              <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium mb-4 shadow-lg shadow-primary/5">
                <Star className="w-4 h-4 fill-primary" />
                {language === "es" ? "Testimonios Reales" : "Real Testimonials"}
              </span>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">{t("testimonialsTitle")}</h2>
              <p className="text-muted-foreground text-base md:text-lg max-w-xl mx-auto">
                {language === "es"
                  ? "+500 clientes satisfechos en toda Latinoamérica"
                  : "+500 satisfied customers across Latin America"}
              </p>
            </ScrollReveal>

            <div className="relative max-w-6xl mx-auto">
              <Carousel setApi={setTestimonialsApi} opts={{ align: "start", loop: true }} className="w-full">
                <CarouselContent className="-ml-4">
                  {testimonialsList.map((testimonial, index) => {
                    const initials = testimonial.name
                      .split(" ")
                      .slice(0, 2)
                      .map((p) => p[0])
                      .join("")
                      .toUpperCase();

                    return (
                      <CarouselItem key={index} className="pl-4 basis-full sm:basis-1/2 lg:basis-1/3">
                        <Card className="h-full border border-border/60 bg-card shadow-sm hover:shadow-lg hover:shadow-primary/10 transition-all duration-300 hover:-translate-y-1">
                          <CardContent className="p-5 md:p-6 flex flex-col h-full">
                            <div className="flex items-start justify-between gap-4">
                              <div className="flex gap-1">
                                {Array.from({ length: 5 }).map((_, i) => (
                                  <Star key={i} className="w-4 h-4 text-primary fill-primary" />
                                ))}
                              </div>
                              <span className="text-lg leading-none">{testimonial.country}</span>
                            </div>

                            <div className="mt-4 flex-1">
                              <Quote className="h-5 w-5 text-primary/60" />
                              <p className="mt-3 text-sm md:text-base text-muted-foreground leading-relaxed line-clamp-4">
                                {testimonial.text}
                              </p>
                            </div>

                            <div className="mt-6 flex items-center justify-between pt-4 border-t border-border/50">
                              <div className="flex items-center gap-3 min-w-0">
                                <Avatar className="h-10 w-10 border border-border">
                                  <AvatarImage
                                    src={testimonial.avatar}
                                    alt={`Foto de ${testimonial.name}`}
                                    width={40}
                                    height={40}
                                    loading="lazy"
                                    decoding="async"
                                  />
                                  <AvatarFallback className="text-xs font-semibold">{initials}</AvatarFallback>
                                </Avatar>
                                <div className="min-w-0">
                                  <p className="text-sm font-semibold truncate">{testimonial.name}</p>
                                </div>
                              </div>

                              <span className="text-xs font-semibold text-primary bg-primary/10 px-3 py-1.5 rounded-full border border-primary/20">
                                +{testimonial.followers}
                              </span>
                            </div>
                          </CardContent>
                        </Card>
                      </CarouselItem>
                    );
                  })}
                </CarouselContent>

                {/* Mobile controls (no overlap with cards) */}
                <div className="sm:hidden mt-4 flex items-center justify-between gap-3">
                  <CarouselPrevious className="static left-auto right-auto top-auto translate-x-0 translate-y-0 rotate-0 transform-none h-10 w-10 rounded-full bg-card/95 backdrop-blur border border-border shadow-md" />
                  <div className="flex-1" />
                  <CarouselNext className="static left-auto right-auto top-auto translate-x-0 translate-y-0 rotate-0 transform-none h-10 w-10 rounded-full bg-card/95 backdrop-blur border border-border shadow-md" />
                </div>

                {/* Desktop/tablet arrows (avoid overlapping on very small screens) */}
                <CarouselPrevious className="hidden sm:inline-flex left-2 md:-left-10 top-1/2 -translate-y-1/2 h-11 w-11 rounded-full bg-card/95 backdrop-blur border border-border shadow-md hover:shadow-lg" />
                <CarouselNext className="hidden sm:inline-flex right-2 md:-right-10 top-1/2 -translate-y-1/2 h-11 w-11 rounded-full bg-card/95 backdrop-blur border border-border shadow-md hover:shadow-lg" />
              </Carousel>

              {/* Progress dots */}
              <div className="flex justify-center gap-2 mt-6 sm:mt-8">
                {testimonialSnaps.map((_, i) => (
                  <button
                    key={i}
                    className={`h-2.5 rounded-full transition-all duration-300 ${
                      testimonialIndex === i
                        ? "bg-primary w-8 shadow-sm shadow-primary/30"
                        : "bg-muted-foreground/20 w-2.5 hover:bg-muted-foreground/40"
                    }`}
                    onClick={() => testimonialsApi?.scrollTo(i)}
                    aria-label={`Go to slide ${i + 1}`}
                  />
                ))}
              </div>
            </div>
          </SectionPanel>
        </div>
      </section>
    </div>
  );
};

export default Services;
