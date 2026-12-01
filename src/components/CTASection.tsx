import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ChevronRight } from "lucide-react";
import { pushEvent } from "@/lib/tracking";
import { SESSIE_EVENT, SESSIE_HREF, SESSIE_LABEL } from "@/constants/cta";
import mountainBg from "@/assets/images/mountain-hike-top.png";

const fadeInUp = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-50px" },
};

const CTASection = () => {
  return (
    <section id="quickscan" className="py-16 md:py-24 lg:py-36 relative overflow-hidden">
      {/* Fixed background image */}
      <div className="absolute inset-0 bg-fixed bg-cover bg-center" style={{ backgroundImage: `url(${mountainBg})` }} />
      {/* Dark overlay */}
      <div className="absolute inset-0 bg-primary/85" />

      <div className="section-container relative z-10 text-center">
        <motion.div {...fadeInUp} transition={{ duration: 0.6 }}>
          <p className="text-xs font-semibold uppercase tracking-[0.15em] text-primary-foreground/60">
            Jouw volgende stap begint met Persoonlijk, Financieel en Bedrijfskundig inzicht
          </p>
        </motion.div>

        <motion.h2
          {...fadeInUp}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="mt-5 text-3xl md:text-4xl lg:text-5xl font-bold max-w-3xl mx-auto leading-tight text-primary-foreground text-balance"
        >
          Over 3 jaar wil je je bedrijf overdragen. Laten we vandaag beginnen.
        </motion.h2>

        <motion.p
          {...fadeInUp}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-6 text-lg text-primary-foreground/70 max-w-2xl mx-auto leading-relaxed"
        >
          Daarom starten we altijd met een gereedheidsscan; de mate waarin zowel de ondernemer als het bedrijf
          voorbereid zijn op een bedrijfsoverdracht. Daarna doen we de aantrekkelijkheidsonderzoek; hoe aantrekkelijk is
          je bedrijf vanuit het perspectief van de koper.
        </motion.p>

        <motion.div
          {...fadeInUp}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-10 flex flex-col sm:flex-row gap-4 justify-center"
        >
          <Link
            to="/quickscan"
            onClick={() => {
              window.dataLayer = window.dataLayer || [];
              window.dataLayer.push({ event: "cta_click_quickscan", page_path: window.location.pathname, event_source: "cta_section" });
            }}
            className="inline-flex items-center justify-center gap-2 rounded-full bg-accent px-7 py-4 text-base font-semibold text-accent-foreground hover:brightness-110 transition"
          >
            Doe de gratis Verkoopklaarscan
            <ChevronRight size={18} />
          </Link>
          <Link
            to={SESSIE_HREF}
            onClick={() => pushEvent(SESSIE_EVENT, { event_source: "cta_section" })}
            className="inline-flex items-center justify-center gap-2 rounded-full border-2 border-primary-foreground/30 px-7 py-4 text-base font-semibold text-primary-foreground hover:border-primary-foreground/60 transition-colors"
          >
            {SESSIE_LABEL}
            <ChevronRight size={18} />
          </Link>
        </motion.div>
      </div>
    </section>
  );
};

export default CTASection;
