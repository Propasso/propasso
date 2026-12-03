import { useState } from "react";
import SEO from "@/components/SEO";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { motion } from "framer-motion";
import { supabase } from "@/integrations/supabase/client";
import PageLayout from "@/components/PageLayout";
import PageBreadcrumb from "@/components/PageBreadcrumb";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import ConsentCheckboxes from "@/components/ConsentCheckboxes";
import { pushEvent } from "@/lib/tracking";
import {
  ChevronRight,
  Phone,
  Mail,
  MapPin,
  CheckCircle2,
  ArrowRight,
  ArrowDown,
  ArrowUp,
  MessageCircle,
} from "lucide-react";
import karelImg from "@/assets/images/karel-portret-2026.jpg";
import HubSpotMeetingsEmbed from "@/components/HubSpotMeetingsEmbed";
import { Link } from "react-router-dom";
import { SESSIE_LABEL } from "@/constants/cta";

type FaqPart = string | { text: string; to: string };
type FaqItem = { question: string; answer: FaqPart[] };

const faqItems: FaqItem[] = [
  {
    question: "Wat gebeurt er als je contact opneemt?",
    answer: [
      "Je bericht komt bij mij binnen, niet bij een secretariaat of salesafdeling, en binnen een werkdag hoor je van me. In de kennismaking, die een tot twee uur duurt, wil ik vooral horen hoe het met jou gaat, hoe je het bedrijf draait, waar je trots op bent en waar je mee zit. Het belangrijkste is dat we samen boven water krijgen wat de echte reden is dat je over verkoop nadenkt. Ik vertel je wat ik zie en of ik denk dat ik je verder kan helpen, en daarna beslis jij of er een vervolg komt. Wil je eerst zelf een beeld krijgen, doe dan de ",
      { text: "Verkoopklaarscan", to: "/quickscan" },
      ": die kost je vier minuten.",
    ],
  },
  {
    question: "Voor wie is zo'n gesprek zinvol?",
    answer: [
      "Het levert het meest op als je eigenaar bent van een bedrijf met tien tot honderdvijftig mensen en je de komende drie tot vijf jaar naar een overdracht wilt toewerken, of als er iets speelt waardoor je al hebt besloten dat je over een aantal jaar wilt verkopen. Wil je binnen een half jaar tot een jaar verkopen, dan heb je meer aan een M&A-adviseur die het verkooptraject begeleidt. Wil je daarvoor een paar tips of suggesties, bel me dan gerust een keer.",
    ],
  },
  {
    question: "Moet ik al besloten hebben dat ik ga verkopen?",
    answer: [
      "Nee. De meeste ondernemers met wie ik praat weten het nog niet, en dat hoeft ook niet. Je bedrijf verkoopklaar maken loont ook als je het uiteindelijk houdt, omdat het winstgevender wordt en minder op jou leunt. Waarom dat iets anders is dan verkopen, lees je in ",
      {
        text: "Exit planning is iets anders dan je bedrijf verkopen",
        to: "/kennisbank/exit-planning-is-iets-anders-dan-je-bedrijf-verkopen",
      },
      ".",
    ],
  },
  {
    question: "Blijft alles tussen ons?",
    answer: [
      "Ja. Ik heb als ondernemer zelf mijn aandelen verkocht en weet wat vertrouwelijkheid betekent. Dat geldt voor de kennismaking en voor het hele traject daarna: je mensen betrek ik alleen waar dat nodig is, en altijd in overleg met jou. Ik werk niet met succesfees, zodat mijn oordeel los staat van de vraag of en aan wie je verkoopt.",
    ],
  },
  {
    question: "Werk je samen met de accountant van mijn bedrijf?",
    answer: [
      "Ja, absoluut. Je accountant levert de cijfers aan waar het eerste onderzoek op rust. In het begin moeten we vaak nog een paar dingen doorspreken om het juiste inzicht te krijgen en je bedrijf goed in kaart te brengen. Voor fiscale en financiële vragen blijft je accountant jouw specialist.",
    ],
  },
];

const faqPlainText = (parts: FaqPart[]) => parts.map((p) => (typeof p === "string" ? p : p.text)).join("");

