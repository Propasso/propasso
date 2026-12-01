import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import SEO from "@/components/SEO";
import { ChevronRight, Shield, Briefcase, Users, Eye } from "lucide-react";
import PageLayout from "@/components/PageLayout";
import PageCTA from "@/components/PageCTA";
import PageHero from "@/components/PageHero";
import QuickscanBanner from "@/components/QuickscanBanner";
import TestimonialsSection from "@/components/TestimonialsSection";
import { pushEvent } from "@/lib/tracking";
import { SESSIE_EVENT, SESSIE_HREF, SESSIE_LABEL } from "@/constants/cta";

import karelPortret from "@/assets/images/karel-portret-2026.jpg";
import kantoor from "@/assets/images/kantoor.jpeg";
import viaFerrata from "@/assets/images/via-ferrata.png";
import mountainClimberSvg from "@/assets/images/mountain-climber-line-drawing.svg";
import mountainPassRoute from "@/assets/illustrations/mountain-pass-route.png";

const aboutOgImage = "https://propasso.nl/og-over-propasso.jpg";

const fadeInUp = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-50px" },
};

const values = [
  {
    icon: Shield,
    title: "Onafhankelijk, zonder incentive",
    description: "Altijd náást en met de ondernemer. We bouwen aan een waardevol en overdraagbaar bedrijf, zodat je straks kunt verkopen op je eigen voorwaarden en jouw moment."
  },
  {
    icon: Briefcase,
    title: "Professioneel",
    description:
      "Een integrale aanpak waarbij niet de bedrijfsverkoop centraal staat, maar jij en je bedrijf. Strategie, structuur en duidelijke begeleiding.",
  },
  {
    icon: Users,
    title: "Ervaringsdeskundige",
    description:
      "Ik ben zelf ondernemer geweest en heb goede en slechte tijden meegemaakt. Ik weet wat het met je doet als de druk er vol op staat en 130 medewerkers van jou afhankelijk zijn.",
  },
  {
    icon: Eye,
    title: "Transparant & Betrokken",
    description:
      "Integriteit en vertrouwen als basis, maar scherp en direct op de inhoud wanneer een doorbraak nodig is.",
  },
];

const randomFacts = [
  "Ondernemerschap zit in het bloed: meerdere generaties heeft mijn familie bakkerijen gehad.",
  "Stiekem ben ik een cijfer-nerd, het verhaal achter de cijfers fascineert me.",
  "Sport is een belangrijke uitlaatklep: hardlopen, CrossFit en Hyrox.",
  "Op zijn tijd ga ik graag naar een festival.",
  "Mijn favoriete taart is appeltaart, maar niet die uit de supermarkt.",
  // Hyrox-feitje veroudert na 30 januari 2027: bijwerken met uitslag.
  "Op 30 januari 2027 doe ik voor de tweede keer mee aan een Hyrox-wedstrijd. Dat was niet het plan, tot ik zag dat ik twee dagen eerder 45 word en in een nieuwe leeftijdscategorie val. Mijn doel is 1:20:00, acht minuten sneller dan de vorige keer.",
  "De foto links is genomen tijdens een huttentocht in de Dolomieten. Ik dacht dat ik een ontstoken kies had, maar de tandarts stelde dat hij overbelast was. Dit had ik zelf veroorzaakt door op een via ferrata urenlang mijn kaken op elkaar te klemmen van de hoogtevrees.",
];

