import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ChevronRight, Check } from "lucide-react";
import { pushEvent } from "@/lib/tracking";
import {
  SESSIE_EVENT,
  SESSIE_HREF,
  SESSIE_LABEL,
  TELEFOON_EVENT,
  TELEFOON_HREF,
  TELEFOON_WEERGAVE,
} from "@/constants/cta";

/**
 * Homepage-blok voor de gratis sessie met Karel (de tweede route naast de Verkoopklaarscan).
 * Staat direct na de referenties: de bezoeker heeft dan het bewijs gezien.
 * Teksten voor knop en doel komen uit src/constants/cta.ts.
 */

const opbrengst = [
  "Een duidelijk beeld van waar je bedrijf nu staat, en haar kansen en bedreigingen",
  "Helderheid in wat jou als ondernemer drijft en wat dat betekent voor het moment van verkopen",
  "De eerste stappen die voor jouw bedrijf nu het meeste opleveren",
];

const fadeInUp = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-50px" },
};

const SessieSection = () => {
  return (
    <section id="gratis-sessie" aria-labelledby="sessie-heading" className="pb-16 md:pb-24 lg:pb-28">
      <div className="section-container">
        <motion.div
          {...fadeInUp}
          transition={{ duration: 0.6 }}
          className="grid gap-10 rounded-3xl border border-border/40 bg-gradient-to-br from-primary/[0.04] via-card to-accent/[0.08] p-6 md:p-10 lg:grid-cols-12 lg:gap-14 lg:p-14"
        >
          <div className="lg:col-span-7">
            <p className="eyebrow">Direct inzicht</p>
            <h2
              id="sessie-heading"
              className="mt-5 text-3xl md:text-4xl lg:text-5xl font-bold leading-tight text-balance"
            >
              Speel je met de gedachte om te verkopen? Na één gesprek weet je wat je nu al kunt doen.
            </h2>
            <p className="mt-6 text-lg text-muted-foreground leading-relaxed max-w-2xl">
              In een gratis een-op-een sessie kijken we samen naar je bedrijf, haar koers en naar wat jou als ondernemer
              drijft. Waarom denk je na over verkoop, wat wil je daarna, en wat betekent dat voor de keuzes die je nu
              maakt? Ik heb mijn eigen bedrijf verkocht en vertel je wat ik zie en wat aandacht nodig heeft.
            </p>
          </div>

          <div className="lg:col-span-5 flex flex-col justify-center">
            <p className="text-sm font-semibold uppercase tracking-[0.12em] text-primary/70">Wat levert het op?</p>
            <ul className="mt-4 space-y-3">
              {opbrengst.map((item) => (
                <li key={item} className="flex gap-3 text-base leading-relaxed text-foreground/85">
                  <span className="mt-1 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary/10">
                    <Check size={14} className="text-primary" aria-hidden="true" />
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <Link
              to={SESSIE_HREF}
              onClick={() => pushEvent(SESSIE_EVENT, { event_source: "sessie_blok" })}
              className="mt-8 inline-flex items-center justify-center gap-2 rounded-full bg-primary px-7 py-4 text-base font-semibold text-primary-foreground hover:bg-teal-medium transition-colors"
            >
              {SESSIE_LABEL}
              <ChevronRight size={18} />
            </Link>
            <p className="mt-4 text-sm text-muted-foreground">
              Gratis en zonder verplichting. Liever eerst even bellen?{" "}
              <a
                href={TELEFOON_HREF}
                onClick={() => pushEvent(TELEFOON_EVENT, { event_source: "sessie_blok" })}
                className="font-semibold text-primary underline-offset-4 hover:underline whitespace-nowrap"
              >
                {TELEFOON_WEERGAVE}
              </a>
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default SessieSection;