const renderFaqAnswer = (parts: FaqPart[]) =>
  parts.map((p, i) =>
    typeof p === "string" ? (
      <span key={i}>{p}</span>
    ) : (
      <Link key={i} to={p.to} className="text-primary underline-offset-4 hover:underline font-medium">
        {p.text}
      </Link>
    ),
  );

const contactSchema = z.object({
  name: z.string().trim().min(1, "Naam is verplicht").max(100),
  email: z.string().trim().email("Ongeldig e-mailadres").max(255),
  phone: z.string().trim().max(20).optional().or(z.literal("")),
  message: z.string().trim().min(1, "Bericht is verplicht").max(2000),
  privacy: z.literal(true, {
    errorMap: () => ({ message: "Je dient akkoord te gaan met de privacyverklaring" }),
  }),
});

type ContactFormValues = z.infer<typeof contactSchema>;

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.1, duration: 0.5, ease: [0.25, 0.1, 0.25, 1] as const },
  }),
};

const pageDescription =
  "Neem vrijblijvend contact op voor een persoonlijke kennismaking over exit planning, bedrijfsoverdracht en je bedrijf verkoopklaar maken in het MKB.";

const contactSchemas = [
  {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    name: "Contact | Propasso",
    url: "https://propasso.nl/contact",
    description: pageDescription,
    inLanguage: "nl-NL",
    mainEntity: {
      "@type": "Organization",
      "@id": "https://propasso.nl/#organization",
      name: "Propasso",
      url: "https://propasso.nl/",
      email: "info@propasso.nl",
      telephone: "+31 6 1005 7566",
      address: {
        "@type": "PostalAddress",
        streetAddress: "Nieuwe Linie 12",
        postalCode: "5264PJ",
        addressLocality: "Vught",
        addressCountry: "NL",
      },
      sameAs: [
        "https://www.linkedin.com/company/propasso",
        "https://www.google.com/maps?cid=16868413070003178139",
      ],
      areaServed: { "@type": "Country", name: "Nederland" },
      founder: {
        "@type": "Person",
        "@id": "https://propasso.nl/#person-karel-cremers",
        name: "Karel Cremers",
        url: "https://propasso.nl/over-propasso",
        sameAs: ["https://www.linkedin.com/in/karelcremers"],
      },
      identifier: { "@type": "PropertyValue", propertyID: "KvK", value: "58115439" },
    },
  },
  {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://propasso.nl/" },
      { "@type": "ListItem", position: 2, name: "Contact", item: "https://propasso.nl/contact" },
    ],
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqItems.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: faqPlainText(item.answer) },
    })),
  },
];

const directContactItems = [
  {
    icon: Phone,
    label: "Bellen",
    value: "06 1005 7566",
    href: "tel:+31610057566",
    iconColor: "text-primary",
    iconBg: "bg-primary/10",
  },
  {
    icon: MessageCircle,
    label: "WhatsApp",
    value: "06 1005 7566",
    href: "https://wa.me/31610057566?text=Hallo%20Karel%2C%20ik%20heb%20een%20vraag%20over%20exit%20planning.",
    iconColor: "text-green-700",
    iconBg: "bg-green-100",
  },
  {
    icon: Mail,
    label: "E-mail",
    value: "info@propasso.nl",
    href: "mailto:info@propasso.nl",
    iconColor: "text-primary",
    iconBg: "bg-primary/10",
  },
];

const scrollToId = (id: string) => {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
};