const timeline = [
  {
    year: "2007",
    title: "Strategy & Development bij CRH plc",
    description:
      "Zeven jaar strategie en fusies en overnames bij CRH plc.",
  },
  {
    year: "2013",
    title: "Van corporate naar ondernemerschap",
    description:
      "Midden in de recessie het familiebedrijf Worxx door een faillissement en doorstart geleid en uitgebouwd tot 130 medewerkers.",
  },
  {
    year: "2022",
    title: "Dagelijkse leiding overgedragen",
    description:
      "Een directie aangesteld en de dagelijkse leiding van Worxx overgedragen.",
  },
  {
    year: "2024",
    title: "Verkoop & start Propasso",
    description:
      "Eind 2024 een groot deel van Worxx verkocht via een management-buy-out en Propasso gestart om ondernemers te helpen met groei, turnarounds en het verkoopklaar maken van hun bedrijf.",
  },
  {
    year: "Nu",
    title: "Partner voor MKB-ondernemers",
    description:
      "Begeleiding bij het doorbreken van groeiplafonds, herstructurering en het verkoopklaar maken van onderneming én ondernemer.",
  },
];

const pageDescription =
  "Leer meer over Karel Cremers en Propasso: ervaring uit ondernemerschap, strategie en bedrijfsoverdracht voor MKB-ondernemers die hun bedrijf willen versterken of verkoopklaar maken.";

const aboutSchemas = [
  {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    name: "Over Propasso en Karel Cremers | Exit Planning voor MKB",
    url: "https://propasso.nl/over-propasso",
    description: pageDescription,
    inLanguage: "nl-NL",
    about: [
      { "@id": "https://propasso.nl/#organization" },
      { "@id": "https://propasso.nl/#person-karel-cremers" },
    ],
  },
  {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": "https://propasso.nl/#organization",
    name: "Propasso",
    url: "https://propasso.nl/",
    logo: "https://propasso.nl/propasso-logo-grey-yellow.png",
    email: "info@propasso.nl",
    telephone: "+31 6 1005 7566",
    address: {
      "@type": "PostalAddress",
      streetAddress: "Nieuwe Linie 12",
      postalCode: "5264PJ",
      addressLocality: "Vught",
      addressCountry: "NL",
    },
    sameAs: ["https://www.linkedin.com/company/propasso"],
    founder: {
      "@id": "https://propasso.nl/#person-karel-cremers",
    },
  },
  {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": "https://propasso.nl/#person-karel-cremers",
    name: "Karel Cremers",
    url: "https://propasso.nl/over-propasso",
    image: aboutOgImage,
    jobTitle: "Exit Planning Adviseur",
    worksFor: {
      "@id": "https://propasso.nl/#organization",
    },
    sameAs: ["https://www.linkedin.com/in/karelcremers"],
    knowsAbout: [
      "Exit Planning",
      "Bedrijfsoverdracht",
      "Waardecreatie",
      "Resultaatverbetering",
      "MKB ondernemerschap",
      "Familiebedrijven",
    ],
  },
  {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://propasso.nl/" },
      { "@type": "ListItem", position: 2, name: "Over Propasso", item: "https://propasso.nl/over-propasso" },
    ],
  },
];

