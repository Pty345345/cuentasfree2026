import { useLanguage } from "@/contexts/LanguageContext";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { SectionPanel } from "@/components/SectionPanel";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/config/site";
import { Shield, Scale, Mail, Lock, AlertTriangle, BadgeCheck } from "lucide-react";

const Rights = () => {
  const { language, t } = useLanguage();
  const isEs = language === "es";

  return (
    <main className="min-h-[70vh] bg-background">
      <section className="relative overflow-hidden">
        {/* Background decorations (theme tokens only) */}
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute -top-24 left-1/2 h-72 w-72 -translate-x-1/2 rounded-full bg-primary/10 blur-3xl" />
          <div className="absolute -bottom-24 right-8 h-72 w-72 rounded-full bg-accent/10 blur-3xl" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-primary/10 via-transparent to-transparent" />
        </div>

        <div className="container mx-auto px-4 py-12 md:py-16 relative">
          <SectionPanel className="mx-auto max-w-6xl" contentClassName="p-6 sm:p-8 md:p-10">
            <header className="max-w-2xl mx-auto text-center animate-fade-in">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium">
                <Scale className="h-4 w-4" />
                <span>{isEs ? "Aviso legal" : "Legal notice"}</span>
              </div>

              <h1 className="mt-4 text-3xl md:text-4xl font-bold text-foreground">{t("rightsTitle")}</h1>
              <p className="mt-3 text-muted-foreground">
                {isEs
                  ? "Derechos de autor, privacidad y compromiso con la seguridad de los usuarios."
                  : "Copyright, privacy, and our commitment to user safety."}
              </p>

              <div className="mt-6 flex flex-col sm:flex-row items-center justify-center gap-3">
                <Button asChild className="w-full sm:w-auto font-semibold" variant="outline">
                  <a href={siteConfig.telegram.chat} target="_blank" rel="noopener noreferrer">
                    {isEs ? "Contactar por Telegram" : "Contact via Telegram"}
                  </a>
                </Button>
                <div className="inline-flex items-center gap-2 text-xs text-muted-foreground">
                  <BadgeCheck className="h-4 w-4 text-primary" aria-hidden="true" />
                  <span>{isEs ? "Transparencia y buenas prácticas" : "Transparency & best practices"}</span>
                </div>
              </div>
            </header>

            <div className="max-w-3xl mx-auto mt-10 grid gap-4 md:gap-5">
              <Card className="animate-enter hover-scale border border-border/60 bg-card/95 backdrop-blur">
                <CardHeader className="pb-3">
                  <CardTitle className="text-base md:text-lg flex items-center gap-2">
                    <Shield className="h-4 w-4 text-primary" />
                    {isEs ? "Derechos de autor" : "Copyright"}
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4 text-sm md:text-base text-muted-foreground">
                  <p>
                    {isEs
                      ? "Todo el contenido de este sitio (textos, diseños, imágenes y recursos) pertenece a Cuentas Free o a sus respectivos propietarios y está protegido por las leyes aplicables."
                      : "All content on this site (text, design, images, and assets) belongs to Cuentas Free or their respective owners and is protected by applicable laws."}
                  </p>
                  <p>
                    {isEs
                      ? "Queda prohibida la reproducción, distribución o modificación total o parcial sin autorización previa."
                      : "Reproduction, distribution, or modification in whole or in part is prohibited without prior authorization."}
                  </p>
                </CardContent>
              </Card>

              <Card className="animate-enter hover-scale [animation-delay:80ms] border border-border/60 bg-card/95 backdrop-blur">
                <CardHeader className="pb-3">
                  <CardTitle className="text-base md:text-lg flex items-center gap-2">
                    <Lock className="h-4 w-4 text-primary" />
                    {isEs ? "Privacidad y seguridad" : "Privacy & security"}
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4 text-sm md:text-base text-muted-foreground">
                  <p>
                    {isEs
                      ? "Respetamos la privacidad de todos los usuarios. No vendemos ni compartimos información personal con terceros."
                      : "We respect every user’s privacy. We do not sell or share personal information with third parties."}
                  </p>

                  <Separator />

                  <div className="space-y-2">
                    <p className="font-medium text-foreground">{isEs ? "Lo que NO hacemos" : "What we do NOT do"}</p>
                    <ul className="list-disc pl-5 space-y-2">
                      <li>
                        {isEs
                          ? "No publicamos ni revelamos información privada de los usuarios."
                          : "We do not publish or disclose users’ private information."}
                      </li>
                      <li>
                        {isEs
                          ? "No usamos tus datos para fines de spam o publicidad invasiva."
                          : "We do not use your data for spam or invasive advertising."}
                      </li>
                      <li>
                        {isEs
                          ? "No solicitamos contraseñas por chat ni por Telegram."
                          : "We never ask for passwords via chat or Telegram."}
                      </li>
                    </ul>
                  </div>

                  <div className="space-y-2">
                    <p className="font-medium text-foreground">{isEs ? "Sobre IPs y datos técnicos" : "About IPs and technical data"}</p>
                    <p>
                      {isEs
                        ? "No utilizamos la IP de los usuarios para identificarte personalmente. Si se llegaran a registrar datos técnicos mínimos (por ejemplo, por seguridad o funcionamiento del hosting), se usan únicamente para proteger el sitio y prevenir abuso."
                        : "We do not use users’ IP addresses to personally identify you. If minimal technical data is logged (for security or hosting operation), it is used only to protect the site and prevent abuse."}
                    </p>
                  </div>
                </CardContent>
              </Card>

              <Card className="animate-enter hover-scale [animation-delay:160ms] border border-border/60 bg-card/95 backdrop-blur">
                <CardHeader className="pb-3">
                  <CardTitle className="text-base md:text-lg flex items-center gap-2">
                    <AlertTriangle className="h-4 w-4 text-primary" />
                    {isEs ? "Uso y responsabilidad" : "Use & liability"}
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3 text-sm md:text-base text-muted-foreground">
                  <p>
                    {isEs
                      ? "La información mostrada tiene fines informativos. El uso indebido de servicios o enlaces externos es responsabilidad del usuario."
                      : "Information is provided for informational purposes. Misuse of services or external links is the user’s responsibility."}
                  </p>
                  <p>
                    {isEs
                      ? "Las marcas y nombres de terceros pertenecen a sus respectivos dueños."
                      : "Third-party marks and names belong to their respective owners."}
                  </p>
                </CardContent>
              </Card>

              <Card className="animate-enter hover-scale [animation-delay:240ms] border border-border/60 bg-card/95 backdrop-blur">
                <CardHeader className="pb-3">
                  <CardTitle className="text-base md:text-lg flex items-center gap-2">
                    <Mail className="h-4 w-4 text-primary" />
                    {isEs ? "Contacto" : "Contact"}
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4 text-sm md:text-base text-muted-foreground">
                  <p>
                    {isEs
                      ? "Si necesitas permiso, quieres reportar un uso indebido o tienes dudas sobre privacidad, contáctanos por Telegram."
                      : "If you need permission, want to report misuse, or have privacy questions, contact us on Telegram."}
                  </p>
                </CardContent>
              </Card>
            </div>
          </SectionPanel>
        </div>
      </section>
    </main>
  );
};

export default Rights;