const Contact = () => {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const form = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      message: "",
      privacy: undefined as unknown as true,
    },
  });

  const onSubmit = async (data: ContactFormValues) => {
    setIsSubmitting(true);
    try {
      const { error } = await supabase.functions.invoke("send-contact-email", {
        body: {
          name: data.name,
          email: data.email,
          phone: data.phone || undefined,
          message: data.message,
        },
      });

      if (error) throw error;

      setIsSubmitted(true);
      form.reset();
      pushEvent("contact_submit", { event_source: "contact" });
      toast({
        title: "Bericht verzonden",
        description: "Bedankt. Ik neem zo snel mogelijk contact met je op.",
      });
    } catch {
      toast({
        title: "Er ging iets mis",
        description: "Probeer het later opnieuw of mail direct naar info@propasso.nl.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <PageLayout>
      <SEO
        title="Contact voor Exit Planning en bedrijfsoverdracht"
        description={pageDescription}
        canonical="https://propasso.nl/contact"
        ogTitle="Contact | Propasso"
        ogDescription={pageDescription}
        ogType="website"
        jsonLd={contactSchemas}
      />

      <PageBreadcrumb withContainer items={[{ label: "Contact" }]} />

      {/* ── Sectie 1: Hero ── */}
      <section className="py-12 md:py-16 lg:py-12 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] rounded-full bg-accent/5 -translate-y-1/4 translate-x-1/4 blur-3xl pointer-events-none" />

        <div className="section-container relative">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <motion.div initial="hidden" animate="visible" variants={fadeUp} custom={0}>
              <div className="lg:hidden mb-6 flex items-center gap-4">
                <img
                  src={karelImg}
                  alt="Karel Cremers, oprichter Propasso"
                  className="w-[72px] h-[72px] rounded-full object-cover shadow-md ring-2 ring-accent/40 ring-offset-2 ring-offset-background"
                  style={{ objectPosition: "center 25%" }}
                  loading="eager"
                />
                <div>
                  <p className="text-sm font-semibold text-foreground">Je spreekt met Karel</p>
                  <p className="text-xs text-muted-foreground">Reactie binnen een werkdag</p>
                </div>
              </div>
              <p className="eyebrow">Contact</p>
              <h1 className="mt-5 text-4xl md:text-5xl lg:text-[3.5rem] font-bold leading-[1.1] tracking-[-0.02em] text-balance">
                Zullen we praten over je bedrijf en wat je ermee wilt?
              </h1>
              <p className="mt-6 text-lg text-muted-foreground leading-[1.75] max-w-xl">
                Een open gesprek over jouw situatie, zonder verplichtingen. Ik denk graag mee, persoonlijk en
                vrijblijvend.
              </p>
              <div className="mt-8 flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-6">
                <button
                  onClick={() => scrollToId("agenda")}
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-primary px-7 py-4 text-base font-semibold text-primary-foreground hover:bg-teal-medium transition-colors w-full sm:w-auto"
                >
                  Kies een moment in mijn agenda
                  <ArrowDown size={18} />
                </button>
                <button
                  onClick={() => scrollToId("direct-contact")}
                  className="group inline-flex items-center justify-center gap-1.5 text-sm font-semibold text-primary hover:underline underline-offset-4"
                >
                  Of bel, app of mail me direct
                  <ArrowDown className="w-4 h-4 transition-transform group-hover:translate-y-0.5" />
                </button>
              </div>
            </motion.div>

            <motion.div
              initial="hidden"
              animate="visible"
              variants={fadeUp}
              custom={1}
              className="hidden lg:flex lg:justify-end"
            >
              <div className="relative w-full max-w-[400px]">
                <div className="absolute -inset-4 rounded-3xl bg-gradient-to-br from-primary/5 to-accent/10" />
                <div className="absolute -inset-4 rounded-3xl border border-primary/5" />
                <img
                  src={karelImg}
                  alt="Karel Cremers, oprichter Propasso"
                  className="relative rounded-2xl w-full h-[min(500px,60svh)] object-cover shadow-xl"
                  style={{ objectPosition: "center 30%" }}
                  loading="eager"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── Sectie 2: Alle contactopties ── */}
      <section id="agenda" className="py-12 md:py-16 section-neutral-bg scroll-mt-20">
        <div className="section-container">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            variants={fadeUp}
            custom={0}
            className="mb-8"
          >
            <p className="eyebrow">Afspraak maken</p>
            <h2 className="mt-4 text-2xl md:text-3xl font-bold tracking-[-0.01em]">Kies wat bij je past</h2>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-6 lg:gap-8">
            {/* Pad A: Agenda */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-50px" }}
              variants={fadeUp}
              custom={1}
            >
              <div className="bg-background rounded-2xl border border-border/40 p-4 md:p-6 shadow-sm overflow-hidden h-full flex flex-col">
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-8 h-8 rounded-lg bg-accent/20 flex items-center justify-center">
                    <ChevronRight className="w-4 h-4 text-accent-foreground" />
                  </div>
                  <h3 className="text-lg font-medium text-foreground">{SESSIE_LABEL}</h3>
                </div>
                <p className="text-sm text-muted-foreground mb-4 leading-[1.75]">
                  Kies een moment in mijn agenda. Vrijblijvend, 30 minuten, online of op locatie.
                </p>
                <div className="flex-1 flex flex-col">
                  <HubSpotMeetingsEmbed placeholderClassName="flex-1 flex flex-col items-center justify-center" />
                </div>
              </div>
            </motion.div>

            {/* Pad B en C: Direct contact en bericht */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-50px" }}
              variants={fadeUp}
              custom={2}
              className="flex flex-col gap-6"
            >
              {/* Direct contact */}
              <div
                id="direct-contact"
                className="bg-background rounded-2xl border border-border/40 p-5 md:p-6 shadow-sm scroll-mt-28"
              >
                <h3 className="text-lg font-medium text-foreground mb-4">Bel, app of mail</h3>

                <div className="grid sm:grid-cols-3 gap-3">
                  {directContactItems.map((item) => (
                    <a
                      key={item.label}
                      href={item.href}
                      {...(item.label === "WhatsApp" ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                      className="group flex sm:flex-col items-center sm:text-center gap-3 sm:gap-2 p-3 rounded-xl border border-border/40 hover:border-primary/30 hover:shadow-md transition-all duration-300"
                    >
                      <div
                        className={`w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0 transition-transform duration-300 group-hover:scale-105 ${item.iconBg}`}
                      >
                        <item.icon className={`w-[18px] h-[18px] ${item.iconColor}`} />
                      </div>
                      <div className="min-w-0">
                        <span className="block text-[11px] font-semibold uppercase tracking-widest text-muted-foreground">
                          {item.label}
                        </span>
                        <span className="block text-sm sm:text-xs lg:text-sm font-semibold text-foreground group-hover:text-primary transition-colors">
                          {item.value}
                        </span>
                      </div>
                    </a>
                  ))}
                </div>

                <div className="mt-4 flex items-start gap-3 text-sm text-muted-foreground leading-relaxed">
                  <MapPin className="w-4 h-4 text-primary flex-shrink-0 mt-1" />
                  <p>
                    <span className="font-medium text-foreground">Nieuwe Linie 12, 5264 PJ Vught</span>
                    {" · "}
                    <a
                      href="https://www.google.com/maps/search/?api=1&query=Nieuwe+Linie+12+5264+PJ+Vught"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-semibold text-primary hover:underline"
                    >
                      Google Maps
                      <ArrowRight className="w-3 h-3" />
                    </a>
                    <br />
                    Bereikbaar op werkdagen. Ik werk door heel Nederland, bij jou op locatie of online. KvK
                    58115439
                  </p>
                </div>
              </div>

              {/* Bericht */}
              <div
                id="bericht"
                className="bg-background rounded-2xl border border-border/40 p-5 md:p-6 shadow-sm flex-1 scroll-mt-28"
              >
                {isSubmitted ? (
                  <div className="py-8 text-center">
                    <div className="w-14 h-14 rounded-full bg-accent/20 flex items-center justify-center mx-auto mb-5">
                      <CheckCircle2 className="w-7 h-7 text-primary" />
                    </div>
                    <h3 className="text-xl font-medium text-foreground">Dank voor je bericht</h3>
                    <p className="mt-3 text-muted-foreground max-w-md mx-auto">
                      Ik neem zo spoedig mogelijk contact met je op.
                    </p>
                    <Button variant="outline" className="mt-6 rounded-full" onClick={() => setIsSubmitted(false)}>
                      Nieuw bericht sturen
                    </Button>
                  </div>
                ) : (
                  <>
                    <h3 className="text-lg font-medium text-foreground">Liever een bericht sturen?</h3>
                    <p className="mt-1 mb-4 text-sm text-muted-foreground leading-relaxed">
                      Ik reageer persoonlijk, binnen een werkdag. Geen verkooppraatje.
                    </p>
                    <Form {...form}>
                      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                        <div className="grid sm:grid-cols-2 gap-4">
                          <FormField
                            control={form.control}
                            name="name"
                            render={({ field }) => (
                              <FormItem>
                                <FormLabel>Naam *</FormLabel>
                                <FormControl>
                                  <Input placeholder="Je volledige naam" className="h-11 rounded-xl" {...field} />
                                </FormControl>
                                <FormMessage />
                              </FormItem>
                            )}
                          />
                          <FormField
                            control={form.control}
                            name="email"
                            render={({ field }) => (
                              <FormItem>
                                <FormLabel>E-mailadres *</FormLabel>
                                <FormControl>
                                  <Input
                                    type="email"
                                    placeholder="je@email.nl"
                                    className="h-11 rounded-xl"
                                    {...field}
                                  />
                                </FormControl>
                                <FormMessage />
                              </FormItem>
                            )}
                          />
                        </div>
                        <FormField
                          control={form.control}
                          name="phone"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>
                                Telefoon <span className="text-muted-foreground font-normal">(optioneel)</span>
                              </FormLabel>
                              <FormControl>
                                <Input type="tel" placeholder="06 1234 5678" className="h-11 rounded-xl" {...field} />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                        <FormField
                          control={form.control}
                          name="message"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Bericht *</FormLabel>
                              <FormControl>
                                <Textarea
                                  placeholder="Waar kan ik je mee helpen?"
                                  rows={3}
                                  className="rounded-xl resize-none"
                                  {...field}
                                />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />

                        <ConsentCheckboxes
                          privacyChecked={form.watch("privacy") === true}
                          onPrivacyChange={(checked) =>
                            form.setValue("privacy", checked as true, { shouldValidate: true })
                          }
                          privacyError={form.formState.errors.privacy?.message}
                        />

                        <Button
                          type="submit"
                          disabled={isSubmitting}
                          className="rounded-full px-7 py-3 h-auto text-base font-semibold w-full sm:w-auto"
                        >
                          {isSubmitting ? "Bezig met versturen..." : "Verstuur bericht"}
                          <ChevronRight size={18} />
                        </Button>
                      </form>
                    </Form>
                  </>
                )}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── Sectie: Wat je kunt verwachten ── */}
      <section className="py-16 md:py-24 lg:py-36 bg-background">
        <div className="section-container">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            variants={fadeUp}
            custom={0}
            className="mb-12"
          >
            <p className="eyebrow">Goed om te weten</p>
            <h2 className="mt-4 text-2xl md:text-3xl font-bold tracking-[-0.01em]">Wat je kunt verwachten</h2>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-10 lg:gap-16">
            {[faqItems.slice(0, 2), faqItems.slice(2)].map((column, colIdx) => (
              <motion.div
                key={colIdx}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-50px" }}
                variants={fadeUp}
                custom={colIdx + 1}
                className="space-y-10"
              >
                {column.map((item) => (
                  <div key={item.question}>
                    <h3 className="text-lg font-semibold">{item.question}</h3>
                    <p className="mt-3 text-muted-foreground leading-[1.75]">{renderFaqAnswer(item.answer)}</p>
                  </div>
                ))}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Sectie 4: Afsluitende CTA ── */}
      <section className="py-16 md:py-24 lg:py-36 relative overflow-hidden bg-primary">
        <div className="absolute top-0 right-0 w-96 h-96 rounded-full bg-accent/10 translate-x-1/3 -translate-y-1/3 blur-3xl" />
        <div className="absolute bottom-0 left-0 w-64 h-64 rounded-full bg-primary-foreground/5 -translate-x-1/3 translate-y-1/3 blur-2xl" />

        <div className="section-container relative z-10 text-center">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            variants={fadeUp}
            custom={0}
          >
            <h2 className="text-3xl md:text-4xl font-bold max-w-3xl mx-auto leading-tight text-primary-foreground text-balance tracking-[-0.01em]">
              Elke succesvolle exit begint met een goed gesprek
            </h2>
            <p className="mt-6 text-lg text-primary-foreground/70 max-w-2xl mx-auto leading-[1.75]">
              Geen verplichtingen. Geen verkooppraatje. Gewoon een eerlijk gesprek over jouw situatie en wat de
              mogelijkheden zijn.
            </p>
            <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center">
              <button
                onClick={() => scrollToId("agenda")}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-accent px-7 py-4 text-base font-semibold text-accent-foreground hover:brightness-110 transition"
              >
                Terug naar de agenda
                <ArrowUp className="w-4 h-4" />
              </button>
              <a
                href="tel:+31610057566"
                className="inline-flex items-center justify-center gap-2 rounded-full border-2 border-primary-foreground/30 px-7 py-4 text-base font-semibold text-primary-foreground hover:border-primary-foreground/60 hover:bg-primary-foreground/5 transition-colors"
              >
                <Phone className="w-4 h-4" />
                Bel direct
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </PageLayout>
  );
};

export default Contact;