const OverPropasso = () => {
  return (
    <PageLayout>
      <SEO
        title="Over Propasso — Exit Planning voor MKB Ondernemingen"
        description={pageDescription}
        canonical="https://propasso.nl/over-propasso"
        ogTitle="Over Propasso | Exit Planning voor MKB Ondernemingen"
        ogDescription={pageDescription}
        ogType="website"
        ogImage={aboutOgImage}
        jsonLd={aboutSchemas}
      />

      <PageHero
        breadcrumb={[{ label: "Over Propasso" }]}
        eyebrow="Over Propasso"
        illustration={mountainClimberSvg}
        title={
          <>
            Je bedrijf is je levenswerk.{" "}
            <span className="text-muted-foreground">De juiste begeleiding maakt het verschil.</span>
          </>
        }
        intro={
          <>
            Propasso staat naast ondernemers die hun bedrijf willen laten groeien, herstructureren of verkoopklaar
            maken. Met ervaring uit het bedrijfsleven én het ondernemerschap.
          </>
        }
      />

      <section className="py-16 md:py-24 lg:py-36 section-alt-bg">
        <div className="section-container">
          <motion.div {...fadeInUp} transition={{ duration: 0.6 }} className="mb-14">
            <p className="eyebrow">Hoe ik werk</p>
            <h2 className="mt-5 text-3xl md:text-4xl font-bold">Waar Propasso voor staat</h2>
            <p className="mt-4 text-muted-foreground max-w-2xl leading-relaxed">
              Geen verkooppraatje, geen theoretische modellen of lange rapporten voor in de la. 
              Dit is wat ik belangrijk vind in een samenwerking en waarom ondernemers kiezen voor Propasso.
            </p>
          </motion.div>

          <div className="grid gap-8 sm:grid-cols-2">
            {values.map((value, i) => (
              <motion.div
                key={value.title}
                {...fadeInUp}
                transition={{ duration: 0.5, delay: 0.1 * i }}
                className="flex gap-5 p-6 rounded-2xl border border-border/50 bg-background hover:shadow-md transition-shadow"
              >
                <div className="shrink-0 h-12 w-12 rounded-xl bg-accent/20 flex items-center justify-center">
                  <value.icon size={22} className="text-primary" />
                </div>
                <div>
                  <h3 className="text-lg font-bold">{value.title}</h3>
                  <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{value.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <QuickscanBanner contextLine="Benieuwd hoe jouw bedrijf ervoor staat? Doe de gratis Verkoopklaarscan en ontvang direct inzicht." />

      <section className="py-16 md:py-24 lg:py-36">
        <div className="section-container">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <motion.div {...fadeInUp} transition={{ duration: 0.6 }}>
              <p className="eyebrow">Karel Cremers</p>
              <h2 className="mt-5 text-3xl md:text-4xl lg:text-5xl font-bold leading-tight text-balance">
                Ondernemer voor ondernemers
              </h2>
              <div className="mt-8 space-y-5 text-muted-foreground leading-relaxed">
                <p>
                  Karel Cremers is oprichter van Propasso. Hij begeleidt DGA's van mkb-bedrijven met 10 tot 150 medewerkers en €3 miljoen tot €50 miljoen omzet bij het verkoopklaar maken van hun bedrijf.
                </p>
                <p>
                  Tot medio 2013 werkte hij zeven jaar bij CRH plc in Strategy & Development, met fusies en overnames als zwaartepunt. Ook was hij betrokken bij het verbeteren van de winstgevendheid van portefeuillebedrijven. Hij vertrok om in het familiebedrijf Worxx te stappen, een uitzendbureau voor vakmensen in de bouw. Het bedrijf stond er slecht voor, en zijn eerste taak was het door een faillissement te begeleiden. Hij was nog geen eigenaar en stond voor de keuze om het midden in de recessie door te starten. Zo nam hij samen met zijn broer eerder dan gepland het bedrijf over uit het faillissement.
                </p>
                <p>
                  De beginjaren waren zwaar, want door de recessie stond de markt stil, waardoor alles draaide om liquiditeit en relatiebeheer. Met succes, want de klanten kozen voor Worxx.
                </p>
                <p>
                  Daarna volgde een periode van sterke groei, waarin cashplanning en werkkapitaal bepaalden of die groei te bekostigen was. Hij startte nieuwe bedrijfsonderdelen en stootte activiteiten af die onvoldoende presteerden, zoals de afdeling afbouw, die simpelweg niet bij het Worxx-DNA paste. Daarna haalde het bedrijf een nieuw omzetrecord, en het groeide tot 130 medewerkers. In de jaren voor de verkoop maakte hij het bedrijf verkoopklaar, en eind 2024 verkocht hij een groot deel via een management-buy-out.
                </p>
                <p>
                  Denk je na over je eigen overdracht, dan kijkt hij mee vanuit zijn ervaring als ondernemer, koper en verkoper.
                </p>
              </div>
            </motion.div>

            <motion.div {...fadeInUp} transition={{ duration: 0.6, delay: 0.2 }} className="relative">
              <div className="rounded-2xl overflow-hidden shadow-xl">
                <img
                  src={karelPortret}
                  alt="Karel Cremers, oprichter van Propasso"
                  className="w-full h-auto object-cover aspect-[4/5]"
                  style={{ objectPosition: "center 25%" }}
                />
              </div>
              <div className="absolute -bottom-6 -left-6 md:-left-10 bg-accent rounded-xl px-6 py-4 shadow-lg max-w-[220px]">
                <p className="text-sm font-bold text-accent-foreground leading-snug">
                  "Mijn kracht zit in het combineren van ondernemerschap, strategie en cijfers."
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-20 tint-teal-bg">
        <div className="section-container">
          <motion.blockquote {...fadeInUp} transition={{ duration: 0.6 }} className="text-center max-w-3xl mx-auto">
            <p className="text-2xl md:text-3xl lg:text-4xl font-bold leading-snug text-foreground text-balance">
              Bergbeklimmer met hoogtevrees.
            </p>
            <footer className="mt-6 text-muted-foreground text-base">
              Echte groei zit buiten je comfortzone, want daar zit de echte vooruitgang. Karel Cremers
            </footer>
          </motion.blockquote>
        </div>
      </section>

      <TestimonialsSection />

      <section className="py-16 md:py-24 lg:py-36 section-alt-bg">
        <div className="section-container">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <motion.div {...fadeInUp} transition={{ duration: 0.6 }}>
              <p className="eyebrow">Herkomst van Propasso</p>
              <h2 className="mt-5 text-3xl md:text-4xl lg:text-5xl font-bold leading-tight text-balance">
                Propasso: De Volgende Stap
              </h2>
              <div className="mt-8 space-y-5 text-muted-foreground leading-relaxed">
                <p>
                  De naam Propasso is een verbastering van het Italiaanse <em>Prossimi Passi</em>, wat "de volgende
                  stap" betekent. Het staat voor groei en vooruitgang.
                </p>
                <p>
                  <strong>Mijn overtuiging:</strong> verandering brengt onzekerheid, maar juist daar, buiten de
                  comfortzone, liggen vernieuwing, groei en versterking van zowel de onderneming als de ondernemer.
                </p>
                <p>
                  Bij Propasso begeleid ik ondernemers bij het doorbreken van groeiplafonds, herstructurering en het
                  verkoopklaar maken van bedrijven. Want na het dal ligt de verrijking.
                </p>
              </div>
            </motion.div>

            <motion.div {...fadeInUp} transition={{ duration: 0.6, delay: 0.2 }} className="relative">
              <div className="rounded-2xl overflow-hidden shadow-xl">
                <img
                  src={mountainPassRoute}
                  alt="Illustratie van een bergpas met route, metafoor voor de volgende stap"
                  className="w-full h-auto object-cover aspect-[4/3]"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 lg:py-36">
        <div className="section-container">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <motion.div {...fadeInUp} transition={{ duration: 0.6 }} className="order-2 lg:order-1 relative">
              <div className="rounded-2xl overflow-hidden shadow-xl">
                <img
                  src={viaFerrata}
                  alt="Karel Cremers in de bergen via een via ferrata"
                  className="w-full h-auto object-cover aspect-[4/3]"
                />
              </div>
              <p className="mt-3 text-sm text-muted-foreground">
                Lees hiernaast wat de link is tussen grenzen verleggen en de tandarts.
              </p>
            </motion.div>

            <motion.div {...fadeInUp} transition={{ duration: 0.6, delay: 0.15 }} className="order-1 lg:order-2">
              <p className="eyebrow">Persoonlijk</p>
              <h2 className="mt-5 text-3xl md:text-4xl font-bold leading-tight">Bergbeklimmer met hoogtevrees</h2>
              <div className="mt-8 space-y-5 text-muted-foreground leading-relaxed">
                <p>
                  Bergbeklimmer met hoogtevrees? Ja, echt. Ik geloof dat échte groei buiten je comfortzone zit, zakelijk
                  én privé. Ondanks lichte hoogtevrees trek ik elk jaar met vrienden de bergen in: trailrunning, fietsen
                  en bergwandelen.
                </p>
                <p>
                  Diezelfde mentaliteit breng ik mee in mijn werk: de moed om stappen te zetten die richting geven en
                  echte impact maken.
                </p>
              </div>

              <h3 className="mt-10 text-lg font-bold">Wat je nog niet van me wist:</h3>
              <ul className="mt-5 space-y-3">
                {randomFacts.map((fact) => (
                  <li key={fact} className="flex items-start gap-3 text-muted-foreground leading-relaxed">
                    <span className="mt-2.5 h-2 w-2 shrink-0 rounded-full bg-accent" aria-hidden="true" />
                    <span>{fact}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-20 tint-teal-bg">
        <div className="section-container">
          <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
            <motion.div {...fadeInUp} transition={{ duration: 0.6 }} className="text-center lg:text-left">
              <h2 className="text-2xl md:text-3xl font-bold text-balance">Herken je dit? Laten we kennismaken.</h2>
              <p className="mt-4 text-muted-foreground max-w-xl mx-auto lg:mx-0 leading-relaxed">
                Geen verkooppraatje, gewoon een goed gesprek over jouw situatie en ambities.
              </p>
              <div className="mt-8">
                <Link
                  to={SESSIE_HREF}
                  onClick={() => pushEvent(SESSIE_EVENT, { event_source: "over_propasso" })}
                  className="inline-flex items-center gap-2 rounded-full bg-primary px-7 py-4 text-base font-semibold text-primary-foreground hover:bg-primary/90 transition"
                >
                  {SESSIE_LABEL}
                  <ChevronRight size={18} />
                </Link>
              </div>
            </motion.div>

            <motion.div
              {...fadeInUp}
              transition={{ duration: 0.6, delay: 0.15 }}
              className="rounded-2xl overflow-hidden shadow-xl"
            >
              <img
                src={kantoor}
                alt="Het kantoor van Propasso"
                className="w-full h-auto object-cover aspect-[4/3]"
              />
            </motion.div>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 lg:py-36 section-alt-bg">
        <div className="section-container">
          <motion.div {...fadeInUp} transition={{ duration: 0.6 }} className="text-center mb-16">
            <p className="eyebrow justify-center">Mijn route</p>
            <h2 className="mt-5 text-3xl md:text-4xl font-bold">Van strategie naar ondernemerschap</h2>
          </motion.div>

          <div className="relative max-w-3xl mx-auto">
            <div className="absolute left-6 md:left-1/2 top-0 bottom-0 w-px bg-border md:-translate-x-px" />

            {timeline.map((item, i) => (
              <motion.div
                key={item.year}
                {...fadeInUp}
                transition={{ duration: 0.5, delay: i * 0.12 }}
                className={`relative flex items-start gap-6 mb-12 last:mb-0 md:w-1/2 ${
                  i % 2 === 0 ? "md:ml-auto md:pl-10" : "md:mr-auto md:pr-10 md:text-right"
                }`}
              >
                <div
                  className={`absolute top-1.5 w-3 h-3 rounded-full bg-accent border-2 border-background z-10 ${
                    i % 2 === 0 ? "left-[18px] md:-left-[7px]" : "left-[18px] md:-right-[7px] md:left-auto"
                  }`}
                />

                <div className="pl-10 md:pl-0">
                  <span className="inline-block text-xs font-bold uppercase tracking-widest text-primary bg-primary/10 px-3 py-1 rounded-full mb-2">
                    {item.year}
                  </span>
                  <h3 className="text-lg font-bold">{item.title}</h3>
                  <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{item.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <PageCTA
        title="Benieuwd wat Propasso voor jou kan betekenen?"
        description="Neem vrijblijvend contact op voor een kennismaking. Geen verkooppraatje, gewoon een goed gesprek."
        primaryLabel="Neem contact op"
        secondaryLabel="Bekijk de werkwijze"
      />
    </PageLayout>
  );
};

export default OverPropasso;
