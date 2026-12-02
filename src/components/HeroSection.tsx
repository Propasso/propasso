import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "react-router-dom";
import { ChevronRight, ArrowDown } from "lucide-react";
import { pushEvent } from "@/lib/tracking";
import { SESSIE_EVENT, SESSIE_HREF, SESSIE_LABEL } from "@/constants/cta";
import karelHero640 from "@/assets/images/karel-hero-vrijstaand-640.webp";
import karelHero1200 from "@/assets/images/karel-hero-vrijstaand-1200.webp";

const heroSubtitles = [
  "Met betere winstgevendheid.",
  "Met een overdraagbaar bedrijf.",
  "Met een zelfstandig draaiend bedrijf.",
  "Met inzicht in je bedrijfswaarde.",
  "Met verkoopklaar maken van je bedrijf.",
  "Met een persoonlijk plan voor na de bedrijfsverkoop.",
];

const HeroSection = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % heroSubtitles.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative min-h-[calc(100svh-5rem)] lg:min-h-[calc(100svh-6rem)] flex items-start lg:items-center pt-4 lg:pt-16 overflow-hidden">

      <div className="section-container relative z-10 w-full py-6 md:py-16">
        <div className="max-w-3xl lg:max-w-[620px] xl:max-w-[760px]">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="text-4xl sm:text-5xl md:text-6xl lg:text-[4.25rem] font-bold leading-[1.05] text-foreground text-balance"
          >
            Een succesvolle bedrijfsoverdracht <span className="text-muted-foreground">begint jaren vóór de deal.</span>
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="mt-6 h-16 sm:h-10 md:h-12 overflow-hidden"
          >
            <AnimatePresence mode="wait">
              <motion.p
                key={activeIndex}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.4, ease: "easeInOut" }}
                className="text-2xl md:text-3xl lg:text-2xl xl:text-3xl font-semibold"
                style={{ color: "hsl(var(--teal-medium))" }}
              >
                {heroSubtitles[activeIndex]}
              </motion.p>
            </AnimatePresence>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="mt-6 text-lg md:text-xl leading-relaxed text-muted-foreground max-w-2xl"
          >
            Ik begeleid MKB-ondernemers in de 3-5 jaar vóór de bedrijfsoverdracht naar maximale waarde en
            verkoopbaarheid, met een helder plan en regie voor de ondernemer.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.6 }}
            className="mt-8 flex flex-col sm:flex-row gap-4"
          >
            <Link
              to="/quickscan"
              onClick={() => {
                window.dataLayer = window.dataLayer || [];
                window.dataLayer.push({ event: "cta_click_quickscan", page_path: window.location.pathname, event_source: "homepage" });
              }}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-primary px-7 py-4 text-base font-semibold text-primary-foreground hover:bg-teal-medium transition-colors"
            >
              Krijg inzicht in hoe verkoopklaar jij en je bedrijf zijn.
              <ChevronRight size={18} />
            </Link>
            <Link
              to={SESSIE_HREF}
              onClick={() => pushEvent(SESSIE_EVENT, { event_source: "homepage_hero" })}
              className="inline-flex items-center justify-center gap-2 rounded-full border-2 border-primary bg-background/80 lg:bg-transparent px-7 py-4 text-base font-semibold text-primary hover:bg-primary hover:text-primary-foreground transition-colors"
            >
              {SESSIE_LABEL}
              <ChevronRight size={18} />
            </Link>
          </motion.div>
        </div>
      </div>

      {/* Portret van Karel vóór de gele cirkel. Cirkel staat iets van de rand af,
          het portret staat rechts van het midden van de cirkel en loopt door tot de
          rechterrand van het scherm. Onder lg staan cirkel en foto licht transparant
          achter tekst en knoppen, rechtsonder. Eén <img> voor alle schermen; geen fade-in (LCP). */}
      <div className="pointer-events-none absolute bottom-0 right-0 z-0 w-[58vw] max-w-[340px] aspect-[1/1.36] lg:max-w-none lg:bottom-0 lg:right-0 lg:aspect-[1/1.36] lg:w-[min(460px,calc((100svh-11rem)/1.36))] xl:w-[min(580px,calc((100svh-11rem)/1.36))]">
        {/* Yellow accent circle */}
        <div className="absolute top-0 right-[11%] w-[92%] aspect-square rounded-full bg-accent opacity-60 lg:opacity-90" />
        <img
          src={karelHero1200}
          srcSet={`${karelHero640} 640w, ${karelHero1200} 1200w`}
          sizes="(min-width: 1280px) 530px, (min-width: 1024px) 420px, (min-width: 768px) 290px, 220px"
          width={1200}
          height={1273}
          alt="Karel Cremers, oprichter van Propasso"
          {...{ fetchpriority: "high" }}
          decoding="async"
          className="absolute bottom-0 -right-[6%] w-[90%] h-auto opacity-60 lg:opacity-100"
        />
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="hidden lg:flex absolute bottom-10 left-1/2 -translate-x-1/2 flex-col items-center gap-2"
      >
        <ArrowDown size={20} className="text-muted-foreground animate-scroll-bounce" />
      </motion.div>
    </section>
  );
};

export default HeroSection;
